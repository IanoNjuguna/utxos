import { AlienMark } from './brand'

/**
 * Footer: facts, one row, then the wordmark used as texture. No sitemap for a
 * five-section page, no second email field (the closing CTA owns that job).
 */
export default function Footer() {
  return (
    <footer className="border-t border-line pt-12">
      <div className="container-page">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <AlienMark size={30} />
            <div>
              <p className="font-display text-[1.05rem] font-[900] italic leading-none tracking-[-0.02em]">
                UTxOs Technology
              </p>
              <p className="mt-2 max-w-[36ch] text-[0.8125rem] leading-[1.6] text-muted">
                Frontier crypto research lab. The financial OS for agentic swarms.
              </p>
            </div>
          </div>

          <ul className="flex flex-col gap-2 font-mono text-[0.75rem] uppercase tracking-[0.14em] text-muted sm:items-end">
            <li>Nairobi, Kenya</li>
            <li>
              <a
                href="https://x.com/utxostech"
                target="_blank"
                rel="noreferrer noopener"
                className="transition-opacity duration-150 hover:opacity-60"
              >
                @utxostech
              </a>
            </li>
            <li>
              <a href="https://utxos.tech" className="transition-opacity duration-150 hover:opacity-60">
                utxos.tech
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* The alien as watermark: BRAND.md names the icon the brand's watermark,
          so the footer carries the mark rather than a second wordmark. Cropped
          by the footer edge, which is the point of a watermark. */}
      <div aria-hidden="true" className="mt-10 select-none">
        <div className="container-page">
          <div className="relative h-[clamp(4rem,8vw,7rem)] overflow-hidden">
            <AlienMark
              color="var(--ghost-mark)"
              className="absolute -bottom-[30%] left-0 h-[clamp(9rem,18vw,16rem)] w-auto"
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
