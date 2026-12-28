
# Portfolio Engineering Instructions

## Project Identity

- Owner: Saurabh Tiwari
- Project: Personal Developer Portfolio
- Focus: AI/ML, LLM applications, RAG and Full-Stack Development
- Deployment target: Vercel

## Technology Stack

- React 18
- TypeScript
- Vite 6
- Tailwind CSS 3
- GSAP and ScrollTrigger
- Framer Motion
- Lenis
- React Router
- React Icons
- Canvas API
- FormSubmit

This is a Vite application, not a Next.js application.

Three.js is intentionally retained for future 3D development.
Do not remove it without explicit approval.

## Design System

Preserve the existing three themes:

1. Royal Plum
2. Obsidian
3. Botanical Sage

Maintain editorial typography, responsive layouts,
theme-aware colors and existing visual identity.

Use centralized CSS variables instead of introducing
unnecessary hard-coded colors.

## Architecture

- src/data/portfolio.ts: centralized portfolio content
- src/components/editorial/: homepage sections
- src/context/ThemeContext.tsx: theme management
- src/context/LenisContext.tsx: scroll management
- src/lib/gsap.ts: animation utilities
- src/pages/Archive.tsx: engineering archive
- src/index.css: global design system
- public/: static assets

## Development Rules

- Preserve existing functionality during modifications.
- Avoid unnecessary architectural rewrites.
- Do not invent achievements or project information.
- Do not introduce placeholder external links.
- Keep TypeScript types accurate.
- Avoid unnecessary dependencies.
- Preserve mobile and desktop responsiveness.
- Respect prefers-reduced-motion.
- Maintain keyboard accessibility.
- Provide accessible names for meaningful SVG graphics.
- Hide decorative icons from assistive technology.
- Never expose private credentials in frontend code.

## Animation Rules

- Preserve the neural network background.
- Preserve the interactive identity flip card.
- Preserve GSAP and Framer Motion interactions.
- Pause unnecessary animations outside the viewport.
- Avoid repeated synchronous layout measurements.
- Use centralized scroll refresh scheduling.
- Keep content visible if animations fail.

## Content Rules

- Homepage contains selected projects.
- Archive contains the broader engineering collection.
- Services are reserved for a future dedicated page.
- Do not add services to the homepage without approval.
- Do not restore photography or sports sections.
- Project screenshots and links must represent real assets.
- Preserve original template attribution.

## Performance

Local production benchmark recorded December 28, 2026:

- Mobile Lighthouse Performance: 89
- Desktop Lighthouse Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100

These are local benchmarks, not guaranteed live scores.

Use production preview for Lighthouse testing.
Do not benchmark the Vite development server.

## Validation Commands

npm ci
npm run build
npm audit
npm audit --omit=dev

## Deployment Rules

- Build output: dist
- Node.js: 22.x
- Hosting: Vercel
- Preserve SPA route handling.
- Verify security headers after deployment.
- Do not enforce an untested Content Security Policy.
- Canonical URLs and sitemap must use the actual domain.
- Verify contact email delivery on the production website.

## Attribution

The initial editorial portfolio foundation was adapted
from Aditya Dixit's Portfolio repository:

https://github.com/Aditya-dxt/Portfolio

Preserve original authorship and applicable license notices.
