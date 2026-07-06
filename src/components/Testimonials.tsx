import { Reveal, Eyebrow } from './Reveal'

const quotes = [
  {
    quote:
      'We scored 400 parcels across two counties in an afternoon. That used to be three weeks of county websites, GIS exports, and interns with spreadsheets.',
    name: 'Maya Chen',
    role: 'Director of Acquisitions, Ridgeline Capital',
    initials: 'MC',
  },
  {
    quote:
      'The weight sliders are the killer feature. I care about floodplain and road access; my partner cares about comps. Same search, two lenses, zero arguments.',
    name: 'Jonas Berg',
    role: 'Principal, Blue Oak Land',
    initials: 'JB',
  },
  {
    quote:
      "The reasoning is what sold me. It didn't just say 87 — it told me the lot had paved frontage, power at the line, and sat 14% under comps. I checked. It was right.",
    name: 'Priya Nair',
    role: 'First-time land buyer, 11 acres in TN',
    initials: 'PN',
  },
]

export function Testimonials() {
  return (
    <section id="customers" className="border-t border-line px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <Eyebrow index="03" label="Customers" />
          <h2 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
            Loved by people who{' '}
            <span className="font-serif italic text-muted">walk the land anyway.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-ink-2/60 p-8 transition-colors duration-500 hover:border-[rgba(23,23,18,0.25)]">
                <blockquote className="text-pretty text-[17px] leading-relaxed">
                  <span className="mr-1 font-serif text-3xl italic leading-none text-lime-deep">“</span>
                  {q.quote}
                  <span className="font-serif text-3xl italic leading-none text-lime-deep">”</span>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-full border border-line bg-ink-3 font-mono text-[12px] text-lime-deep">
                    {q.initials}
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold">{q.name}</div>
                    <div className="text-[12.5px] text-muted">{q.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
