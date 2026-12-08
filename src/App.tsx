import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import WhyVtxos from './components/WhyVtxos'
import UseCases from './components/UseCases'
import Footer from './components/Footer'
import WaitlistModal from './components/WaitlistModal'
import { useTheme } from './hooks/useTheme'

/**
 * Dagre and the DAG component are split into their own chunks and only mounted
 * once the section is within ~800px of the viewport, so @dagrejs/dagre
 * (≈15.5KB gzip plus parse time) stays off the hero's critical path.
 */
const MechanismDAG = lazy(() => import('./components/MechanismDAG'))

function useNearViewport(rootMargin = '800px') {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [near, rootMargin])

  return { ref, near }
}

/**
 * Five sections, no filler: nav · hero · architecture · standard · research
 * (with the closing CTA) · footer.
 *
 * MotionConfig reducedMotion="user" makes every motion/react animation honour
 * the OS setting in one place; the canvas and the DAG read the media query
 * themselves because they are not React-animated.
 */
export default function App() {
  const { theme, toggle } = useTheme()
  const [modalOpen, setModalOpen] = useState(false)
  const openModal = () => setModalOpen(true)
  const dag = useNearViewport()

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-fg focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-bg"
      >
        Skip to content
      </a>

      <Nav theme={theme} onToggleTheme={toggle} onJoin={openModal} />

      <main id="main">
        <Hero theme={theme} onJoin={openModal} />

        <section
          id="architecture"
          aria-labelledby="mechanism-thesis"
          className="scroll-mt-16 border-t border-line md:scroll-mt-[72px]"
        >
          <div className="container-page py-section">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="label">02 / Architecture</p>
              <p className="label hidden sm:block">UTXO → VTXO → agent</p>
            </div>

            <p className="mt-6 max-w-[46ch] text-step-1 leading-[1.5] text-muted-strong">
              A single on-chain output becomes many bounded spending outputs.
            </p>

            {/* Reserved height while the chunk loads, so the section never jumps. */}
            <div
              ref={dag.ref}
              className={`mt-12 ${dag.near ? '' : 'min-h-[520px] lg:min-h-[600px]'}`}
            >
              {dag.near && (
                <Suspense fallback={null}>
                  <MechanismDAG />
                </Suspense>
              )}
            </div>

            <h2 id="mechanism-thesis" className="mt-20 h2 max-w-[18ch]">
              Agents will transact. UTXOs will settle.
            </h2>
          </div>
        </section>

        <WhyVtxos />
        <UseCases />
      </main>

      <Footer />
      <WaitlistModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </MotionConfig>
  )
}
