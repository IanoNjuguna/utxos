import { useEffect, useMemo, useRef, useState } from 'react'
import dagre from '@dagrejs/dagre'
import { motion } from 'motion/react'
import { AlienNode, RobotNode } from './brand'

/**
 * The mechanism. One UTXO splits into VTXOs; some VTXOs split again into robot
 * agents. Layout comes from @dagrejs/dagre so the graph re-flows top-to-bottom
 * on narrow screens instead of being shrunk into mush.
 *
 * Drawing is scroll-linked, not time-linked: scroll progress drives edge
 * stroke-dashoffset and the active annotation. No GSAP: a rAF-throttled scroll
 * handler plus pathLength="1" costs ~0KB extra and keeps the bundle small.
 * Under prefers-reduced-motion the whole graph is drawn once, fully, and static.
 */

type Kind = 'utxo' | 'vtxo' | 'agent'

type NodeDef = { id: string; kind: Kind; r: number; annotation: string }

const NODES: NodeDef[] = [
  { id: 'utxo', kind: 'utxo', r: 42, annotation: 'UTXO · on-chain' },
  { id: 'v1', kind: 'vtxo', r: 28, annotation: 'VTXO · off-chain' },
  { id: 'v2', kind: 'vtxo', r: 28, annotation: 'VTXO · off-chain' },
  { id: 'v3', kind: 'vtxo', r: 28, annotation: 'VTXO · off-chain' },
  { id: 'v4', kind: 'vtxo', r: 28, annotation: 'VTXO · off-chain' },
  { id: 'a1', kind: 'agent', r: 24, annotation: 'AGENT · settles' },
  { id: 'a2', kind: 'agent', r: 24, annotation: 'AGENT · settles' },
  { id: 'a3', kind: 'agent', r: 24, annotation: 'AGENT · settles' },
  { id: 'a4', kind: 'agent', r: 24, annotation: 'AGENT · settles' },
]

// Two of the four VTXOs split again. Enough to show the shape, far from a
// simulated swarm of fifty.
const EDGES: Array<[string, string]> = [
  ['utxo', 'v1'],
  ['utxo', 'v2'],
  ['utxo', 'v3'],
  ['utxo', 'v4'],
  ['v1', 'a1'],
  ['v1', 'a2'],
  ['v3', 'a3'],
  ['v3', 'a4'],
]

const RANK: Record<string, number> = { utxo: 0, v1: 1, v2: 1, v3: 1, v4: 1, a1: 2, a2: 2, a3: 2, a4: 2 }

/** Label block height under a node. Mobile stacks the annotation on two lines. */
const labelHeight = (dir: 'LR' | 'TB') => (dir === 'TB' ? 32 : 24)

const STEPS = [
  {
    n: '01',
    title: 'UTXO',
    state: 'on-chain',
    body: 'One unspent output. The chain only knows how to spend these, which is why every agent payment has to start here.',
  },
  {
    n: '02',
    title: 'VTXO',
    state: 'off-chain',
    body: 'The output is split into bounded VTXOs, each with its own cap. Parallel agents stop sharing one balance.',
  },
  {
    n: '03',
    title: 'AGENT',
    state: 'settles',
    body: 'Agents spend their own output, off-chain. What remains consolidates back to L1.',
  },
]

function layout(dir: 'LR' | 'TB') {
  const LABEL_H = labelHeight(dir)
  const g = new dagre.graphlib.Graph()
  g.setGraph({
    rankdir: dir,
    nodesep: dir === 'LR' ? 26 : 34,
    ranksep: dir === 'LR' ? 118 : 62,
    marginx: dir === 'LR' ? 62 : 46,
    marginy: 18,
  })
  g.setDefaultEdgeLabel(() => ({}))
  NODES.forEach((n) => g.setNode(n.id, { width: n.r * 2, height: n.r * 2 + LABEL_H }))
  EDGES.forEach(([a, b]) => g.setEdge(a, b))
  dagre.layout(g)

  const pos = Object.fromEntries(
    NODES.map((n) => {
      const node = g.node(n.id)
      return [n.id, { x: node.x, y: node.y }]
    }),
  ) as Record<string, { x: number; y: number }>

  return {
    pos,
    width: Math.ceil(g.graph().width ?? 900),
    height: Math.ceil(g.graph().height ?? 460),
  }
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

export default function MechanismDAG() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [dir, setDir] = useState<'LR' | 'TB'>(
    typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches ? 'LR' : 'TB',
  )
  const [progress, setProgress] = useState(0)

  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const onChange = (e: MediaQueryListEvent) => setDir(e.matches ? 'LR' : 'TB')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Scroll progress across the graph band. rAF-throttled, passive listener.
  useEffect(() => {
    if (reduced) {
      setProgress(1)
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const el = sectionRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      setProgress(clamp01((vh * 0.82 - r.top) / (r.height * 0.85)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced, dir])

  const { pos, width, height } = useMemo(() => layout(dir), [dir])
  const LABEL_H = labelHeight(dir)

  const active = progress < 0.34 ? 0 : progress < 0.67 ? 1 : 2

  return (
    <div ref={sectionRef}>
      <div className="grid gap-10 lg:grid-cols-[160px_minmax(0,1fr)_250px] lg:gap-12">
        {/* Step rail. Desktop: vertical, hairline rail. Mobile: horizontal.
            Colour, not opacity, carries the inactive state: at 55% opacity the
            inactive labels fell below 4.5:1 in light mode. */}
        <ol className="relative flex gap-6 overflow-hidden border-b border-line pb-4 lg:mt-2 lg:block lg:self-start lg:border-0 lg:pb-0">
          <span aria-hidden="true" className="absolute left-[3px] top-2 hidden h-full w-px bg-line lg:block" />
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className={`relative flex-1 transition-colors duration-300 lg:flex-none lg:pb-10 lg:pl-7 ${
                i === active ? 'text-fg' : 'text-muted'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-[0.45rem] hidden h-[7px] w-[7px] rounded-full transition-colors duration-300 lg:block ${
                  i === active ? 'bg-signal' : 'bg-muted'
                }`}
              />
              <span className={`label block ${i === active ? 'text-fg' : ''}`}>{s.n}</span>
              <span className="mt-1.5 block font-display text-[1.05rem] font-[900] italic leading-none tracking-[-0.02em] lg:mt-2">
                {s.title}
              </span>
              <span className={`label mt-1 block text-[0.625rem] ${i === active ? 'text-fg' : ''}`}>{s.state}</span>
            </li>
          ))}
        </ol>

        {/* Graph. Annotations sit under each node, never inside it. */}
        <figure className="m-0 min-w-0 max-w-[560px]">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full"
            role="img"
            aria-label="Diagram: one on-chain UTXO splits into four off-chain VTXOs, two of which split again into four robot agents that settle."
          >
            <g>
              {EDGES.map(([a, b], i) => {
                const from = pos[a]
                const to = pos[b]
                const fromR = NODES.find((n) => n.id === a)!.r
                const toR = NODES.find((n) => n.id === b)!.r
                // Each rank draws within its own slice of the scroll progress.
                const start = RANK[a] / 3
                const t = clamp01((progress - start) / (1 / 3))
                // Anchor on the circle edge, not the node centre, so a line never
                // runs through the annotation sitting under the node.
                const fy = from.y - LABEL_H / 2
                const ty = to.y - LABEL_H / 2
                const d =
                  dir === 'LR'
                    ? (() => {
                        const sx = from.x + fromR
                        const ex = to.x - toR
                        const mx = sx + (ex - sx) * 0.5
                        return `M ${sx} ${fy} C ${mx} ${fy}, ${mx} ${ty}, ${ex} ${ty}`
                      })()
                    : (() => {
                        const sy = fy + fromR
                        const ey = ty - toR
                        const my = sy + (ey - sy) * 0.5
                        return `M ${from.x} ${sy} C ${from.x} ${my}, ${to.x} ${my}, ${to.x} ${ey}`
                      })()
                return (
                  <path
                    key={`${a}-${b}-${i}`}
                    d={d}
                    pathLength={1}
                    fill="none"
                    stroke="var(--signal-red)"
                    strokeWidth={1.5}
                    strokeOpacity={0.45}
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: 1,
                      strokeDashoffset: 1 - t,
                      transition: reduced ? undefined : 'stroke-dashoffset 120ms linear',
                    }}
                  />
                )
              })}
            </g>

            {NODES.map((n) => {
              const p = pos[n.id]
              const shown = clamp01((progress - RANK[n.id] * 0.32) / 0.18)
              const cy = p.y - LABEL_H / 2
              return (
                <g key={n.id} opacity={shown} style={{ transition: reduced ? undefined : 'opacity 400ms ease' }}>
                  {n.kind === 'utxo' && (
                    <circle
                      cx={p.x}
                      cy={cy}
                      r={n.r + 7}
                      fill="none"
                      stroke="var(--signal-red)"
                      strokeOpacity={0.28}
                      strokeWidth={1}
                    />
                  )}
                  {n.kind === 'utxo' ? (
                    <AlienNode cx={p.x} cy={cy} r={n.r} />
                  ) : n.kind === 'vtxo' ? (
                    <AlienNode cx={p.x} cy={cy} r={n.r} opacity={0.92} />
                  ) : (
                    <RobotNode cx={p.x} cy={cy} r={n.r} opacity={0.92} />
                  )}
                  {/* Annotations sit under the node. On the vertical (mobile)
                      layout the two halves stack so four siblings can share a
                      390px screen without their labels colliding. */}
                  <text
                    x={p.x}
                    y={cy + n.r + (dir === 'TB' ? 14 : 17)}
                    textAnchor="middle"
                    fill="var(--muted)"
                    style={{
                      fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                      fontSize: 10.5,
                      letterSpacing: '0.13em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {dir === 'TB' ? (
                      <>
                        <tspan x={p.x} dy={0}>
                          {n.annotation.split(' · ')[0]}
                        </tspan>
                        <tspan x={p.x} dy={12}>
                          {n.annotation.split(' · ')[1]}
                        </tspan>
                      </>
                    ) : (
                      n.annotation.toUpperCase()
                    )}
                  </text>
                </g>
              )
            })}
          </svg>
          <figcaption className="sr-only">
            A single UTXO on Bitcoin is split into four VTXOs. Two VTXOs split again into four
            agents, which settle spend back to L1.
          </figcaption>
        </figure>

        {/* Live annotation for the active step. Same height at every step so the
            graph never jumps as the scroll crosses a threshold. */}
        <div className="min-h-[7.5rem] lg:mt-2">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="label label-strong">
              {STEPS[active].n} · {STEPS[active].title} {STEPS[active].state}
            </p>
            <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-[1.6] text-muted-strong">
              {STEPS[active].body}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
