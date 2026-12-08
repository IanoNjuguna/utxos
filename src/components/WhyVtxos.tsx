import { motion } from 'motion/react'
import { BoltIcon, LockIcon, SplitIcon } from './brand'

const NOTES = [
  {
    icon: SplitIcon,
    title: 'Parallel isolated outputs',
    body: 'Each agent spends a separate output. No shared account queue, no sequencing between agents that never needed to know about each other.',
  },
  {
    icon: LockIcon,
    title: 'Bounded per-agent caps',
    body: 'A cap is set per output before the agent runs. Sub-accounting, without a centralized treasury key watching every spend.',
  },
  {
    icon: BoltIcon,
    title: 'Sub-cent off-chain settlement',
    body: 'Spend at sub-cent sizes off-chain, then consolidate the remainder back to L1.',
  },
]

/**
 * Three mechanism notes on one rail, not three cards. The rail is the design:
 * one mechanism with three properties. Title and body share a two-column row on
 * desktop so the text block lines up on one vertical edge instead of floating.
 */
export default function WhyVtxos() {
  return (
    <section
      id="standard"
      aria-labelledby="standard-title"
      className="scroll-mt-16 border-t border-line md:scroll-mt-[72px]"
    >
      <div className="container-page py-section">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label">03 / The Standard</p>
            <h2 id="standard-title" className="mt-5 h2 max-w-[12ch]">
              Why VTXOs.
            </h2>
            <p className="mt-5 max-w-[28ch] text-[0.9375rem] leading-[1.6] text-muted">
              The VTXO is the unit agents spend. Three properties do the work.
            </p>
          </div>

          <ol className="relative lg:col-span-8">
            <span
              aria-hidden="true"
              className="absolute left-[15px] top-2 hidden h-[calc(100%-3rem)] w-px bg-line lg:block"
            />
            {NOTES.map((n, i) => {
              const Icon = n.icon
              return (
                <motion.li
                  key={n.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="relative border-t border-line-soft py-8 pl-12 first:border-t-0 lg:border-t-0 lg:py-0 lg:pb-10 lg:pl-14"
                >
                  <span className="absolute left-0 top-[1.85rem] flex h-8 w-8 items-center justify-center rounded-full bg-bg lg:top-[0.15rem]">
                    <Icon className="h-[19px] w-[19px] text-signal" />
                  </span>
                  <div className="lg:grid lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-8">
                    <h3 className="font-display text-[1.25rem] font-[900] not-italic leading-[1.2] tracking-[-0.02em] [text-wrap:balance]">
                      {n.title}
                    </h3>
                    <p className="mt-2 max-w-[48ch] text-[0.9375rem] leading-[1.65] text-muted-strong lg:mt-0">
                      {n.body}
                    </p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
