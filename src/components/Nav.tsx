import { motion, useScroll, useTransform } from 'motion/react'
import { MagneticButton } from './MagneticButton'

const links = [
  { label: 'Product', href: '#product' },
  { label: 'Data', href: '#features' },
  { label: 'Customers', href: '#customers' },
  { label: 'Pricing', href: '#pricing' },
]

export function Brandmark() {
  return (
    <svg viewBox="0 0 20 20" className="size-5">
      <path
        d="M3.5 7 L10 3.5 L16.5 6.5 L14.8 16 L5.5 16.5 Z"
        fill="rgba(216,255,62,0.45)"
        stroke="#5c7a00"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Nav() {
  const { scrollY } = useScroll()
  const bg = useTransform(scrollY, [0, 120], ['rgba(245,244,238,0)', 'rgba(245,244,238,0.8)'])
  const border = useTransform(scrollY, [0, 120], ['rgba(23,23,18,0)', 'rgba(23,23,18,0.08)'])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <motion.nav
        style={{ background: bg, borderColor: border }}
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between border-b px-6 backdrop-blur-xl md:px-10"
      >
        <a href="#" className="flex items-center gap-2.5">
          <Brandmark />
          <span className="text-[17px] font-semibold tracking-tight">Acre</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[13px] font-medium text-muted transition-colors duration-300 hover:text-paper"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <a
            href="#"
            className="hidden text-[13px] font-medium text-muted transition-colors duration-300 hover:text-paper sm:block"
          >
            Sign in
          </a>
          <MagneticButton
            href="#pricing"
            className="inline-flex h-9 items-center rounded-full bg-paper px-5 text-[13px] font-semibold text-ink transition-colors duration-300 hover:bg-lime-deep"
          >
            Get started
          </MagneticButton>
        </div>
      </motion.nav>
    </motion.header>
  )
}
