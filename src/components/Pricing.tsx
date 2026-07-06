import { useState } from 'react'
import { Reveal, Eyebrow } from './Reveal'
import { MagneticButton } from './MagneticButton'

const tiers = [
  {
    name: 'Scout',
    monthly: 0,
    blurb: 'For your first search, on us.',
    features: [
      '3 area scans / month',
      'Core data layers',
      'Default scoring weights',
      'CSV export',
    ],
    cta: 'Start free',
    featured: false,
  },
  {
    name: 'Pro',
    monthly: 79,
    blurb: 'For serious buyers and solo investors.',
    features: [
      'Unlimited area scans',
      'All 42 data layers',
      'Custom weight profiles',
      'Score reasoning on every parcel',
      'Saved searches + new-match alerts',
      'GeoJSON / KML export',
    ],
    cta: 'Start 14-day trial',
    featured: true,
  },
  {
    name: 'Teams',
    monthly: null,
    blurb: 'For funds and development shops.',
    features: [
      'Everything in Pro',
      'Shared weight profiles & pipelines',
      'Owner mailing data + skip trace',
      'Full REST API access',
      'SSO / SAML',
    ],
    cta: 'Talk to us',
    featured: false,
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="border-t border-line px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <Eyebrow index="04" label="Pricing" />
          <div className="mt-6 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
              Cheaper than{' '}
              <span className="font-serif italic text-muted">one bad acre.</span>
            </h2>
            <div className="flex items-center gap-3 self-start rounded-full border border-line p-1 font-mono text-[11px] uppercase tracking-wider md:self-auto">
              <button
                onClick={() => setYearly(false)}
                className={`rounded-full px-4 py-2 transition-colors duration-300 ${!yearly ? 'bg-paper text-ink' : 'text-muted'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setYearly(true)}
                className={`rounded-full px-4 py-2 transition-colors duration-300 ${yearly ? 'bg-paper text-ink' : 'text-muted'}`}
              >
                Yearly <span className={yearly ? 'text-lime' : 'text-lime-deep'}>−20%</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {tiers.map((t, i) => {
            const price =
              t.monthly === null ? null : yearly ? Math.round(t.monthly * 0.8) : t.monthly
            return (
              <Reveal key={t.name} delay={i * 0.1}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-8 transition-colors duration-500 ${
                    t.featured
                      ? 'border-lime-deep/50 bg-ink-2 shadow-[0_24px_60px_-24px_rgba(23,23,18,0.25)]'
                      : 'border-line bg-ink-2/50 hover:border-[rgba(23,23,18,0.25)]'
                  }`}
                >
                  {t.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-lime px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-paper">
                      Most popular
                    </span>
                  )}
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-lg font-semibold tracking-tight">{t.name}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {t.monthly === null ? 'custom' : yearly ? 'billed yearly' : 'billed monthly'}
                    </span>
                  </div>
                  <div className="mt-6 flex items-baseline gap-2">
                    {price === null ? (
                      <span className="text-5xl font-semibold tracking-tight">Custom</span>
                    ) : (
                      <>
                        <span className="text-5xl font-semibold tracking-tight">${price}</span>
                        <span className="text-[13px] text-muted">/ mo</span>
                      </>
                    )}
                  </div>
                  <p className="mt-3 text-[14px] text-muted">{t.blurb}</p>

                  <ul className="mt-8 flex-1 space-y-3 border-t border-line pt-8">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-[14px]">
                        <svg viewBox="0 0 12 12" className="size-3 shrink-0" fill="none">
                          <path
                            d="M2 6.2 4.8 9 10 3.4"
                            stroke="#5c7a00"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <MagneticButton
                    href="#"
                    className={`mt-10 inline-flex h-12 items-center justify-center rounded-full text-[14px] font-semibold transition-colors duration-300 ${
                      t.featured
                        ? 'bg-paper text-ink hover:bg-lime-deep'
                        : 'border border-[rgba(23,23,18,0.2)] text-paper hover:border-[rgba(23,23,18,0.5)]'
                    }`}
                  >
                    {t.cta}
                  </MagneticButton>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
