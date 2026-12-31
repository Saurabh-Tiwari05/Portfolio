# Portfolio Engineering Instructions

## Project Identity

- Owner: Saurabh Tiwari
- Project: Personal Developer Portfolio
- Focus: AI/ML, LLM Applications, RAG and Full-Stack Development
- Deployment target: Vercel

This portfolio represents the personal identity, engineering skills, projects, achievements and professional journey of Saurabh Tiwari.

All public-facing branding, content, design elements and metadata must consistently represent Saurabh Tiwari.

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
- EmailJS REST API with server-side authentication
- Vercel Functions for contact form processing
- Upstash Redis for contact form rate limiting

This is a Vite application, not a Next.js application.

Three.js is intentionally retained for future 3D development. Do not remove it without explicit approval.

## Design System

Preserve the existing three themes:

1. Royal Plum
2. Obsidian
3. Botanical Sage

Maintain:

- Premium editorial typography.
- Responsive layouts.
- Theme-aware colors.
- Theme-specific profile imagery.
- Consistent visual identity.
- Interactive and immersive user experiences.
- Professional presentation across all screen sizes.

Use centralized CSS variables instead of introducing unnecessary hard-coded colors.

All themes must maintain readable typography, sufficient contrast and consistent component behavior.

Do not introduce unnecessary design changes without explicit approval.

## Architecture

- `src/data/portfolio.ts`: Centralized portfolio content.
- `src/components/editorial/`: Homepage sections.
- `src/context/ThemeContext.tsx`: Theme management.
- `src/context/LenisContext.tsx`: Scroll management.
- `src/lib/gsap.ts`: Animation utilities.
- `src/pages/Archive.tsx`: Engineering archive.
- `src/index.css`: Global design system.
- `public/`: Static assets.

Preserve the existing architecture unless structural changes are necessary for performance, maintainability or functionality.

## Development Rules

- Preserve existing functionality during modifications.
- Avoid unnecessary architectural rewrites.
- Do not invent achievements or project information.
- Do not introduce placeholder external links.
- Keep TypeScript types accurate.
- Avoid unnecessary use of `any`.
- Avoid unnecessary dependencies.
- Preserve mobile and desktop responsiveness.
- Respect `prefers-reduced-motion`.
- Maintain keyboard accessibility.
- Provide accessible names for meaningful SVG graphics.
- Hide decorative icons from assistive technology.
- Never expose private credentials in frontend code.
- Reuse existing components and utilities wherever appropriate.
- Remove unused imports and genuinely obsolete code.
- Avoid introducing breaking changes.
- Maintain clean, readable and maintainable code.
- Do not modify unrelated files unnecessarily.

## Animation Rules

- Preserve the neural network background.
- Preserve the interactive identity flip card.
- Preserve GSAP and Framer Motion interactions.
- Preserve theme-specific portrait switching.
- Preserve existing scroll interactions and micro-interactions.
- Pause unnecessary animations outside the viewport.
- Avoid repeated synchronous layout measurements.
- Use centralized scroll refresh scheduling.
- Keep content visible if animations fail.
- Properly clean up event listeners, animation instances and timers.
- Avoid animation-related memory leaks.
- Prioritize smooth interactions without sacrificing performance.
- Ensure essential functionality remains available when animations are disabled.

## Theme Management

The portfolio supports three independently designed visual themes:

### Royal Plum

- Elegant editorial appearance.
- Aubergine, champagne and copper-inspired palette.
- Warm, premium professional identity.

### Obsidian

- Dark, modern engineering appearance.
- Deep charcoal and refined accent colors.
- High-contrast typography.
- Dark-themed professional avatar.

### Botanical Sage

- Natural, sophisticated visual identity.
- Sage green and neutral tones.
- Theme-matched professional portrait.
- Balanced and restrained accent colors.

Theme switching must:

- Update all relevant sections and components.
- Update theme-specific profile images.
- Persist the selected theme across page reloads.
- Remain consistent between the homepage and archive.
- Avoid unnecessary page reloads.
- Prevent unreadable text and incompatible color combinations.
- Preserve existing component functionality and animation behavior.

## Content Rules

- Homepage contains selected projects.
- Archive contains the broader engineering collection.
- Services are reserved for a future dedicated page.
- Do not add services to the homepage without approval.
- Do not restore photography or sports sections.
- Project screenshots and links must represent real assets.
- All achievements must be factually accurate.
- Clearly distinguish completed projects from projects in development.
- Maintain centralized content in `portfolio.ts`.
- Do not fabricate professional experience, credentials or technical capabilities.
- Do not introduce unrelated personal information.

## Personal Branding

Saurabh Tiwari is the owner and featured developer of this portfolio.

Maintain consistent personal branding across:

- Homepage.
- Navigation.
- Archive.
- Footer.
- Profile imagery.
- Resume.
- Contact information.
- Website title.
- SEO metadata.
- Open Graph metadata.
- Structured data.
- Sitemap.
- README documentation.
- Deployment configuration.

Do not introduce unrelated developer identities into public-facing portfolio content.

Preserve applicable third-party software licenses and required copyright notices in the appropriate repository files.

## Performance

Local production benchmark recorded December 28, 2026:

- Mobile Lighthouse Performance: 89
- Desktop Lighthouse Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100

These are local production benchmarks, not guaranteed live scores.

Use production preview for Lighthouse testing.

Do not benchmark the Vite development server.

Performance priorities:

- Minimize unnecessary JavaScript execution.
- Optimize profile images and static assets.
- Prevent unnecessary component re-renders.
- Avoid cumulative layout shifts.
- Lazy-load noncritical assets where appropriate.
- Maintain smooth scrolling and responsive interactions.
- Prevent unnecessary animation processing.
- Preserve accessibility and SEO while optimizing performance.
- Avoid performance regressions during feature development.

## Validation Commands

Run applicable validation commands before considering significant changes complete:

```bash
npm ci
npm run build
npm audit
npm audit --omit=dev
```

For local production testing:

```bash
npm run build
npm run preview
```

Do not claim successful validation unless the corresponding commands have actually been executed successfully.

Report build errors, security vulnerabilities and unresolved issues accurately.

Do not use destructive dependency updates or forced audit fixes without reviewing their impact.

## Deployment Rules

- Build output: `dist`
- Node.js: `22.x`
- Hosting: Vercel
- Preserve SPA route handling.
- Verify security headers after deployment.
- Do not enforce an untested Content Security Policy.
- Canonical URLs and sitemap must use the actual domain.
- Verify contact email delivery on the production website.
- Ensure all static assets resolve correctly.
- Verify direct navigation to the archive.
- Maintain compatibility with production builds.
- Never expose secrets or private environment variables.
- Do not claim production functionality without verification.

## Engineering Principles

- Correctness before complexity.
- Performance before unnecessary visual effects.
- Accessibility before decorative interactions.
- Maintainability before architectural overengineering.
- Verified information before impressive claims.
- Consistency before unnecessary redesigns.

Every modification must contribute to the reliability, performance, maintainability or professional presentation of Saurabh Tiwari's personal developer portfolio.

## Ownership and Maintenance

Project owner: Saurabh Tiwari

Project: Personal Developer Portfolio

Primary domains:

- Artificial Intelligence
- Machine Learning
- Large Language Models
- Retrieval-Augmented Generation
- Full-Stack Development
- Software Engineering

The portfolio is maintained and developed to represent the owner's engineering journey, technical capabilities and professional identity.
