import { motion } from 'motion/react'
import { MagneticButton } from './MagneticButton'

const EASE = [0.22, 1, 0.36, 1] as const

function Headline() {
  const line1 = ['Every', 'parcel,', 'scored.']
  const line2 = ['Buy', 'land', 'with']
  return (
    <h1 className="text-balance text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
      <span className="block overflow-hidden pb-1">
        {line1.map((w, i) => (
          <motion.span
            key={w}
            className="inline-block will-change-transform"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.35 + i * 0.08, ease: EASE }}
          >
            {w}
            {'\u00A0'}
          </motion.span>
        ))}
      </span>
      <span className="block overflow-hidden pb-2">
        {line2.map((w, i) => (
          <motion.span
            key={w}
            className="inline-block will-change-transform"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.6 + i * 0.08, ease: EASE }}
          >
            {w}
            {'\u00A0'}
          </motion.span>
        ))}
        <motion.span
          className="inline-block font-serif italic tracking-[-0.02em] text-lime-deep will-change-transform"
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 1.1, delay: 0.84, ease: EASE }}
        >
          conviction.
        </motion.span>
      </span>
    </h1>
  )
}

/* Stylized parcel map: county roads + lots, one selected search area */
function ParcelMap() {
  const parcels = [
    { d: 'M10 14 L88 10 L92 74 L14 80 Z', score: null },
    { d: 'M96 10 L170 14 L166 70 L98 74 Z', score: '74' },
    { d: 'M178 12 L252 8 L258 78 L172 70 Z', score: null },
    { d: 'M262 10 L348 16 L344 84 L256 80 Z', score: '68' },
    { d: 'M12 88 L90 82 L96 150 L18 158 Z', score: '82' },
    { d: 'M100 82 L168 78 L174 146 L104 152 Z', score: null },
    { d: 'M180 78 L256 86 L250 154 L176 148 Z', score: '91', hot: true },
    { d: 'M262 88 L346 92 L350 158 L256 156 Z', score: null },
    { d: 'M16 166 L94 158 L98 224 L22 230 Z', score: null },
    { d: 'M106 160 L176 154 L182 222 L108 228 Z', score: '77' },
    { d: 'M186 156 L252 162 L248 226 L188 228 Z', score: null },
    { d: 'M260 164 L348 166 L344 228 L254 230 Z', score: '85' },
  ]
  const pins = [
    { x: 132, y: 42, label: '74' },
    { x: 303, y: 47, label: '68' },
    { x: 52, y: 118, label: '82' },
    { x: 140, y: 192, label: '77' },
    { x: 300, y: 196, label: '85' },
  ]
  return (
    <svg viewBox="0 0 360 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      {/* roads */}
      <path d="M0 76 L360 84" stroke="rgba(23,23,18,0.12)" strokeWidth="3" fill="none" />
      <path d="M94 0 L100 240" stroke="rgba(23,23,18,0.12)" strokeWidth="3" fill="none" />
      <path d="M0 156 L360 162" stroke="rgba(23,23,18,0.08)" strokeWidth="2" fill="none" />
      <path d="M174 0 L180 240" stroke="rgba(23,23,18,0.08)" strokeWidth="2" fill="none" />
      <path d="M256 0 L258 240" stroke="rgba(23,23,18,0.06)" strokeWidth="1.5" fill="none" />

      {parcels.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.hot ? 'rgba(216,255,62,0.4)' : 'rgba(255,255,255,0.5)'}
          stroke={p.hot ? '#5c7a00' : 'rgba(23,23,18,0.18)'}
          strokeWidth={p.hot ? 1.8 : 1}
        />
      ))}

      {/* animated search-area selection */}
      <motion.path
        d="M78 60 L340 52 L346 210 L96 222 Z"
        fill="rgba(216,255,62,0.12)"
        stroke="#5c7a00"
        strokeWidth="1.6"
        strokeDasharray="7 6"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, delay: 1.6, ease: 'easeInOut' }}
      />
      {/* selection handles */}
      {[
        [78, 60],
        [340, 52],
        [346, 210],
        [96, 222],
      ].map(([x, y], i) => (
        <motion.rect
          key={i}
          x={x - 3.5}
          y={y - 3.5}
          width="7"
          height="7"
          fill="#ffffff"
          stroke="#5c7a00"
          strokeWidth="1.5"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.0 + i * 0.08, duration: 0.3 }}
        />
      ))}

      {/* score pins */}
      {pins.map((p, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.3 + i * 0.12, duration: 0.5, ease: EASE }}
        >
          <rect
            x={p.x - 15}
            y={p.y - 11}
            width="30"
            height="20"
            rx="10"
            fill="#171712"
            stroke="rgba(23,23,18,0.2)"
          />
          <text
            x={p.x}
            y={p.y + 3.5}
            textAnchor="middle"
            fill="rgba(242,241,236,0.8)"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            {p.label}
          </text>
        </motion.g>
      ))}

      {/* hot parcel pin */}
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 4.0, duration: 0.5, ease: EASE }}
        style={{ transformOrigin: '216px 116px' }}
      >
        <rect x={198} y={104} width="36" height="22" rx="11" fill="#d8ff3e" />
        <text
          x={216}
          y={119}
          textAnchor="middle"
          fill="#0a0a0b"
          fontSize="12"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          91
        </text>
      </motion.g>
    </svg>
  )
}

const breakdown = [
  { label: 'Zoning & use', score: 94 },
  { label: 'Flood risk', score: 96 },
  { label: 'Road access', score: 88 },
  { label: 'Utilities', score: 92 },
  { label: 'Market comps', score: 84 },
]

function ScorePanel() {
  return (
    <div className="flex h-full flex-col bg-ink-2 p-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Top match · Parcel #48-2214
          </div>
          <div className="mt-1 text-[13px] text-muted">12.4 ac · $8,900/ac · Bexar County, TX</div>
        </div>
        <div className="flex items-baseline gap-1 rounded-xl bg-lime px-3 py-1.5">
          <span className="text-2xl font-bold tracking-tight text-paper">91</span>
          <span className="font-mono text-[9px] uppercase text-paper/60">/100</span>
        </div>
      </div>

      <div className="mt-6 flex-1 space-y-4">
        {breakdown.map((b, i) => (
          <div key={b.label}>
            <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em]">
              <span className="text-muted">{b.label}</span>
              <span className="text-paper">{b.score}</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-[rgba(23,23,18,0.1)]">
              <motion.div
                className="h-full rounded-full bg-lime-deep"
                initial={{ width: 0 }}
                animate={{ width: `${b.score}%` }}
                transition={{ duration: 1.2, delay: 2.0 + i * 0.15, ease: EASE }}
              />
            </div>
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 0.8 }}
        className="mt-6 rounded-lg border border-line bg-ink p-3.5 text-[12.5px] leading-relaxed text-muted"
      >
        <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-lime-deep">Why · </span>
        Unrestricted zoning, paved frontage on FM-471, power at the lot line, and zero FEMA
        floodplain. Priced 14% under nearby closed comps.
      </motion.div>
    </div>
  )
}

function SearchMock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.4, delay: 1.0, ease: EASE }}
      style={{ perspective: 1200 }}
      className="relative mx-auto mt-16 w-full max-w-[1080px] md:mt-24"
    >
      <div
        aria-hidden
        className="absolute -inset-x-20 -top-24 h-72 opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 0%, rgba(216,255,62,0.35) 0%, rgba(216,255,62,0) 70%)',
        }}
      />

      <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-2/80 shadow-[0_40px_100px_-20px_rgba(23,23,18,0.25)] backdrop-blur">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[#dedcd0]" />
            <span className="size-2.5 rounded-full bg-[#dedcd0]" />
            <span className="size-2.5 rounded-full bg-[#dedcd0]" />
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            acre.app / search — bexar county, tx
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1">
            <span className="size-1.5 animate-pulse rounded-full bg-lime-deep" />
            <span className="font-mono text-[10px] text-muted">147 PARCELS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-[1.5fr_1fr]">
          <div className="relative h-72 bg-ink md:h-auto">
            <ParcelMap />
            <div className="absolute left-4 top-4 rounded-md border border-line bg-ink-2/90 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted backdrop-blur">
              Draw · Search area
            </div>
          </div>
          <ScorePanel />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 24, y: -8 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 4.2, duration: 0.9, ease: EASE }}
        className="absolute -right-3 -top-8 hidden rotate-2 rounded-xl border border-line bg-ink-3/90 px-4 py-3 shadow-2xl backdrop-blur lg:block"
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Scan complete
        </div>
        <div className="mt-1 text-[13px] font-medium">
          147 parcels scored · <span className="text-lime-deep">6 above your threshold</span>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section id="product" className="relative overflow-hidden px-6 pb-24 pt-40 md:px-10 md:pt-48">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 40% at 70% 8%, rgba(216,255,62,0.22) 0%, transparent 70%), radial-gradient(35% 35% at 15% 30%, rgba(23,23,18,0.03) 0%, transparent 70%)',
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1400px] justify-between px-10 lg:flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-full w-px bg-[rgba(23,23,18,0.05)]" />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-ink-2/60 py-1.5 pl-1.5 pr-4 backdrop-blur"
        >
          <span className="rounded-full bg-lime px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-paper">
            New
          </span>
          <span className="text-[13px] text-muted">
            Acre 2.0 — parcel scores that explain themselves
          </span>
        </motion.div>

        <Headline />

        <div className="mt-10 flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            className="max-w-md text-pretty text-base leading-relaxed text-muted md:text-lg"
          >
            Draw an area on the map and Acre pulls zoning, flood, soils, access,
            utilities, and comps for every parcel inside it — then scores each
            one against the things you actually care about.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
            className="flex items-center gap-4"
          >
            <MagneticButton
              href="#pricing"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-paper px-7 text-[14px] font-semibold text-ink transition-colors duration-300 hover:bg-lime-deep"
            >
              Scan your first area
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </MagneticButton>
            <MagneticButton
              href="#features"
              className="inline-flex h-12 items-center rounded-full border border-[rgba(23,23,18,0.2)] px-7 text-[14px] font-medium text-paper transition-colors duration-300 hover:border-[rgba(23,23,18,0.5)]"
            >
              See a sample score
            </MagneticButton>
          </motion.div>
        </div>

        <SearchMock />
      </div>
    </section>
  )
}
