import { motion } from 'motion/react'
import { Reveal } from './Reveal'
import { MagneticButton } from './MagneticButton'
import { Brandmark } from './Nav'

const columns = [
  {
    title: 'Product',
    links: ['Area search', 'Parcel scores', 'Weight profiles', 'Data layers', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Blog', 'Press kit', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Docs', 'API reference', 'Data coverage', 'Security', 'Privacy'],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      {/* CTA block */}
      <div className="px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-[1400px] text-center">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
              Ready when you are
            </p>
            <h2 className="mx-auto mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-8xl">
              Stop scrolling listings.
              <br />
              <span className="font-serif italic text-lime-deep">Start scoring land.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-md text-pretty text-base leading-relaxed text-muted">
              Your first three area scans are free. No credit card, no sales
              call, no GIS degree required.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <MagneticButton
                href="#"
                className="group inline-flex h-13 items-center gap-2 rounded-full bg-paper px-8 py-4 text-[15px] font-semibold text-ink transition-colors duration-300 hover:bg-lime-deep"
              >
                Start free
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </MagneticButton>
              <MagneticButton
                href="#"
                className="inline-flex h-13 items-center rounded-full border border-[rgba(23,23,18,0.2)] px-8 py-4 text-[15px] font-medium transition-colors duration-300 hover:border-[rgba(23,23,18,0.5)]"
              >
                Book a demo
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>

      {/* link columns */}
      <div className="border-t border-line px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <Brandmark />
              <span className="text-[17px] font-semibold tracking-tight">Acre</span>
            </a>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-muted">
              Land scouting, scored. Built in Austin by people who own too much
              dirt.
            </p>
            <p className="mt-6 font-mono text-[11px] text-muted">
              © {new Date().getFullYear()} Acre Land Intelligence, Inc.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[13.5px] text-[rgba(23,23,18,0.6)] transition-colors duration-300 hover:text-paper"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* oversized wordmark */}
      <div className="relative select-none overflow-hidden px-6 pb-4">
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1400px]"
        >
          <div
            aria-hidden
            className="text-center text-[clamp(6rem,22vw,22rem)] font-bold leading-[0.8] tracking-[-0.05em]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(23,23,18,0.2), rgba(23,23,18,0.03))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            ACRE
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
