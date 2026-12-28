# Krish — Portfolio foundation

Phase one establishes the design system and application infrastructure. The current screen is a temporary specimen for typography, palette, spacing and UI primitives; it is not the portfolio content.

## Run locally

```sh
npm install
npm run dev
```

Create an optimized production build with `npm run build`.

## Structure

- `src/components/layout` — app shell, navigation and responsive section wrapper.
- `src/components/ui` — small reusable typography and control primitives.
- `src/components/effects` — optional effect mount points, currently inert.
- `src/hooks` — browser preference hooks such as reduced motion.
- `src/lib` — shared animation registration and utilities.
- `src/sections` — future portfolio sections.
- `src/data` — future authored content, kept out of UI components.
- `src/assets` and `public/images` — local and public media.
- `src/styles` — Tailwind entry point, tokens and global responsive styles.

GSAP and ScrollTrigger are registered lazily through `registerAnimationPlugins`; Framer Motion is available for future component transitions. No scroll smoothing or 3D runtime is loaded in this phase.
