const logos = [
  'Ridgeline Capital', 'OpenLot', 'Homestead Co.', 'TerraFund', 'Blue Oak Land',
  'Meridian Dirt', 'Section36', 'Prairie Yield',
]

function LogoRow() {
  return (
    <div className="flex shrink-0 items-center">
      {logos.map((name) => (
        <span
          key={name}
          className="mx-10 text-xl font-semibold tracking-tight text-[rgba(23,23,18,0.3)] transition-colors duration-300 hover:text-paper md:mx-14"
        >
          {name}
        </span>
      ))}
    </div>
  )
}

export function LogoMarquee() {
  return (
    <section className="border-y border-line py-10">
      <p className="mb-8 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
        Trusted by land investors, developers, and first-time buyers
      </p>
      <div
        className="relative flex overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
        }}
      >
        <div className="flex animate-marquee">
          <LogoRow />
          <LogoRow />
        </div>
      </div>
    </section>
  )
}
