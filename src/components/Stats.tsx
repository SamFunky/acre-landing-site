import { animate, motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

function CountUp({ to, suffix = '', decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref}>
      {value.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  )
}

const stats = [
  { value: 151, suffix: 'M', decimals: 0, label: 'parcels indexed nationwide' },
  { value: 42, suffix: '', decimals: 0, label: 'data layers per parcel' },
  { value: 3144, suffix: '', decimals: 0, label: 'counties covered' },
  { value: 11, suffix: 's', decimals: 0, label: 'median area scan time' },
]

export function Stats() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`px-8 py-12 md:py-16 ${i !== 0 ? 'border-l border-line' : ''} ${i >= 2 ? 'max-lg:border-t' : ''} ${i === 2 ? 'max-lg:border-l-0' : ''}`}
          >
            <div className="text-4xl font-semibold tracking-tight text-lime-deep md:text-5xl">
              <CountUp to={s.value} suffix={s.suffix} decimals={s.decimals} />
            </div>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
