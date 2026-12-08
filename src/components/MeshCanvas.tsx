import { useEffect, useRef } from 'react'

/**
 * Hero constellation mesh. Hand-rolled Canvas 2D, no library.
 *
 * Performance contract:
 * - DPR capped at 2 (a 3x phone would otherwise fill 9x the pixels).
 * - Node count scales with viewport area (~90 desktop, ~34 phone), not fixed.
 * - One rAF loop, paused by IntersectionObserver when the hero leaves the
 *   viewport and by visibilitychange when the tab is hidden.
 * - No shadowBlur, no per-frame allocations inside the loop, no matrix work
 *   beyond the DPR transform: fills and lines only.
 * - prefers-reduced-motion: a single static draw, no pulse, no split.
 *
 * Composition: density is weighted toward the edges so the type sits in a
 * cleared ellipse (measured from the headline element, not hard-coded).
 */

type Node = {
  x: number
  y: number
  r: number
  /** Phase offset in radians: nodes breathe out of sync, never as a wave. */
  phase: number
  speed: number
  /** 0 = centre, 1 = edge. Drives both opacity and edge weight. */
  edgeWeight: number
}

type Split = {
  x: number
  y: number
  angle: number
  started: number
  duration: number
}

const RED = [236, 13, 18] as const

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function MeshCanvas({
  theme,
  clearRefs = [],
  className = '',
}: {
  theme: 'dark' | 'light'
  clearRefs?: Array<React.RefObject<HTMLElement>>
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const reduced = prefersReduced()
    const ink = theme === 'dark' ? [245, 242, 238] : [5, 5, 5]

    let width = 0
    let height = 0
    let dpr = 1
    let nodes: Node[] = []
    let edges: Array<[number, number]> = []
    let splits: Split[] = []
    let raf = 0
    let visible = true
    let lastSplit = 0
    /** Rectangles the mesh must keep clear: the copy block and the spec sheet. */
    let clear: Array<{ cx: number; cy: number; rx: number; ry: number }> = []

    const rand = (min: number, max: number) => min + Math.random() * (max - min)

    /** Distance from centre of the canvas, normalised 0..1.5. */
    const norm = (x: number, y: number) => {
      const dx = (x - width / 2) / (width / 2)
      const dy = (y - height / 2) / (height / 2)
      return Math.min(1.5, Math.hypot(dx, dy))
    }

    const inClear = (x: number, y: number) =>
      clear.some((c) => {
        const dx = (x - c.cx) / c.rx
        const dy = (y - c.cy) / c.ry
        return dx * dx + dy * dy < 1
      })

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      if (!width || !height) return

      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Cleared ellipses: the copy block and the spec sheet, plus breathing room.
      clear = clearRefs
        .map((ref) => {
          const el = ref.current
          if (!el) return null
          const hr = el.getBoundingClientRect()
          return {
            cx: hr.left - rect.left + hr.width / 2,
            cy: hr.top - rect.top + hr.height / 2,
            rx: hr.width / 2 + (width < 640 ? 14 : 36),
            ry: hr.height / 2 + (width < 640 ? 14 : 28),
          }
        })
        .filter((c): c is { cx: number; cy: number; rx: number; ry: number } => c !== null)

      // Area-driven count: ~34 nodes on a phone, ~88 on a laptop.
      const target = Math.max(
        18,
        Math.min(90, Math.round((width * height) / (width < 640 ? 8000 : 11000))),
      )

      nodes = []
      let guard = 0
      while (nodes.length < target && guard < target * 40) {
        guard++
        const x = rand(0, width)
        const y = rand(0, height)
        if (inClear(x, y)) continue
        const w = norm(x, y)
        // Rejection sampling: edges are likelier, the centre stays sparse.
        if (Math.random() > 0.2 + 0.8 * Math.pow(w, 1.5)) continue
        nodes.push({
          x,
          y,
          r: rand(1.2, 2.4) * (width < 640 ? 0.95 : 1),
          phase: rand(0, Math.PI * 2),
          speed: rand(0.28, 0.62),
          edgeWeight: w,
        })
      }

      // Nearest-neighbour graph. Two links per node is enough to read as a mesh
      // and keeps the draw under a few hundred line ops. Edges that would cross
      // the copy block are dropped rather than faded, so no line runs behind text.
      edges = []
      const seen = new Set<string>()
      const maxLen = Math.min(width, height) * 0.17
      nodes.forEach((a, i) => {
        const neighbours = nodes
          .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
          .filter((n) => n.j !== i)
          .sort((p, q) => p.d - q.d)
          .slice(0, 2)
        neighbours.forEach(({ j, d }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`
          if (d > maxLen || seen.has(key)) return
          const b = nodes[j]
          if (inClear((a.x + b.x) / 2, (a.y + b.y) / 2)) return
          seen.add(key)
          edges.push([i, j])
        })
      })
    }

    const drawNode = (n: Node, t: number) => {
      let alpha = (theme === 'dark' ? 0.15 : 0.13) + n.edgeWeight * 0.15
      let r = n.r
      if (!reduced) {
        // Out-of-sync breathing. Amplitude is deliberately tiny; it should read
        // as a live substrate, not a screensaver.
        alpha += Math.sin(t * n.speed + n.phase) * 0.075
        r += Math.sin(t * n.speed + n.phase) * 0.35
      }
      ctx.beginPath()
      ctx.arc(n.x, n.y, Math.max(0.6, r), 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${ink[0]},${ink[1]},${ink[2]},${alpha.toFixed(3)})`
      ctx.fill()
    }

    /** A node briefly splits into two VtxO children, edge drawn between them. */
    const drawSplit = (s: Split, t: number) => {
      const p = Math.min(1, (t - s.started) / s.duration)
      // Ease out, then fade in the last quarter.
      const spread = 1 - Math.pow(1 - p, 3)
      const alpha = p < 0.75 ? 1 : 1 - (p - 0.75) / 0.25
      const dist = 22 * spread
      const dx = Math.cos(s.angle) * dist
      const dy = Math.sin(s.angle) * dist

      ctx.strokeStyle = `rgba(${RED[0]},${RED[1]},${RED[2]},${0.22 * alpha})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(s.x, s.y)
      ctx.lineTo(s.x + dx, s.y + dy)
      ctx.moveTo(s.x, s.y)
      ctx.lineTo(s.x - dx, s.y - dy)
      ctx.stroke()

      for (const sign of [1, -1]) {
        ctx.beginPath()
        ctx.arc(s.x + dx * sign, s.y + dy * sign, 1.6 * spread, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${RED[0]},${RED[1]},${RED[2]},${0.5 * alpha})`
        ctx.fill()
      }
    }

    let start = 0
    const frame = (now: number) => {
      if (!start) start = now
      const t = (now - start) / 1000

      ctx.clearRect(0, 0, width, height)

      ctx.lineWidth = 1
      for (const [i, j] of edges) {
        const a = nodes[i]
        const b = nodes[j]
        const w = (a.edgeWeight + b.edgeWeight) / 2
        const alpha = 0.035 + w * 0.075
        ctx.strokeStyle = `rgba(${ink[0]},${ink[1]},${ink[2]},${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      for (const n of nodes) drawNode(n, t)

      // One split at a time, every 9-15s. Mechanism storytelling, not spectacle.
      if (!reduced && t - lastSplit > 9 && Math.random() < 0.012) {
        const candidates = nodes.filter((n) => n.edgeWeight > 0.45)
        const parent = candidates[Math.floor(Math.random() * candidates.length)]
        if (parent) {
          splits.push({
            x: parent.x,
            y: parent.y,
            angle: rand(0, Math.PI * 2),
            started: t,
            duration: 2.6,
          })
          lastSplit = t
        }
      }
      splits = splits.filter((s) => t - s.started < s.duration)
      splits.forEach((s) => drawSplit(s, t))

      raf = requestAnimationFrame(frame)
    }

    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 1
      for (const [i, j] of edges) {
        const w = (nodes[i].edgeWeight + nodes[j].edgeWeight) / 2
        ctx.strokeStyle = `rgba(${ink[0]},${ink[1]},${ink[2]},${(0.035 + w * 0.075).toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(nodes[i].x, nodes[i].y)
        ctx.lineTo(nodes[j].x, nodes[j].y)
        ctx.stroke()
      }
      nodes.forEach((n) => drawNode(n, 0))
    }

    const startLoop = () => {
      if (reduced) {
        renderStatic()
        return
      }
      stop()
      raf = requestAnimationFrame(frame)
    }

    build()
    startLoop()

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !document.hidden) startLoop()
        else stop()
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    const onVisibility = () => {
      if (document.hidden) stop()
      else if (visible) startLoop()
    }
    document.addEventListener('visibilitychange', onVisibility)

    // Rebuild on resize, debounced to one frame. Theme changes re-run the effect.
    let resizeId = 0
    let lastWidth = width
    const onResize = () => {
      window.clearTimeout(resizeId)
      resizeId = window.setTimeout(() => {
        if (Math.abs(canvas.getBoundingClientRect().width - lastWidth) < 1) return
        lastWidth = canvas.getBoundingClientRect().width
        stop()
        splits = []
        build()
        startLoop()
      }, 180)
    }
    window.addEventListener('resize', onResize)

    return () => {
      stop()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      window.clearTimeout(resizeId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  )
}
