import { ArrowRight, Check, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CONSULT } from '@/data/content'
import { getProduct, PRODUCTS } from '@/data/products'
import { cn } from '@/lib/cn'
import { useStore } from '@/state/context'
import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'

/**
 * Where requests go. Set VITE_CONSULTATION_ENDPOINT at build time to POST the
 * form as JSON to a real service; without it, nothing leaves the browser and
 * the form says so plainly.
 */
const ENDPOINT: string | undefined = import.meta.env.VITE_CONSULTATION_ENDPOINT || undefined

type Method = (typeof CONSULT.methods)[number]['id']
type Values = { name: string; email: string; phone: string; method: Method; piece: string; message: string }
type Errors = Partial<Record<keyof Values, string>>
type Status = { kind: 'editing' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'unconnected'; values: Values } | { kind: 'failed' }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^\+?[\d\s().-]{7,20}$/

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please tell us your name.'
  if (!EMAIL.test(v.email.trim())) e.email = 'Please enter a valid email address, for example you@example.com.'
  if (v.method === 'phone' && !PHONE.test(v.phone.trim())) e.phone = 'Please enter a telephone number so we can call you.'
  if (v.message.trim().length < 10) e.message = 'Please write a few words about your enquiry (at least 10 characters).'
  return e
}

const ORDER: (keyof Values)[] = ['name', 'email', 'phone', 'message']

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-[0.625rem] text-ink-muted">
        {label}
      </label>
      <div className={cn('field-line mt-2 border-b pb-2', error ? 'border-plum-700 text-plum-700' : 'border-line text-plum-900')}>{children}</div>
      {(error || hint) && (
        <p id={`${id}-msg`} className={cn('mt-2 text-caption', error ? 'text-plum-700' : 'text-ink-muted')}>
          {error ?? hint}
        </p>
      )}
    </div>
  )
}

const input = 'w-full bg-transparent text-lg text-ink placeholder:text-ink-muted/50 focus:outline-none'

function ConsultationForm({ productId, onDone }: { productId: string | null; onDone: () => void }) {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const [values, setValues] = useState<Values>({ name: '', email: '', phone: '', method: 'email', piece: productId ?? '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: 'editing' })
  const id = (k: string) => `${uid}-${k}`

  const set = <K extends keyof Values>(k: K, v: Values[K]) => {
    const next = { ...values, [k]: v }
    setValues(next)
    // After the first attempt, errors update as the visitor corrects them.
    if (submitted) setErrors(validate(next))
  }

  useEffect(() => {
    if (status.kind !== 'editing' && status.kind !== 'sending') statusRef.current?.focus()
  }, [status.kind])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    const found = validate(values)
    setErrors(found)
    const first = ORDER.find((k) => found[k])
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus()
      return
    }
    if (!ENDPOINT) {
      setStatus({ kind: 'unconnected', values })
      return
    }
    setStatus({ kind: 'sending' })
    try {
      const piece = getProduct(values.piece)
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, piece: piece ? piece.name : '' }),
      })
      setStatus(res.ok ? { kind: 'sent' } : { kind: 'failed' })
    } catch {
      setStatus({ kind: 'failed' })
    }
  }

  if (status.kind === 'sent' || status.kind === 'unconnected') {
    const v = status.kind === 'unconnected' ? status.values : null
    const method = v && CONSULT.methods.find((m) => m.id === v.method)
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="py-10 outline-none">
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-pill border border-champagne-400 text-champagne-600">
          <Check className="size-4" strokeWidth={1.5} />
        </span>
        <p className="mt-6 font-display text-display-sm font-light">{status.kind === 'sent' ? 'Thank you.' : 'Not sent: preview only.'}</p>
        <p className="mt-4 text-ink-muted">{status.kind === 'sent' ? CONSULT.sent : CONSULT.unconnected}</p>
        {v && (
          <dl className="mt-8 grid grid-cols-[7rem_1fr] gap-y-2 border-t border-line pt-6 text-caption">
            <dt className="text-ink-muted">Name</dt>
            <dd>{v.name}</dd>
            <dt className="text-ink-muted">Email</dt>
            <dd className="break-all">{v.email}</dd>
            {v.phone && (
              <>
                <dt className="text-ink-muted">Telephone</dt>
                <dd>{v.phone}</dd>
              </>
            )}
            <dt className="text-ink-muted">Reply by</dt>
            <dd>{method?.label}</dd>
            {v.piece && (
              <>
                <dt className="text-ink-muted">Piece</dt>
                <dd>{getProduct(v.piece)?.name}</dd>
              </>
            )}
            <dt className="text-ink-muted">Enquiry</dt>
            <dd className="whitespace-pre-line">{v.message}</dd>
          </dl>
        )}
        <div className="mt-10 flex flex-wrap gap-3">
          {v && (
            <Button variant="outline" onClick={() => setStatus({ kind: 'editing' })}>
              Edit request
            </Button>
          )}
          <Button onClick={onDone}>Close</Button>
        </div>
      </div>
    )
  }

  const sending = status.kind === 'sending'
  const describe = (k: keyof Values, hint = false) => (errors[k] || hint ? `${id(k)}-msg` : undefined)

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-7 py-8">
      {!ENDPOINT && (
        <p className="rounded-sm bg-lavender-100 px-4 py-3 text-caption text-plum-900">
          <span className="font-medium">Integration needed.</span> This form validates your details but is not connected to the Maison yet: nothing will be sent.
        </p>
      )}
      <Field id={id('name')} label="Name" error={errors.name}>
        <input id={id('name')} name="name" autoComplete="name" className={input} value={values.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby={describe('name')} />
      </Field>
      <Field id={id('email')} label="Email" error={errors.email}>
        <input id={id('email')} name="email" type="email" inputMode="email" autoComplete="email" className={input} value={values.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} aria-describedby={describe('email')} />
      </Field>

      <fieldset>
        <legend className="eyebrow text-[0.625rem] text-ink-muted">Preferred contact</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {CONSULT.methods.map((m) => (
            <label key={m.id} className="relative cursor-pointer">
              <input type="radio" name="method" value={m.id} checked={values.method === m.id} onChange={() => set('method', m.id)} className="peer sr-only" />
              <span className="block rounded-pill border border-line px-4 py-2.5 text-caption transition-colors peer-checked:border-plum-900 peer-checked:bg-plum-900 peer-checked:text-pearl peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plum-700 hover:border-plum-900/40">
                {m.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id={id('phone')} label={values.method === 'phone' ? 'Telephone' : 'Telephone (optional)'} error={errors.phone} hint={values.method === 'video' ? 'We will email you a link for the call.' : undefined}>
        <input id={id('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" className={input} value={values.phone} onChange={(e) => set('phone', e.target.value)} aria-invalid={!!errors.phone} aria-required={values.method === 'phone'} aria-describedby={describe('phone', values.method === 'video')} />
      </Field>

      <Field id={id('piece')} label="Piece (optional)">
        <select id={id('piece')} name="piece" className={cn(input, 'cursor-pointer appearance-none')} value={values.piece} onChange={(e) => set('piece', e.target.value)}>
          <option value="">No particular piece</option>
          {PRODUCTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </Field>

      <Field id={id('message')} label="Your enquiry" error={errors.message}>
        <textarea id={id('message')} name="message" rows={4} className={cn(input, 'resize-none text-base')} value={values.message} onChange={(e) => set('message', e.target.value)} aria-invalid={!!errors.message} aria-describedby={describe('message')} placeholder="A stone, a size, an occasion…" />
      </Field>

      {status.kind === 'failed' && (
        <p role="alert" className="text-caption text-plum-700">
          Your request could not be sent. Please check your connection and try again.
        </p>
      )}
      <Button type="submit" disabled={sending} icon={<ArrowRight className="size-4" strokeWidth={1.25} />} className="self-start">
        {sending ? 'Sending…' : 'Send request'}
      </Button>
    </form>
  )
}

/** Consultation request: a right-hand drawer, opened from the hero, product pages, the salon and the footer. */
export function ConsultationSheet() {
  const { overlay, close, consultProductId } = useStore()
  const isOpen = overlay === 'consult'
  // A fresh form each time it opens, pre-filled with the piece it was opened from.
  // (Adjusting state during render when `isOpen` flips, React's documented pattern.)
  const [session, setSession] = useState(0)
  const [wasOpen, setWasOpen] = useState(isOpen)
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen)
    if (isOpen) setSession((s) => s + 1)
  }

  return (
    <Sheet open={isOpen} onClose={close} label={CONSULT.title} side="right" className="bg-pearl text-ink">
      <div className="flex min-h-full flex-col px-6 sm:px-10">
        <div className="flex h-header items-center justify-between border-b border-line">
          <p className="eyebrow">{CONSULT.title}</p>
          <button type="button" onClick={close} aria-label="Close consultation form" className="-mr-2 grid size-11 place-items-center rounded-pill transition-colors hover:bg-lavender-100">
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>
        <p className="mt-8 max-w-sm text-ink-muted">{CONSULT.intro}</p>
        <ConsultationForm key={session} productId={consultProductId} onDone={close} />
      </div>
    </Sheet>
  )
}
