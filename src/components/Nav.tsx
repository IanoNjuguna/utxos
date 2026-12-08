import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Lockup } from './brand'
import type { Theme } from '../hooks/useTheme'

const LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#standard', label: 'The Standard' },
  { href: '#research', label: 'Research' },
]

/**
 * Flat sticky nav. A hairline appears on scroll instead of a shadow or a glass
 * card. Mobile collapses to lockup + primary CTA + a solid panel, so the
 * waitlist never hides behind a hamburger.
 */
export default function Nav({
  theme,
  onToggleTheme,
  onJoin,
}: {
  theme: Theme
  onToggleTheme: () => void
  onJoin: () => void
}) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes the sheet; links close it on navigate.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled ? 'border-line bg-bg' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <a
          href="#top"
          className="flex shrink-0 items-center rounded-brand py-1"
          aria-label="UTxOs Technology, back to top"
        >
          <Lockup />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap text-[0.9375rem] text-muted-strong transition-opacity duration-150 hover:opacity-60"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="hidden h-10 items-center justify-center whitespace-nowrap rounded-brand px-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted transition-opacity duration-150 hover:opacity-60 lg:flex"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>

          <a
            href="https://x.com/utxostech"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Follow UTxOs Technology on X, @utxostech"
            className="hidden h-10 items-center gap-2 whitespace-nowrap font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted transition-opacity duration-150 hover:opacity-60 lg:flex"
          >
            <span aria-hidden="true">X</span>
            <span className="normal-case tracking-normal">@utxostech</span>
          </a>

          <button type="button" onClick={onJoin} className="btn btn-solid">
            Join Waitlist
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-brand border border-line md:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-full bg-fg transition-transform duration-200 ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-fg transition-transform duration-200 ${
                  open ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            ref={panelRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-line bg-bg md:hidden"
          >
            <nav aria-label="Main" className="container-page flex flex-col py-4">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[52px] items-center border-b border-line-soft font-display text-2xl italic text-fg"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-4 flex items-center justify-between">
                <a
                  href="https://x.com/utxostech"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label flex min-h-[44px] items-center"
                >
                  X · @utxostech
                </a>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="label flex min-h-[44px] items-center"
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                  {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
