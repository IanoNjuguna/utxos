import { useState } from 'react'

/**
 * Front-end only. This deliberately does not POST anywhere and does not store
 * the address: collecting emails from a static page without an endpoint would
 * be a silent data-loss bug dressed up as a feature. Wire `onSubmit` to a real
 * provider (and a real privacy note) before launch.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function WaitlistForm({
  id,
  buttonLabel = 'Join Private Alpha',
  note = 'Front-end only. No addresses are collected yet.',
  autoFocus = false,
}: {
  id: string
  buttonLabel?: string
  note?: string
  autoFocus?: boolean
}) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')

  const noteId = `${id}-note`

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!EMAIL.test(email.trim())) {
      setStatus('error')
      return
    }
    setStatus('done')
  }

  if (status === 'done') {
    return (
      <div role="status" aria-live="polite">
        <p className="label label-strong">
          <span
            aria-hidden="true"
            className="mr-2 inline-block h-[5px] w-[5px] translate-y-[-1px] rounded-full bg-signal align-middle"
          />
          Front-end only
        </p>
        <p className="mt-3 max-w-[42ch] text-[0.9375rem] leading-[1.6] text-muted-strong">
          Nothing was sent and nothing was stored. Connect this form to your provider before alpha
          opens.
        </p>
        <button
          type="button"
          onClick={() => {
            setEmail('')
            setStatus('idle')
          }}
          className="label mt-4 inline-flex min-h-[44px] items-center underline decoration-line underline-offset-4 hover:decoration-fg"
        >
          Use another address
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="w-full">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label htmlFor={id} className="label mb-2 block">
            Email
          </label>
          <input
            id={id}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoFocus={autoFocus}
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (status === 'error') setStatus('idle')
            }}
            aria-invalid={status === 'error'}
            aria-describedby={noteId}
            placeholder="you@lab.xyz"
            className="field"
          />
        </div>
        <button type="submit" className="btn btn-solid shrink-0 sm:mb-px">
          {buttonLabel}
        </button>
      </div>

      {/* Error copy stays in foreground colour: signal red is 4.06:1 on bone,
          which fails AA for 11px text. The red dot carries the signal instead. */}
      <p
        id={noteId}
        aria-live="polite"
        className={`mt-3 max-w-[46ch] font-mono text-[0.6875rem] leading-[1.6] tracking-[0.04em] ${
          status === 'error' ? 'text-fg' : 'text-muted'
        }`}
      >
        {status === 'error' ? (
          <>
            <span
              aria-hidden="true"
              className="mr-2 inline-block h-[5px] w-[5px] translate-y-[-1px] rounded-full bg-signal align-middle"
            />
            Enter a valid email address, e.g. you@lab.xyz.
          </>
        ) : (
          note
        )}
      </p>
    </form>
  )
}
