import { useEffect, useRef } from 'react'
import WaitlistForm from './WaitlistForm'

/**
 * Native <dialog> for the modal: focus trapping, Escape, and top-layer
 * stacking come from the platform instead of ~2KB of hand-rolled trap code.
 */
export default function WaitlistModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  // showModal() does not stop the page behind it from scrolling.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby="waitlist-title"
      onClose={onClose}
      onClick={(e) => {
        // Backdrop click: the event target is the dialog element itself.
        if (e.target === ref.current) onClose()
      }}
      className="m-auto w-[min(560px,calc(100vw-2rem))] rounded-brand border border-line bg-bg p-0 text-fg backdrop:bg-[rgba(5,5,5,0.72)]"
      style={{ margin: 'auto' }}
    >
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-6">
          <p className="label">Private alpha</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="-mr-2 -mt-2 flex h-11 w-11 items-center justify-center text-muted transition-opacity duration-150 hover:opacity-60"
          >
            <span aria-hidden="true" className="relative block h-3.5 w-3.5">
              <span className="absolute top-1/2 h-px w-full rotate-45 bg-current" />
              <span className="absolute top-1/2 h-px w-full -rotate-45 bg-current" />
            </span>
          </button>
        </div>

        <h2 id="waitlist-title" className="mt-6 text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] leading-[0.95]">
          Request early access.
        </h2>
        <p className="mt-4 max-w-[42ch] text-[0.9375rem] leading-[1.6] text-muted-strong">
          UTxOs is pre-launch and actively building. Leave an address for testnet and research
          notes.
        </p>

        <div className="mt-7">
          <WaitlistForm
            id="modal-email"
            buttonLabel="Request Access"
            autoFocus
            note="Front-end only. Nothing is sent or stored until this form points at a real endpoint."
          />
        </div>
      </div>
    </dialog>
  )
}
