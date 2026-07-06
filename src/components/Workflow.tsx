import { Reveal, Eyebrow } from './Reveal'

const steps = [
  {
    n: '01',
    title: 'Draw your search area',
    body: 'Outline a neighborhood, a county, or a corridor along a highway — or drop a pin and set a radius. Acre finds every parcel inside it.',
    tag: 'polygon · radius · county',
  },
  {
    n: '02',
    title: 'We pull the data',
    body: 'Zoning, flood, soils, slope, access, utilities, easements, taxes, and comps are fetched and categorized for every parcel — no county websites, no PDFs.',
    tag: '40+ layers per parcel',
  },
  {
    n: '03',
    title: 'Tune weights, get a shortlist',
    body: 'Set how much each category matters to you. Every parcel gets a 0–100 score with reasoning, ranked into a shortlist you can defend.',
    tag: 'your priorities, scored',
  },
]

export function Workflow() {
  return (
    <section className="border-t border-line px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <Eyebrow index="02" label="How it works" />
          <h2 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
            From an outline to a shortlist in{' '}
            <span className="font-serif italic text-lime-deep">three moves.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="group flex h-full flex-col bg-ink p-8 transition-colors duration-500 hover:bg-ink-2 md:p-10">
                <span className="text-outline text-[5.5rem] font-bold leading-none tracking-tighter transition-all duration-500 group-hover:[-webkit-text-stroke-color:rgba(92,122,0,0.7)]">
                  {s.n}
                </span>
                <h3 className="mt-10 text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted">{s.body}</p>
                <span className="mt-8 inline-flex w-fit rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors duration-500 group-hover:border-lime-deep/40 group-hover:text-lime-deep">
                  {s.tag}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
