"""Remove the generator's visible sparkle mark from an image or video frame.

Used by optimise-assets.py; originals in assets-src/ are never modified.

The mark is a white four-point star alpha-blended over the picture, always
centred 120 px from the right and bottom edges. Its alpha map
(scripts/sparkle-alpha.npy, 96x96) was measured once from the plain-background
product shots. Removal reverses the blend:  pixel = (observed - a*255) / (1 - a),
which restores the real texture underneath instead of painting over it.
A video that was re-encoded smaller (e.g. sent through a messenger) carries
the mark shrunk with the frame: pass k = width / 1280 and the offset and
star size scale with it, so the film is cleaned at its own resolution. A small
search over position (±3 px) and strength (alpha gain) picks the fit that
leaves the least star-shaped edge energy, so compression differences between
files don't leave a ghost.
"""
from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np

OFFSET = 120
ALPHA = np.load(Path(__file__).with_name("sparkle-alpha.npy"))
R = ALPHA.shape[0] // 2


def _unblend(patch: np.ndarray, a: np.ndarray) -> np.ndarray:
    a3 = a[..., None]
    return (patch - a3 * 255.0) / np.maximum(1.0 - a3, 0.05)


def _edge_energy(img: np.ndarray, ring: np.ndarray) -> float:
    g = img.mean(2).astype(np.float32)
    gx = cv2.Sobel(g, cv2.CV_32F, 1, 0)
    gy = cv2.Sobel(g, cv2.CV_32F, 0, 1)
    return float((np.hypot(gx, gy) * ring).sum())


def _alpha(scale: float) -> np.ndarray:
    if scale == 1.0:
        return ALPHA
    n = int(round(ALPHA.shape[0] * scale / 2)) * 2
    a = cv2.resize(ALPHA, (n, n), interpolation=cv2.INTER_CUBIC)
    pad = (ALPHA.shape[0] - n) // 2
    if pad >= 0:
        return np.pad(a, pad)
    return a[-pad:n + pad, -pad:n + pad]


def _ring(a: np.ndarray, width: int) -> np.ndarray:
    m = (a > 0.02).astype(np.uint8)
    k = np.ones((width, width), np.uint8)
    return cv2.dilate(m, k) - cv2.erode(m, k)


def _off(k: float) -> int:
    return int(round(OFFSET * k))


def fit(bgr: np.ndarray, k: float = 1.0) -> tuple[int, int, float, float]:
    """(dx, dy, scale, gain) that best removes the mark from this picture. `scale` includes k."""
    h, w = bgr.shape[:2]
    cx, cy = w - _off(k), h - _off(k)
    big = bgr[cy - R - 4:cy + R + 4, cx - R - 4:cx + R + 4].astype(np.float32)
    best = (0, 0, 1.0, 1.0, float("inf"))
    for s0 in (0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.2):
        scale = round(s0 * k, 4)
        a0 = _alpha(scale)
        ring = _ring(a0, 5).astype(np.float32)
        for dy in range(-3, 4):
            for dx in range(-3, 4):
                p = big[4 + dy:4 + dy + 2 * R, 4 + dx:4 + dx + 2 * R]
                for gain in np.arange(0.8, 1.35, 0.05):
                    e = _edge_energy(_unblend(p, np.clip(a0 * gain, 0, 0.9)), ring)
                    if e < best[4]:
                        best = (dx, dy, scale, float(gain), e)
    return best[:4]


def clean(bgr: np.ndarray, params: tuple[int, int, float, float] | None = None, retouch: str | None = "inpaint"):
    """Return (cleaned copy, fit params). Pass params to reuse a fit (all frames of one video)."""
    dx, dy, scale, gain = params or fit(bgr)
    h, w = bgr.shape[:2]
    cx, cy = w - OFFSET + dx, h - OFFSET + dy
    a = _alpha(scale)
    out = bgr.copy()
    sl = (slice(cy - R, cy + R), slice(cx - R, cx + R))
    p = out[sl].astype(np.float32)
    out[sl] = np.clip(_unblend(p, np.clip(a * gain, 0, 0.9)), 0, 255).astype(np.uint8)
    if retouch is None:
        return out, (dx, dy, scale, gain)
    if retouch == "median":
        # For marks lying across hard lines (inpainting would drag them): a median along the hairline only.
        ring = np.zeros((h, w), np.uint8)
        ring[sl] = _ring(a, 4)
        return np.where(ring[..., None] > 0, cv2.medianBlur(out, 5), out), (dx, dy, scale, gain)
    # Compression blurs the mark's edge, so the exact inverse leaves a hairline there: retouch just that line.
    edge = np.zeros((h, w), np.uint8)
    edge[sl] = _ring(a, 4) * 255
    out = cv2.inpaint(out, edge, 3, cv2.INPAINT_TELEA)
    return out, (dx, dy, scale, gain)


# ---------------------------------------------------------------- video ----
def frames(path: str, step: float | None = None):
    """Yield BGR frames from a video via ffmpeg (every `step` seconds, or all)."""
    import json
    import subprocess
    info = json.loads(subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
         "-of", "json", path], capture_output=True, check=True).stdout)["streams"][0]
    w, h = info["width"], info["height"]
    vf = ["-vf", f"fps=1/{step}"] if step else []
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, *vf, "-f", "rawvideo", "-pix_fmt", "bgr24", "-"],
                         stdout=subprocess.PIPE)
    n = w * h * 3
    while True:
        buf = p.stdout.read(n)
        if len(buf) < n:
            break
        yield np.frombuffer(buf, np.uint8).reshape(h, w, 3).copy()
    p.wait()


def video_fit(path: str, k: float = 1.0) -> tuple[int, int, float, float]:
    """One (dx, dy, scale, gain) for a whole film: the mark is static, so fit it on the
    frame-average of the corner, where the moving picture averages out and the mark stays sharp."""
    fs = list(frames(path, step=0.25))
    mean = np.mean([f.astype(np.float32) for f in fs], 0)
    return fit(np.clip(mean, 0, 255).astype(np.uint8), k)


def clean_frame(bgr: np.ndarray, params: tuple[int, int, float, float], k: float = 1.0) -> np.ndarray:
    """Exact un-blend, then a light blur weighted by the mark's alpha: video compression
    rings around the mark's edge, and the films are soft enough that this disappears."""
    dx, dy, scale, gain = params
    h, w = bgr.shape[:2]
    cx, cy = w - _off(k) + dx, h - _off(k) + dy
    a = np.clip(_alpha(scale) * gain, 0, 0.9)
    sl = (slice(cy - R, cy + R), slice(cx - R, cx + R))
    out = bgr.copy()
    p = _unblend(out[sl].astype(np.float32), a)
    # Un-blending multiplies the codec's noise by 1/(1-a) (up to ~1.6x) inside the star; on flat dark
    # backgrounds that reads as grain, so soften in proportion to that gain.
    soft = cv2.GaussianBlur(p, (0, 0), 2.6 * k)
    wgt = cv2.GaussianBlur(np.clip(a / max(float(a.max()), 1e-3) * 1.4, 0, 1), (0, 0), 2.0 * k)[..., None]
    out[sl] = np.clip(p * (1 - wgt) + soft * wgt, 0, 255).astype(np.uint8)
    # On a flat background a hairline of the edge can still show: retouch it there. Not on detailed
    # backgrounds, where the retouch would notch real edges (folds, facets).
    if _flatness(bgr, cx, cy) < FLAT:
        edge = np.zeros((h, w), np.uint8)
        edge[sl] = _ring(_alpha(scale), max(3, round(5 * k))) * 255
        out = cv2.inpaint(out, edge, max(3, round(4 * k)), cv2.INPAINT_TELEA)
    return out


FLAT = 60.0  # median gradient around the mark: flat backgrounds measured 20-48, detailed ones 78+


def _flatness(bgr: np.ndarray, cx: int, cy: int) -> float:
    g = cv2.cvtColor(bgr[cy - R:cy + R, cx - R:cx + R], cv2.COLOR_BGR2GRAY).astype(np.float32)
    mag = np.hypot(cv2.Sobel(g, cv2.CV_32F, 1, 0, ksize=5), cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=5))
    outside = cv2.dilate((ALPHA > 0.02).astype(np.uint8), np.ones((9, 9), np.uint8)) == 0
    return float(np.median(mag[outside]))
