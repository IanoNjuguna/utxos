/**
 * Brand marks, inlined from 07-vector / 10-navbar / 11-icons in the brand pack.
 * Inlined rather than <img>-referenced so nodes can be scaled inside the DAG SVG
 * and icons can inherit currentColor without a second HTTP request.
 */

// UTxOs alien, viewBox 0 0 324 336 (source: 07-vector/utxos-icon-vector.svg).
const ALIEN =
  'M176,20c31.53,1.51,58.93,10.28,84,30c22.47,17.67,36.44,38,43,66c6.58,28.09-10.21,63.85-23.31,88c-16.73,30.87-84.76,114-121.52,111.71c-32.82-2.05-96.23-82.03-112.46-110.09C34.28,185.85,26.56,166.62,21,145c-6.05-23.54,6.42-50.44,18.28-69.57c14.45-23.31,43.33-41.8,69.67-48.63c5.07-1.32,9.49-4.09,14.63-5.24c9.87-2.2,44.11-5.72,52.42-1.56ZM147,223c-2.48-6.12-1.69-12.19-3.74-18.36c-6.42-19.33-22.61-42.55-39.85-53.58c-15.58-9.96-27.75-12.95-45.91-13.52C19.36,136.34,59.27,185.29,69,197c3.64,4.38,10.75,7.76,15.5,10.94c15.92,10.64,43.79,30.03,62.5,15.06Zm30,0c12.58,10.06,28.88,4.1,41-3c2.53-1.48,6.28-1.76,9-3c7.27-3.33,20.46-13.51,26.47-18.97c11.89-10.8,49.97-61.12,13.29-60.53c-11.78,.18-23.05,1.74-33.97,6.47c-24.33,10.53-42.88,35.61-51.81,60.09c-2.27,6.24-1.43,12.65-3.98,18.94Z'

/** Standalone alien for HTML contexts (nav, footer, favicons in text). */
export function AlienMark({
  className = '',
  size = 28,
  color = 'var(--signal-red)',
}: {
  className?: string
  size?: number
  color?: string
}) {
  return (
    <svg
      viewBox="0 0 324 336"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={ALIEN} fill={color} />
    </svg>
  )
}

/** Alien as a group inside a larger SVG (DAG nodes). Radius drives the scale. */
export function AlienNode({
  cx,
  cy,
  r,
  opacity = 1,
}: {
  cx: number
  cy: number
  r: number
  opacity?: number
}) {
  const s = (r * 1.72) / 324
  return (
    <g transform={`translate(${cx - 162 * s} ${cy - 168 * s}) scale(${s})`} opacity={opacity}>
      <path d={ALIEN} fill="var(--signal-red)" />
    </g>
  )
}

/** Robot agent, viewBox 0 0 324 336, same scale convention as the alien. */
export function RobotNode({
  cx,
  cy,
  r,
  opacity = 1,
}: {
  cx: number
  cy: number
  r: number
  opacity?: number
}) {
  const s = (r * 1.72) / 324
  return (
    <g transform={`translate(${cx - 162 * s} ${cy - 168 * s}) scale(${s})`} opacity={opacity}>
      <path d="M162 18 L162 62" stroke="var(--signal-red)" strokeWidth={14} strokeLinecap="round" />
      <circle cx={162} cy={18} r={17} fill="var(--signal-red)" />
      <rect x={22} y={150} width={30} height={74} rx={14} fill="var(--signal-red)" />
      <rect x={272} y={150} width={30} height={74} rx={14} fill="var(--signal-red)" />
      <path
        d="M62 74 L262 74 L292 128 L292 238 Q292 292 238 292 L86 292 Q32 292 32 238 L32 128 Z"
        fill="var(--signal-red)"
      />
      <path d="M58 132 L266 132 L252 196 Q248 218 224 218 L100 218 Q76 218 72 196 Z" fill="#0a0a0a" />
      <circle cx={112} cy={172} r={17} fill="#F5F2EE" />
      <circle cx={212} cy={172} r={17} fill="#F5F2EE" />
      <g stroke="#0a0a0a" strokeWidth={10} strokeLinecap="round">
        <path d="M118 254 L206 254" />
        <path d="M132 240 L132 268" />
        <path d="M162 240 L162 268" />
        <path d="M192 240 L192 268" />
      </g>
    </g>
  )
}

/* 24×24 stroke icons from 11-icons-illustrations-motion/icons. */

type IconProps = { className?: string }

const iconBase = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: 'false' as const,
}

/** Parallel isolated outputs. */
export function SplitIcon({ className }: IconProps) {
  return (
    <svg {...iconBase} className={className}>
      <circle cx="6" cy="12" r="3.5" />
      <circle cx="18" cy="6" r="2.8" />
      <circle cx="18" cy="18" r="2.8" />
      <path d="M9.2 10.2 15.4 7M9.2 13.8l6.2 3.2" />
    </svg>
  )
}

/** Bounded per-agent caps. */
export function LockIcon({ className }: IconProps) {
  return (
    <svg {...iconBase} className={className}>
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <circle cx="12" cy="15.2" r="1.4" />
    </svg>
  )
}

/** Sub-cent settlement. */
export function BoltIcon({ className }: IconProps) {
  return (
    <svg {...iconBase} className={className}>
      <path d="M13 2 5 13.5h5L9.5 22 19 10h-5.5z" />
    </svg>
  )
}

/** Navbar lockup: real alien + wordmark set in the brand headline face. */
export function Lockup({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <AlienMark size={26} />
      <span className="font-display text-[1.35rem] font-[900] italic leading-none tracking-[-0.03em]">
        UTxOs
      </span>
    </span>
  )
}
