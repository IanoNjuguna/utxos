import WaitlistForm from './WaitlistForm'

const ROWS = [
  'Research swarms',
  'Pay-per-token inference',
  'Compute escrow',
  'Agent-to-agent subcontracting',
]

/**
 * Terse labelled rows, hairline-separated, plus the closing CTA. Rows are text,
 * not links: there are no case-study pages to promise yet.
 */
export default function UseCases() {
  return (
    <section
      id="research"
      aria-labelledby="research-title"
      className="scroll-mt-16 border-t border-line md:scroll-mt-[72px]"
    >
      <div className="container-page py-section">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <p className="label">04 / Research</p>
          <p className="label hidden sm:block">Use cases</p>
        </div>

        <h2 id="research-title" className="mt-5 h2 max-w-[16ch]">
          Where agents will spend.
        </h2>

        <ul className="mt-12 border-t border-line">
          {ROWS.map((row, i) => (
            <li key={row} className="border-b border-line">
              <div className="flex items-baseline gap-6 py-5 sm:gap-10 sm:py-6">
                <span className="label w-6 shrink-0 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-[clamp(1.35rem,1rem+2.2vw,2.1rem)] font-[900] italic leading-none tracking-[-0.03em]">
                  {row}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {/* Closing CTA */}
        <div className="mt-20 grid gap-x-12 gap-y-8 border-t border-line pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h2 max-w-[14ch]">Safe spending for AI agents.</h2>
          </div>
          <div className="lg:col-span-5 lg:pt-2">
            <WaitlistForm id="closing-email" buttonLabel="Join Private Alpha" />
          </div>
        </div>
      </div>
    </section>
  )
}
