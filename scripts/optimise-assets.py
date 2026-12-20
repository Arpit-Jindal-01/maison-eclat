"""Build the served assets in public/assets from the untouched originals in assets-src/.

Run from the project root:  python3 -I scripts/optimise-assets.py
Needs Pillow (with WebP) and ffmpeg (libx264, libvpx-vp9). Outputs are overwritten; originals never are.

Policy (see docs/ASSET-MANIFEST.md):
- The generator's visible sparkle mark (bottom-right corner) is removed first by
  scripts/watermark.py: an exact reverse of its alpha blend. Stills listed in MARKED are
  cleaned and encoded once to WebP q92; every frame of each film is cleaned into a lossless
  intermediate that the encodes and posters below read from.
- Unmarked WebP originals are copied unchanged for the large size: no second lossy pass, never upscaled.
- A 640w WebP (q80) is generated for phones.
- The one lossless original (solitaire.png) is encoded once to WebP q88.
- AVIF is not generated: the other originals are already lossy WebP, and a second lossy
  pass would trade visible detail for a few kilobytes.
- Videos: audio stripped (background/ambient use), H.264 MP4 + VP9 WebM, faststart,
  WebP poster from frame 0. The scroll-scrubbed video uses a 4-frame GOP so seeks are cheap.
"""
from __future__ import annotations

import shutil
import sys
import subprocess
import tempfile
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))  # -I leaves the script's folder off the path
from watermark import clean, clean_frame, frames, video_fit

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src"
OUT = ROOT / "public" / "assets"

for d in ["images/hero", "images/products", "images/brand", "images/editorial", "images/textures",
          "videos/hero", "videos/scroll", "videos/craftsmanship", "videos/campaign", "models", "audio"]:
    (OUT / d).mkdir(parents=True, exist_ok=True)


# Stills that carry the mark (checked by eye; the others never had one and stay byte-identical).
MARKED = {"atelier-bench.webp", "flatlay-marble.webp", "fleur-bangle.webp", "model-lavender-pendant.webp",
          "model-plum-drops.webp", "pear-drops.webp", "studs.webp", "tennis-bracelet.webp",
          "packaging-01.webp", "packaging-02.webp", "brand-stationery-01.webp", "journal-01.webp", "boutique-01.webp"}
# Stills where the automatic fit is misled by real edges near the mark: fixed (dx, dy, scale, gain) and retouch.
FIXED = {"brand-stationery-01.webp": ((0, 0, 1.0, 1.05), "inpaint"),
         "boutique-01.webp": ((0, 0, 1.0, 1.0), "median")}
TMP = Path(tempfile.mkdtemp(prefix="eclat-"))


def image(src: str, dest: str, name: str, crop: tuple[int, int, int, int] | None = None) -> None:
    """crop = (left, top, width, height) in source pixels."""
    path = SRC / "images" / src
    out = OUT / "images" / dest
    im = Image.open(path).convert("RGB")
    marked = src in MARKED
    if marked:
        params, retouch = FIXED.get(src, (None, "inpaint"))
        bgr, _ = clean(cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2BGR), params, retouch)
        im = Image.fromarray(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))
    if crop:
        l, t, w, h = crop
        im = im.crop((l, t, l + w, t + h))
    if path.suffix == ".webp" and not crop and not marked:
        shutil.copyfile(path, out / f"{name}.webp")
    else:
        im.save(out / f"{name}.webp", "WEBP", quality=92 if marked and not crop else 88, method=6)
    if im.width > 640:
        small = im.resize((640, round(im.height * 640 / im.width)), Image.LANCZOS)
    else:
        small = im
    small.save(out / f"{name}-640.webp", "WEBP", quality=80, method=6)
    print(f"{dest}/{name}: {im.width}x{im.height}")


def ff(*args: str) -> None:
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def poster(src: Path, dest: Path, *, from_end: bool = False) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / "frame.png"
        if from_end:
            ff("-sseof", "-0.15", "-i", str(src), "-update", "1", "-frames:v", "1", str(png))
        else:
            ff("-i", str(src), "-frames:v", "1", str(png))
        Image.open(png).convert("RGB").save(dest, "WEBP", quality=84, method=6)


# Films whose opening shows the mark as an object in the scene (it moves with the camera, so it
# cannot be un-blended): start them after it has left the frame. atelier-setting: gone by frame 58.
SKIP_FRAMES = {"atelier-setting.mp4": 60}
# Films whose mark cannot be un-blended cleanly are reframed instead, so the corner never ships.
# maison-reel.mp4 (848x478, re-encoded by a messenger): the boutique shots carry a second, baked-in
# sparkle that moves with the camera. Both marks always lie right of x=735, so a centred 720x405
# frame from the left edge contains neither. Nothing is painted or upscaled.
CROP = {"maison-reel.mp4": "crop=720:405:0:36",
        # Full-quality Gemini cut (1280x720): same marks, right of x=1120; centred 1088x612 from the left.
        "maison-reel-hd.mp4": "crop=1088:612:0:54"}


def unmarked(src: str) -> Path:
    """Lossless copy of a source film with the mark removed from every frame (cached per run)."""
    out = TMP / f"{Path(src).stem}.mkv"
    if out.exists():
        return out
    path = str(SRC / "videos" / src)
    if src in CROP:
        ff("-i", path, "-an", "-vf", CROP[src], "-c:v", "ffv1", str(out))
        print(f"  mark excluded from {src} by reframing ({CROP[src]})")
        return out
    w, h, rate = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                                 "stream=width,height,r_frame_rate", "-of", "csv=p=0", path],
                                capture_output=True, text=True, check=True).stdout.strip().split(",")
    # Films re-encoded below 1280 wide (e.g. via a messenger) carry a proportionally smaller mark.
    k = min(1.0, int(w) / 1280)
    params = video_fit(path, k)
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{w}x{h}",
                            "-r", rate, "-i", "-", "-c:v", "ffv1", str(out)], stdin=subprocess.PIPE)
    skip = SKIP_FRAMES.get(src, 0)
    for i, f in enumerate(frames(path)):
        if i < skip:
            continue
        enc.stdin.write(clean_frame(f, params, k).tobytes())
    enc.stdin.close()
    if enc.wait():
        raise RuntimeError(f"encoding {out} failed")
    print(f"  mark removed from {src} (fit {params})")
    return out


def video(src: str, dest: str, name: str, gop: int = 48, webm: bool = True, hero: bool = False) -> None:
    """hero=True: the full-bleed opening film is shown ~1.5x its size, so it gets far more bitrate
    (CRF 17 / 24 instead of 23 / 36) and a light unsharp mask; still under the 4 MB per-loop budget."""
    s = unmarked(src)
    o = OUT / "videos" / dest
    vf = ["-vf", "unsharp=5:5:0.55:5:5:0"] if hero else []
    ff("-i", str(s), "-an", *vf, "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p",
       "-crf", "17" if hero else "23", "-preset", "slow", *(["-tune", "film"] if hero else []),
       "-g", str(gop), "-bf", "2" if hero else "0", "-movflags", "+faststart", str(o / f"{name}.mp4"))
    if webm:
        ff("-i", str(s), "-an", *vf, "-c:v", "libvpx-vp9", "-pix_fmt", "yuv420p", "-crf", "24" if hero else "36",
           "-b:v", "0", "-row-mt", "1", *(["-deadline", "good", "-cpu-used", "2"] if hero else []),
           "-g", str(gop), str(o / f"{name}.webm"))
    poster(s, o / f"{name}-poster.webp")
    print(f"{dest}/{name}")


# Products: one image per piece.
image("solitaire.png", "products", "solitaire")
image("studs.webp", "products", "studs")
image("pear-drops.webp", "products", "pear-drops")
image("tennis-bracelet.webp", "products", "tennis-bracelet")
image("fleur-bangle.webp", "products", "fleur-bangle")
image("pear-cluster-ring.webp", "products", "pear-cluster-ring")
image("garland-necklace.webp", "products", "garland-necklace")
# The pear pendant has no solo shot: a square crop of the flat lay at native pixels.
image("flatlay-marble.webp", "products", "pear-pendant", crop=(110, 40, 540, 540))

# Editorial.
for n in ["model-lavender-pendant", "model-plum-drops", "flatlay-marble", "atelier-bench", "atelier-setting"]:
    image(f"{n}.webp", "editorial", n)

# Brand world: packaging, stationery, journal and boutique (owner-supplied 2026-12-20).
for n in ["packaging-01", "packaging-02", "brand-stationery-01", "journal-01", "boutique-01"]:
    image(f"{n}.webp", "brand", n)

# Hero still for phones and reduced motion: the portrait ring on its plinth.
image("pear-cluster-ring.webp", "hero", "hero-still")

# Videos.
# Opening film (owner-supplied 2026-12-20, replaces silk-parure.mp4, whose original stays in assets-src).
video("maison-reel-hd.mp4", "hero", "maison-reel", hero=True)
video("atelier-setting.mp4", "craftsmanship", "atelier-setting")
video("marble-flatlay.mp4", "campaign", "marble-flatlay")
video("solitaire-macro.mp4", "scroll", "diamond-reveal", gop=4, webm=False)
poster(unmarked("solitaire-macro.mp4"), OUT / "videos" / "scroll" / "diamond-reveal-end.webp", from_end=True)
shutil.rmtree(TMP, ignore_errors=True)
print("done")
