# KRISH. — AI & Engineering

A personal portfolio for work across AI, machine learning, evaluation and engineering. It presents selected projects, education and experience, technical capabilities, and contact links in a responsive editorial layout.

## Features and technology

- Responsive hero, selected projects, education and journey, technical skills, and contact sections.
- GSAP and ScrollTrigger section reveals, page progress, and desktop cursor interactions.
- Reduced-motion support, keyboard focus styles, and touch-friendly navigation.
- React 19, TypeScript, Vite, Tailwind CSS 4, and GSAP.

## Run locally

Requirements: Node.js compatible with Vite 7 and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Build and preview

```sh
npm run typecheck
npm run build
npm run preview
```

The production site is written to `dist/`. The preview command serves that build locally.

## Deployment

The project includes `vercel.json` with the Vite build command and `dist` output directory. Import the repository into Vercel and use the detected Vite project settings. This site uses in-page hash navigation and has no path-based routes, so it does not need a catch-all rewrite.

The canonical URL, `og:url`, Open Graph image and Twitter image default to the official production URL `https://krishchaudhary.vercel.app/`. To serve the site from a different origin, set `VITE_SITE_URL` in the deployment environment to that origin; the build then updates those URLs accordingly. Do not commit a real `.env` file; `.env.example` is safe to commit.

## Project structure

- `src/App.tsx` — page composition.
- `src/components/layout` — app shell, navigation, and section wrapper.
- `src/components/effects` — custom cursor and coordinated scroll effects.
- `src/sections` — project, education, capabilities, and contact sections with their styles.
- `src/hooks` — browser preference hooks.
- `src/lib` — GSAP plugin registration.
- `src/styles` — design tokens and global responsive styles.
- `public` — public static files, including the favicon.

## Contact

- Email: [connectkrishchaudhary@gmail.com](mailto:connectkrishchaudhary@gmail.com)
- LinkedIn: [krish-chaudharii2](https://www.linkedin.com/in/krish-chaudharii2/)
- GitHub: [Krish-chaudharii](https://github.com/Krish-chaudharii)
