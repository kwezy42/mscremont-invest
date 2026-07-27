# MSCREMONT - PORTFOLIO

A dark-themed, animation-driven portfolio landing page built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    FadeIn.tsx          # scroll/mount reveal wrapper (Framer Motion)
    Magnet.tsx           # mouse-following magnetic hover effect
    AnimatedText.tsx      # character-by-character scroll-reveal text
    ContactButton.tsx     # gradient pill CTA
    LiveProjectButton.tsx # ghost outline pill button
  sections/
    HeroSection.tsx
    MarqueeSection.tsx
    AboutSection.tsx
    ServicesSection.tsx
    ProjectsSection.tsx
  App.tsx
  main.tsx
  index.css
```

## Notes

- All imagery (hero portrait, about-section decorations, marquee GIFs, project screenshots) is loaded from the external URLs supplied in the design brief. Swap these for your own assets by editing the URL constants at the top of each section file.
- The marquee rows and project-card stack are scroll-driven; both listeners are cleaned up on unmount.
- Reduced-motion users get shortened transitions via the `prefers-reduced-motion` rule in `index.css`.
