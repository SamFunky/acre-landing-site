import { useEffect } from 'react'
import Lenis from 'lenis'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { LogoMarquee } from './components/LogoMarquee'
import { Features } from './components/Features'
import { Workflow } from './components/Workflow'
import { Stats } from './components/Stats'
import { Testimonials } from './components/Testimonials'
import { Pricing } from './components/Pricing'
import { Footer } from './components/Footer'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, anchors: true })
    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <div>
      <Nav />
      <main>
        <Hero />
        <LogoMarquee />
        <Features />
        <Workflow />
        <Stats />
        <Testimonials />
        <Pricing />
        <Footer />
      </main>
    </div>
  )
}
