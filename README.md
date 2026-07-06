# Acre — SaaS Landing Site

A dark, editorial-style landing page for **Acre**, a fictional land-scouting SaaS: draw an area on a map, Acre pulls zoning, flood, soils, access, utilities, and comps for every parcel inside it, then gives each one a readable 0–100 score with reasoning — weighted to what you care about.

Built to compete with Awwwards-tier sites: oversized typography, serif italic accents, a lime signal color, smooth scrolling, and scroll-choreographed animations throughout.

## Stack

- [Vite](https://vite.dev) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) (CSS-first config via `@theme`)
- [Motion](https://motion.dev) (Framer Motion) for reveal, marquee, and count-up animations
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- Fonts: Inter (sans), Instrument Serif (display italic), JetBrains Mono (labels/data)

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Structure

```
src/
  index.css              # design tokens, keyframes, slider styling
  App.tsx                # Lenis setup + section composition
  components/
    Nav.tsx              # fixed nav, blur-on-scroll, parcel brandmark
    Hero.tsx             # staggered headline, animated parcel-map search mock
    LogoMarquee.tsx      # infinite logo scroll
    Features.tsx         # bento grid: data layers, score ring, live weight sliders
    Workflow.tsx         # 3-step "how it works" with outlined numerals
    Stats.tsx            # count-up metrics band
    Testimonials.tsx     # quote cards
    Pricing.tsx          # 3 tiers with monthly/yearly toggle
    Footer.tsx           # CTA + link columns + oversized wordmark
    Reveal.tsx           # shared scroll-reveal primitives
    MagneticButton.tsx   # cursor-magnetic CTA buttons
```

All visuals (parcel map, score rings, data tickers, weight sliders) are hand-built with SVG and CSS — no images or external assets. The weight-slider card in the features grid is fully interactive and recomputes the score live.
