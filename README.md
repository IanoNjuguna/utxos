# UTxOs Technology — utxos.tech

Pre-launch landing page for **UTxOs Technology**, a frontier crypto research lab
building the financial OS for agentic swarms.

Five sections, one route, no invented product. There is no dashboard, no fake
transaction feed, no metrics, no pricing, no SDK snippets, and no GitHub link.
The mechanism (one UTXO → bounded VTXOs → parallel agents) is the product story;
everything else is copy discipline.

React 18 + Vite 6 + TypeScript + Tailwind 3, brand tokens as CSS variables.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build -> dist/
npm run preview    # serve the production build
npm run typecheck  # tsc -b
npm run lint       # eslint (typescript-eslint + react-hooks)
```

Node 20+ (built on Node 24).

---

## Structure

```
index.html                  theme bootstrap (pre-paint), meta, font preload
public/
  fonts/                    self-hosted woff2: Inter, Inter Tight (roman+italic), JetBrains Mono
  assets/                   real brand SVGs + favicons + og.png (see "Assets")
  robots.txt
src/
  main.tsx                  React entry
  App.tsx                   page shell, five sections, lazy DAG
  components/
    Nav.tsx                 sticky nav, theme toggle, mobile sheet
    Hero.tsx                headline, subline, CTAs, canvas mesh
    MeshCanvas.tsx          Canvas 2D constellation mesh
    MechanismDAG.tsx        dagre layout + SVG DAG + scroll-linked draw
    WhyVtxos.tsx            three mechanism notes on one rail
    UseCases.tsx            mono-labelled rows + closing CTA
    WaitlistForm.tsx        shared client-side-only form
    WaitlistModal.tsx       native <dialog> early-access modal
    Footer.tsx              facts + alien watermark
    brand.tsx               inlined alien, robot, icons, lockup
  hooks/useTheme.ts         dark/light, persisted
  styles/
    tokens.css              CSS variables + @font-face
    tailwind.css            base + component layer
```

Two small files beyond the suggested layout: `brand.tsx` (one source of truth
for the mark so the DAG and the nav cannot drift) and `WaitlistForm.tsx` (the
closing block and the modal share one validated form instead of two copies).

---

## Design system

**Colour.** `--signal-red #EC0D12`, `--void-black #050505`, `--bone-white #F5F2EE`,
`--ash #969696` live in `tokens.css`. Components only ever read semantic tokens
(`--bg`, `--fg`, `--muted`, `--line`), so the light/dark swap is one class on
`<html>` and no component knows which mode it is in. Red is a signal: the alien,
the DAG edges, the active step marker, focus rings. It is never a background.

**Light-mode muted is not `--ash`.** `#969696` on bone is 2.5:1. Light mode uses
`#6A6560` (5.2:1). The raw brand value is kept, unused for text.

**Type.** Headlines are Inter Tight 900 italic (`--display`, fluid
`clamp(2.06rem, 0.5rem + 5vw, 5.25rem)`, tracking `-0.04em`, leading `0.86`).
Labels are JetBrains Mono uppercase at `0.16em` tracking. Body is Inter, capped
at 48-54ch. All three are self-hosted (`public/fonts`) with a preload on the
italic headline face only.

**Why not Archivo Black:** Archivo Black ships a single weight and no true
italic; using it would mean a synthetic skew. Decision (Ian, 2026-12-08): no
skew, so the headline face is Inter Tight 900 italic, which is a real italic.
Swapping to Archivo Black later is a one-line change in `tokens.css` if a
skewed face is ever wanted.

**Layout.** Every section shares one left edge (`--gutter` inside a 1240px
container) and hairline rules at `--line`. Section headers are mono indices
(`03 / The Standard`) with no eyebrow badges, pills, or status chips anywhere.
Annotations sit under nodes, never inside them.

---

## Behaviour

**Hero mesh** (`MeshCanvas.tsx`). Canvas 2D, no library.
- Node count from viewport area: ~34 on a phone, ~88 on a laptop (clamped 18–90).
- DPR capped at 2.
- Density is rejection-sampled toward the edges; three measured clear zones keep
  the headline, CTA row and spec sheet free of lines.
- Nodes breathe on independent phases; every 9–15s a node splits into two
  red VTXO children for ~2.6s, then fades.
- Pauses via `IntersectionObserver` when the hero leaves the viewport and on
  `visibilitychange`. Rebuilds on resize (debounced).
- `prefers-reduced-motion`: one static draw, no pulse, no split.

**Mechanism DAG** (`MechanismDAG.tsx`). `@dagrejs/dagre` lays out 1 UTXO →
4 VTXOs → 4 agents; two VTXOs split again. Layout is `LR` on desktop and `TB`
below 900px, with the annotations stacked onto two lines in the vertical layout
so four siblings fit a 390px screen without collisions.

Drawing is scroll-linked, not time-linked: a rAF-throttled scroll handler drives
`stroke-dashoffset` on edges (`pathLength="1"`, so no `getTotalLength()` reads)
and cross-fades the active step annotation. No GSAP: ScrollTrigger would add
~45KB for one tween, and the scroll progress here is 12 lines of arithmetic.
Under reduced motion the graph is drawn once, fully, static.

The DAG chunk is lazy: `React.lazy` + an 800px `rootMargin` IntersectionObserver,
so dagre (15.5KB gzip + parse) is not on the hero's critical path. Height is
reserved while it loads.

**Theme.** Set before first paint by a ~200B inline script in `index.html`
(stored choice → system preference), persisted in `localStorage`, and mirrored
into `meta[name=theme-color]`.

---

## Assets

Real brand assets are used; there are no placeholder SVGs.

| Where | Source file in the brand pack |
| --- | --- |
| Alien path (nav, DAG nodes, footer watermark) | `07-vector/utxos-icon-vector.svg` |
| Robot agent (DAG leaves) | `11-icons-illustrations-motion/icons/agent-robot.svg` |
| Rail icons (split, lock, bolt) | `11-…/icons/utxo-split.svg`, `lock-task.svg`, `settle-bolt.svg` |
| `public/assets/mark.svg` | `10-navbar/navbar-icon-red.svg` |
| `public/assets/favicon*.png/ico`, `apple-touch-icon-180.png`, `icon-512.png` | `10-navbar/` |
| `public/assets/og.png` | `11-…/illustrations/og-share-1200x630.png` |

The alien and robot are inlined in `src/components/brand.tsx` (one path string,
one source of truth) so they can be scaled inside the DAG SVG and recoloured via
`currentColor`/tokens. To update art, replace those path strings — not the
component API.

The wordmark in the nav is type-set in the brand headline face next to the real
alien, so the lockup inherits the theme colour without shipping six PNG variants.
If you prefer the supplied lockup SVG, drop it into `public/assets/` and swap
`<Lockup />` in `brand.tsx` for an `<img>`.

---

## Performance

Measured on the production build (`npm run build && npm run preview`),
Lighthouse 12, mobile preset (simulated slow 4G, 4× CPU):

```
performance 90   accessibility 100   best practices 100   seo 100
FCP 2.3s · LCP 2.8s · TBT 200ms · CLS 0 · total 291 KiB
```

Bundle (gzip):

| Chunk | Raw | Gzip | When |
| --- | --- | --- | --- |
| `react` | 142.9 kB | **45.8 kB** | initial |
| `motion` | 114.5 kB | **37.8 kB** | initial |
| `index` (app code) | 26.6 kB | **9.3 kB** | initial |
| `dagre` | 42.6 kB | **15.5 kB** | on approach to the mechanism |
| `MechanismDAG` | 6.2 kB | **2.7 kB** | on approach to the mechanism |
| `style` | 20.9 kB | **5.5 kB** | initial |

Initial JS **92.9 kB gzip**, full page **111.1 kB gzip**: inside the ~150 kB
budget with room for one more dependency.

To go further, in order of payoff:
1. `LazyMotion` + `m.*` components instead of the full `motion` bundle: motion
   drops from 37.8 kB to roughly 6 kB (≈30 kB off initial).
2. Inline the ~5.5 kB critical CSS into `index.html` and load the sheet async:
   removes the only render-blocking request (~700ms on the Lighthouse profile).
3. Subset the fonts to Latin + the punctuation actually used (the woff2 files are
   already latin-range Google subsets; hero italic is 47 kB).
4. Replace dagre with a hand-placed coordinate table if the topology is fixed:
   removes 15.5 kB and the whole deferred chunk. dagre is kept because the mobile
   `TB` re-layout comes free.

Interactions animate transform and opacity only. The canvas and the DAG are the
only continuous animations, and only one is ever on screen.

---

## Accessibility

- Skip link, one `<h1>`, ordered headings, landmarks (`header`/`main`/`footer`),
  `aria-labelledby` on sections.
- Focus ring: 2px signal red, `outline-offset: 3px`, `:focus-visible` only.
  Verified by tabbing: skip → lockup → 3 nav links → theme → X → Join → hero CTAs.
- Modal is a native `<dialog>` (`showModal`): focus trap, Escape, top layer, and
  focus restore come from the platform. Backdrop click closes. Body scroll locked.
- Forms: labelled input, `aria-invalid`, `aria-live="polite"` note, client-side
  email validation. Nothing is sent or stored (see below).
- Canvas is `aria-hidden`; the DAG is `role="img"` with a description plus a
  `<figcaption>` and a real text step list beside it.
- Contrast: every text pair is ≥ 4.5:1 (bone/void 18.3, ash/void 6.9,
  light muted 5.2). Signal red is 4.5:1 on void and 4.06:1 on bone, so red is
  never used for small text: error and status copy is foreground colour with a
  red dot carrying the signal.
- `prefers-reduced-motion`: MotionConfig `reducedMotion="user"`, static mesh,
  static DAG, no smooth scrolling, no modal animation.

**The waitlist is front-end only.** `WaitlistForm` validates and then shows a
state that says nothing was sent. It does not POST, does not log, and does not
persist. Wire `submit()` to a provider (and add a real privacy note) before alpha
opens; the success copy is a deliberate placeholder, not an oversight.

---

## Testing

```bash
npm run build && npm run preview      # production build on :4173

# Lighthouse (mobile preset, then desktop)
npx lighthouse http://localhost:4173 --view
npx lighthouse http://localhost:4173 --preset=desktop --view

# Bundle size
npm run build && du -sh dist
gzip -c dist/assets/*.js | wc -c
```

Manual pass:
1. **Reduced motion**: DevTools → Rendering → Emulate `prefers-reduced-motion:
   reduce`. Hero mesh is a still frame; DAG is fully drawn on arrival; no pulse.
2. **Theme**: toggle in nav (or `localStorage.utxos-theme = 'light'`). No flash on
   reload. Both modes keep the same red.
3. **Mobile (390px)**: single column, DAG re-flows top-to-bottom with two-line
   annotations, CTAs are 48px+ and full width, nav sheet reachable by thumb.
4. **Keyboard**: Tab to the nav, hero CTAs, form, modal. Escape closes the modal.
   Enter submits the form. Invalid email → error, valid → the "front-end only"
   state.
5. **Perf**: DevTools Performance, 4× CPU throttle, scroll the hero and the DAG.
   Look for frames over 16ms; the canvas pauses when the hero scrolls away.

---

## Acceptance checklist

- [x] Runs with `npm run dev`, builds with `npm run build`
- [x] Hero headline, subline and both CTAs exactly as specified
- [x] Mesh canvas: DPR ≤ 2, area-scaled node count, pauses off-screen and hidden
- [x] Mechanism DAG: dagre layout, annotations under every node, 9 nodes total
- [x] Tokens from `tokens.css`, mono labels uppercase and tracked
- [x] Mobile: one column, vertical DAG, 48px CTAs, no hover dependence
- [x] `prefers-reduced-motion` honoured in canvas, DAG and UI motion
- [x] No invented claims, no GitHub link, only `@utxostech`
- [x] JS gzip: 92.9 kB initial / 111.1 kB total (budget ~150 kB)
- [x] Keyboard focus, aria labels, AA contrast (Lighthouse a11y 100)

Trade-offs taken: no GSAP (documented above), real assets instead of placeholders,
no second email field in the footer, and a hero spec sheet (stage/build/lab/handle)
instead of a status badge, which the brief rules out.
