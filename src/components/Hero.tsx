import { useRef } from 'react'
import { motion } from 'motion/react'
import MeshCanvas from './MeshCanvas'
import type { Theme } from '../hooks/useTheme'

/**
 * Hero. One claim, one line of mechanism, two CTAs. The mesh sits behind and is
 * cleared under the headline (measured, not guessed) so the type never fights it.
 * No product screenshot: there is no product to show yet, and inventing one
 * would be the exact claim this page must not make.
 */
export default function Hero({ theme, onJoin }: { theme: Theme; onJoin: () => void }) {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const specRef = useRef<HTMLDListElement>(null)

  const rise = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }

  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Three cleared zones: headline, CTA row, spec sheet. Body copy sits over
          the mesh at its faintest, which reads as texture rather than noise. */}
      <MeshCanvas theme={theme} clearRefs={[headlineRef, actionsRef, specRef]} />

      <div className="container-page relative flex min-h-[calc(100svh-4rem)] flex-col justify-center pt-[clamp(3rem,8vh,7rem)] pb-[clamp(3.5rem,9vh,7rem)]">
        <div className="grid grid-cols-12 items-end gap-y-12">
          <div className="col-span-12 lg:col-span-9">
            <motion.h1
              ref={headlineRef}
              {...rise}
              transition={{ ...rise.transition, delay: 0.05 }}
              className="display max-w-[19ch]"
            >
              The financial OS for agentic swarms.
            </motion.h1>

            <motion.p
              {...rise}
              transition={{ ...rise.transition, delay: 0.18 }}
              className="mt-7 max-w-[48ch] text-step-1 leading-[1.5] text-muted-strong"
            >
              a UTXO splits into VTXOs — bounded, off-chain spending outputs that settle to
              parallel agents.
            </motion.p>

            <motion.div
              ref={actionsRef}
              {...rise}
              transition={{ ...rise.transition, delay: 0.28 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <button type="button" onClick={onJoin} className="btn btn-solid w-full sm:w-auto">
                Request Early Access
              </button>
              <a
                href="https://x.com/utxostech"
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-ghost w-full sm:w-auto"
              >
                Follow the Research
                <span aria-hidden="true" className="translate-y-[-0.5px]">
                  ↗
                </span>
              </a>
            </motion.div>
          </div>

          {/* Spec sheet, not a badge: facts that are true today, aligned on one edge. */}
          <motion.dl
            ref={specRef}
            {...rise}
            transition={{ ...rise.transition, delay: 0.36 }}
            className="col-span-12 grid gap-0 border-t border-line md:ml-auto md:max-w-[420px] lg:col-span-3 lg:mb-1 lg:ml-0 lg:max-w-none lg:border-t-0"
          >
            {[
              ['Stage', 'Pre-launch'],
              ['Build', 'Active'],
              ['Lab', 'Nairobi'],
              ['Handle', '@utxostech'],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex items-baseline justify-between gap-4 border-b border-line-soft py-3 lg:py-2.5"
              >
                <dt className="label">{k}</dt>
                <dd className="font-mono text-[0.8125rem] text-fg">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
