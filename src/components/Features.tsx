import { useState } from 'react'
import { Reveal, Eyebrow } from './Reveal'

function Card({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-line bg-ink-2/60 p-7 transition-colors duration-500 hover:border-[rgba(23,23,18,0.25)] ${className}`}
    >
      {children}
    </div>
  )
}

function CardText({ title, body }: { title: string; body: string }) {
  return (
    <div className="relative z-10">
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted">{body}</p>
    </div>
  )
}

/* --- mini visualizations --- */

function VizLayers() {
  const layers = [
    ['zoning.county_gis', 'A-1 → unrestricted'],
    ['flood.fema_nfhl', 'Zone X · minimal'],
    ['soils.usda_ssurgo', 'Class II · loam'],
    ['access.road_frontage', '412 ft · paved'],
    ['utilities.power_lines', '0.1 mi to lot line'],
    ['slope.usgs_3dep', '3.8% avg grade'],
    ['comps.closed_sales', '$9.1k/ac · 6 mo'],
    ['wetlands.usfws_nwi', 'none detected'],
    ['ownership.county_deed', 'held 22 yrs'],
    ['tax.assessor_roll', '$412/yr · current'],
    ['easements.title_plant', '1 utility easement'],
    ['burn.wildfire_risk', 'low · class 2'],
  ]
  return (
    <div
      className="relative mt-6 h-44 overflow-hidden rounded-xl border border-line bg-ink font-mono text-[11px]"
      style={{
        maskImage: 'linear-gradient(to bottom, black 55%, transparent)',
      }}
    >
      <div className="animate-ticker px-4 py-3">
        {[...layers, ...layers].map(([name, value], i) => (
          <div key={i} className="flex items-center justify-between border-b border-line py-2">
            <span className="flex items-center gap-2 text-[rgba(23,23,18,0.75)]">
              <span className="size-1 rounded-full bg-lime-deep" />
              {name}
            </span>
            <span className="text-muted">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function VizScore() {
  const r = 42
  const c = 2 * Math.PI * r
  const score = 0.87
  return (
    <div className="relative mt-6 flex h-44 items-center gap-6 rounded-xl border border-line bg-ink p-5">
      <div className="relative shrink-0">
        <svg viewBox="0 0 100 100" className="size-28 -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(23,23,18,0.1)" strokeWidth="7" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#5c7a00"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - score)}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold tracking-tight">87</span>
          <span className="font-mono text-[8px] uppercase tracking-widest text-muted">Acre score</span>
        </div>
      </div>
      <div className="space-y-2 font-mono text-[10.5px] leading-relaxed">
        <div className="text-[rgba(23,23,18,0.8)]">
          <span className="text-lime-deep">+</span> no floodplain overlap
        </div>
        <div className="text-[rgba(23,23,18,0.8)]">
          <span className="text-lime-deep">+</span> paved county road frontage
        </div>
        <div className="text-[rgba(23,23,18,0.8)]">
          <span className="text-lime-deep">+</span> 14% under market comps
        </div>
        <div className="text-muted">
          <span>−</span> septic required · no sewer
        </div>
      </div>
    </div>
  )
}

const WEIGHT_CATEGORIES = [
  { key: 'flood', label: 'Flood risk', sub: 96 },
  { key: 'access', label: 'Road access', sub: 88 },
  { key: 'utilities', label: 'Utilities', sub: 92 },
  { key: 'comps', label: 'Market comps', sub: 84 },
]

function VizWeights() {
  const [weights, setWeights] = useState<Record<string, number>>({
    flood: 30,
    access: 25,
    utilities: 20,
    comps: 25,
  })
  const total = Object.values(weights).reduce((a, b) => a + b, 0)
  const score =
    total === 0
      ? 0
      : Math.round(
          WEIGHT_CATEGORIES.reduce((acc, c) => acc + c.sub * (weights[c.key] / total), 0),
        )

  return (
    <div className="mt-6 rounded-xl border border-line bg-ink p-5">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Try it — drag the weights
        </span>
        <span className="rounded-lg bg-lime px-2.5 py-1 font-mono text-[13px] font-bold text-paper tabular-nums">
          {score}
        </span>
      </div>
      <div className="space-y-4">
        {WEIGHT_CATEGORIES.map((c) => (
          <div key={c.key}>
            <div className="mb-1.5 flex justify-between font-mono text-[10px] uppercase tracking-wider">
              <span className="text-muted">{c.label}</span>
              <span className="text-paper tabular-nums">{weights[c.key]}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={weights[c.key]}
              onChange={(e) =>
                setWeights((w) => ({ ...w, [c.key]: Number(e.target.value) }))
              }
              className="weight-slider w-full"
              style={{ ['--fill' as string]: `${(weights[c.key] / 50) * 100}%` }}
              aria-label={`${c.label} weight`}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function VizExport() {
  return (
    <div className="mt-6 h-44 overflow-hidden rounded-xl border border-line bg-ink p-4 font-mono text-[11.5px] leading-6">
      <div className="text-muted">// GET /v1/areas/:id/parcels</div>
      <div>
        <span className="text-paper">{'{'}</span>
      </div>
      <div className="pl-4">
        <span className="text-[#4a51c8]">"apn"</span>
        <span className="text-paper">: </span>
        <span className="text-[#b45309]">"48-2214"</span>
        <span className="text-paper">,</span>
      </div>
      <div className="pl-4">
        <span className="text-[#4a51c8]">"score"</span>
        <span className="text-paper">: </span>
        <span className="text-lime-deep">91</span>
        <span className="text-paper">,</span>
      </div>
      <div className="pl-4">
        <span className="text-[#4a51c8]">"geometry"</span>
        <span className="text-paper">: </span>
        <span className="text-[#b45309]">"MultiPolygon(…)"</span>
      </div>
      <div>
        <span className="text-paper">{'}'}</span>
      </div>
      <div className="mt-2 flex items-center gap-2 text-muted">
        <span className="size-1.5 animate-pulse rounded-full bg-lime-deep" />
        CSV · GeoJSON · KML · REST
      </div>
    </div>
  )
}

export function Features() {
  return (
    <section id="features" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <Eyebrow index="01" label="The data" />
          <h2 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
            Weeks of due diligence,{' '}
            <span className="font-serif italic text-muted">done in seconds.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reveal delay={0.05} className="lg:col-span-2">
            <Card className="h-full">
              <CardText
                title="Every layer, one pull"
                body="Zoning, FEMA flood zones, USDA soils, slope, wetlands, utilities, easements, tax rolls, and closed comps — pulled and normalized for every parcel in your search area, automatically."
              />
              <VizLayers />
            </Card>
          </Reveal>

          <Reveal delay={0.12}>
            <Card className="h-full">
              <CardText
                title="A score you can read"
                body="Every parcel gets a 0–100 score with plain-English reasoning — what helped, what hurt, and by how much."
              />
              <VizScore />
            </Card>
          </Reveal>

          <Reveal delay={0.05}>
            <Card className="h-full">
              <CardText
                title="Weights you control"
                body="Building a homestead? Crank flood risk. Flipping lots? Crank comps. Scores re-rank instantly — same land, your lens."
              />
              <VizWeights />
            </Card>
          </Reveal>

          <Reveal delay={0.12}>
            <Card className="h-full">
              <CardText
                title="Take it anywhere"
                body="Export ranked parcels with geometry and owner mailing data, or pull scores straight into your own tools over the API."
              />
              <VizExport />
            </Card>
          </Reveal>

          <Reveal delay={0.19}>
            <Card className="flex h-full flex-col justify-between !border-transparent bg-paper text-ink">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-lime">
                  Coverage that's complete
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/70">
                  151M parcels across all 50 states and 3,144 counties, refreshed
                  as county records change — not a stale annual snapshot.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-wider">
                {['County GIS', 'FEMA', 'USDA', 'USGS', 'MLS'].map((b) => (
                  <span key={b} className="rounded-full border border-ink/25 px-3 py-1.5">
                    {b}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
