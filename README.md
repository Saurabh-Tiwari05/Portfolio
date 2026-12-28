<div align="center">

# Saurabh Tiwari | Developer Portfolio

**CURIOSITY / CODE / CREATION**

### AI/ML Engineering · LLM Applications · Full-Stack Development

_Building what matters._

![Saurabh Tiwari portfolio cover](public/images/og-image.jpg)

[![React](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-Motion-88CE02?style=for-the-badge&logo=gsap&logoColor=black)](https://gsap.com/)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

[GitHub](https://github.com/Saurabh-Tiwari05) · [LinkedIn](https://www.linkedin.com/in/saurabh-tiwari05/) · [LeetCode](https://leetcode.com/u/SaurabhTiwari_01/) · [Resume](public/resume/Saurabh_Tiwari_Resume.pdf)

</div>

---

## Overview

An interactive, responsive developer portfolio that brings together my technical projects, engineering workflow, academic journey, competitive programming achievements and learning credentials in a single web experience.

I am Saurabh Tiwari, a Computer Science undergraduate at Pranveer Singh Institute of Technology (PSIT), Kanpur, pursuing a B.Tech (2024–2028). My interests include applied artificial intelligence, machine learning, large language models, retrieval-augmented generation (RAG) and full-stack software engineering.

The portfolio combines editorial design with motion-driven interfaces, a theme-aware visual system and a structured engineering archive. It is designed to communicate both what I build and how I approach technical problems.

## Contents

- [Portfolio features](#portfolio-features)
- [Selected projects](#selected-projects)
- [Design system](#design-system)
- [Technology stack](#technology-stack)
- [Application architecture](#application-architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Content and asset management](#content-and-asset-management)
- [Performance and accessibility](#performance-and-accessibility)
- [Contact integration](#contact-integration)
- [SEO and security](#seo-and-security)
- [Deployment](#deployment)
- [Development roadmap](#development-roadmap)
- [Contact](#contact)

## Portfolio features

| Module              | Functionality                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| Hero                | Editorial introduction, animated role decoding, interactive neural background and identity flip card         |
| Projects            | Featured project carousel with detailed project information and navigation                                   |
| Workflow and skills | Interactive engineering process, categorized skill filtering and related technologies                        |
| Education           | Academic history and educational milestones                                                                  |
| Experience          | Professional and technical experience presentation                                                           |
| Achievements        | Hackathons, competitions and competitive programming records                                                 |
| Certifications      | Learning credentials, verification links, credential ID copying and document previews                        |
| Engineering archive | Searchable, filterable collection of projects, achievements and credentials                                  |
| Contact             | Validated asynchronous contact form, email copying and social profile links                                  |
| Global interface    | Three persistent themes, responsive navigation, scroll progress, custom cursor and motion-aware interactions |

### Engineering archive

The dedicated `/archive` route expands the homepage into a searchable collection. Visitors can filter entries by category and explore projects, competitions, coding achievements and certifications. The archive is loaded on demand to avoid including its entire interface in the initial homepage bundle.

### Application routes

| Route            | Purpose                                           |
| ---------------- | ------------------------------------------------- |
| `/`              | Main portfolio and editorial sections             |
| `/archive`       | Engineering archive                               |
| `/#contact`      | Direct navigation to the homepage contact section |
| Unmatched routes | Themed not-found interface                        |

A dedicated services page is reserved for future development and is not part of the current release.

## Selected projects

| Project               | Focus                                                             |
| --------------------- | ----------------------------------------------------------------- |
| **ZeroPhish**         | Machine learning and cybersecurity, focused on phishing detection |
| **RepoMind**          | RAG-based codebase intelligence platform — in development         |
| **Hire-Ready AI**     | Generative AI and interview preparation                           |
| **Jeevan Setu**       | Hospital management and appointment/data handling                 |
| **Beauty E-Commerce** | Full-stack shopping experience for beauty products                |
| **Plant E-Commerce**  | Full-stack shopping experience for plants                         |

The homepage presents selected work, while the archive contains the broader collection. Project screenshots, source repositories and live demonstrations are published as individual projects become ready for public release. This repository contains the portfolio website, not the complete source code of every listed project.

## Design system

The visual identity combines large serif headlines, restrained accent colors, monospaced technical labels, subtle textures and engineering-inspired graphics.

| Theme          | Visual direction                                                 |
| -------------- | ---------------------------------------------------------------- |
| Royal Plum     | Warm ivory surfaces, deep plum panels and champagne-gold accents |
| Obsidian       | Dark engineering interface with lavender accents                 |
| Botanical Sage | Natural, muted green editorial palette                           |

Royal Plum is the default theme. Theme preferences persist in local storage, and an early initialization script applies the saved theme before the React application renders.

### Typography

| Typeface          | Role                          |
| ----------------- | ----------------------------- |
| Playfair Display  | Editorial headlines           |
| Plus Jakarta Sans | Interface and body typography |
| Space Mono        | Technical labels and metadata |
| Sacramento        | Decorative script accents     |

Theme styling is centralized through CSS custom properties and the theme context. Motion and interactions are designed to complement the content rather than replace it.

## Technology stack

| Layer                       | Technology                                     |
| --------------------------- | ---------------------------------------------- |
| UI                          | React 18                                       |
| Language                    | TypeScript 5                                   |
| Build tooling               | Vite 6, Rollup                                 |
| Styling                     | Tailwind CSS 3, CSS custom properties, PostCSS |
| Animation                   | GSAP, ScrollTrigger, Framer Motion             |
| Smooth scrolling            | Lenis                                          |
| Routing                     | React Router                                   |
| Graphics                    | Canvas API, CSS 3D transforms                  |
| Icons                       | React Icons                                    |
| State management            | React hooks and Context API                    |
| Contact service             | FormSubmit AJAX API                            |
| Image formats               | WebP, JPEG, SVG                                |
| Document assets             | PDF                                            |
| Runtime and package manager | Node.js 22.x, npm                              |
| Deployment target           | Vercel                                         |

Three.js and its TypeScript declarations are intentionally retained for future interactive 3D experiences. The current neural background uses Canvas, and the identity card uses CSS 3D transforms.

## Application architecture

```mermaid
flowchart TD
    A[React entry point] --> B[Theme context]
    B --> C[Application shell]
    C --> D[Lenis and shared UI]
    C --> E[React Router]
    E --> F[Homepage]
    E --> G[Lazy-loaded archive]
    E --> H[Not-found page]
    P[Portfolio data] --> F
    P --> G
    F --> I[Editorial components]
    I --> J[Hero and projects]
    I --> K[Skills and experience]
    I --> L[Education and achievements]
    I --> M[Certifications and contact]
    M --> N[Contact validation]
    N --> O[FormSubmit AJAX API]
    O --> Q[Recipient inbox]
    S[CSS design tokens and animation utilities] --> I
    S --> G
```

This is a conceptual component and data-flow overview, rather than an exact rendering of provider nesting.

### Engineering approach

- **Content-driven components:** personal information and project records are primarily maintained in `src/data/portfolio.ts`.
- **Shared visual state:** the theme context manages persistent theme preferences across the application.
- **Reusable animation infrastructure:** shared GSAP utilities coordinate scroll refreshes and common reveal behavior.
- **Route-level code splitting:** the archive is loaded when needed; GSAP and motion libraries are separated into build chunks.
- **Progressive interaction:** desktop pointer effects and mobile behavior are adapted to input capabilities and motion preferences.
- **Static hosting:** the frontend is built into deployable static assets; contact delivery is delegated to an external service.

## Project structure

```text
portfolio/
├── public/
│   ├── certificates/          # Certification PDF documents
│   ├── images/
│   │   ├── saurabh/           # Optimized theme portraits
│   │   └── og-image.jpg       # Social sharing cover
│   ├── resume/
│   │   └── Saurabh_Tiwari_Resume.pdf
│   ├── favicon.svg
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   └── editorial/        # Portfolio sections and interactions
│   ├── context/
│   │   ├── LenisContext.tsx
│   │   └── ThemeContext.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── lib/
│   │   └── gsap.ts
│   ├── pages/
│   │   └── Archive.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── AGENTS.md                 # Project-specific coding instructions
├── CLAUDE.md                 # References shared coding instructions
├── optimize_images.py        # Local image optimization utility
├── index.html                # HTML shell and metadata
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── vercel.json
├── .gitignore
└── README.md
```

The tree highlights principal files and is not an exhaustive listing.

## Getting started

### Prerequisites

- Node.js 22.x
- npm
- Git

Use a local checkout of this repository and run the commands from its root directory.

### Install dependencies

```bash
npm ci
```

### Start development

```bash
npm run dev
```

Open the local URL printed by Vite. The project is configured for a local development server on port 5173.

### Build and preview

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173` to inspect the production build.

### Available scripts

| Command                | Purpose                                                               |
| ---------------------- | --------------------------------------------------------------------- |
| `npm run dev`          | Start the Vite development server                                     |
| `npm run build`        | Run TypeScript build checks and generate production assets in `dist/` |
| `npm run preview`      | Serve the built application locally                                   |
| `npm audit`            | Inspect installed dependency advisories                               |
| `npm audit --omit=dev` | Inspect production dependency advisories                              |

A dedicated ESLint configuration is not currently installed. TypeScript build checks remain enabled; they do not replace linting or automated tests.

## Content and asset management

Most portfolio content is maintained in `src/data/portfolio.ts`. The main theme tokens are in `src/index.css`, with theme state in `src/context/ThemeContext.tsx`. Presentation-specific project details may also be maintained within individual components.

### Adding or updating a project

1. Update the appropriate project record in `src/data/portfolio.ts`.
2. Add genuine screenshots under `public/images/` if available.
3. Include accurate descriptions, technologies and verified repository or demo URLs.
4. Confirm the presentation on both the homepage and archive where applicable.
5. Run the production build and test navigation, links and responsive layouts.

### Asset guidelines

- Use optimized WebP for photographic portraits and suitable project screenshots.
- Preserve the 1200 × 630 JPEG social sharing cover at `public/images/og-image.jpg`.
- Keep original high-resolution images and development backups outside the publication repository.
- Review PDF documents before publishing; every file in `public/` is intended to be publicly accessible when deployed.
- Do not add private credentials, personal documents or unused large assets to the public directory.

## Performance and accessibility

### Local production benchmark

Lighthouse results recorded on December 28, 2026:

| Category       | Mobile |                   Desktop |
| -------------- | -----: | ------------------------: |
| Performance    |     89 |                       100 |
| Accessibility  |    100 | Not separately documented |
| Best Practices |    100 | Not separately documented |
| SEO            |    100 | Not separately documented |

The mobile performance score of 89 was reproduced across three consecutive production-preview runs. The initial mobile score was 78, representing an improvement of 11 Lighthouse points.

### Asset optimization

| Asset                                   |             Final size |
| --------------------------------------- | ---------------------: |
| Four WebP theme portraits combined      |             255.37 KiB |
| Open Graph JPEG                         |             111.12 KiB |
| Original Open Graph PNG (archived)      |           1,591.86 KiB |
| Entire public directory, including PDFs | Approximately 1.85 MiB |

The social sharing image was reduced by approximately 93% in size. The public directory size is not the initial network payload: documents and other assets need not all be requested on the first page load.

### Performance techniques

- Optimized portrait assets and theme-aware image loading.
- Route-level lazy loading and separated animation chunks.
- Visibility-aware animation scheduling and reduced redundant animation initialization.
- Coordinated scroll measurement refreshes.
- Asynchronous font stylesheet loading and preconnection to font origins.
- Mobile-aware interactions and reduced-motion support.

### Accessibility considerations

- Keyboard navigation and visible focus styles.
- Accessible names for meaningful controls and decorative SVG handling.
- Labeled contact fields and accessible submission feedback.
- Motion preferences and responsive touch targets.
- Certificate document preview controls.

Lighthouse scores are local synthetic measurements, not a guarantee of live performance or comprehensive WCAG conformance. Manual keyboard, assistive technology and device testing remain important.

### Dependency checks

The final local audit on December 28, 2026 reported zero vulnerabilities from both `npm audit` and `npm audit --omit=dev`. Advisory databases and dependencies change over time; rerun audits before releases.

## Contact integration

The contact section submits messages to the FormSubmit AJAX endpoint over HTTPS.

```mermaid
flowchart LR
    A[Visitor] --> B[Contact form]
    B --> C{Validation passes?}
    C -->|No| D[Accessible validation feedback]
    C -->|Yes| E[HTTPS request]
    E --> F[FormSubmit]
    F --> G[Recipient email]
    F --> H[Submission feedback]
```

The form includes required-field and email-format checks, message length limits, basic honeypot spam filtering, duplicate submission prevention, timeout handling and accessible loading/success/error feedback. Direct email and clipboard copying are also available.

Recipient activation has been completed locally. Delivery from the production origin must be verified after deployment. An accepted API response does not independently guarantee inbox delivery.

No private API credentials are needed for the current frontend integration. The recipient address is public-facing. Do not submit passwords, financial information or other sensitive data through the contact form.

## SEO and security

### Search and sharing metadata

Implemented foundations include descriptive page titles, meta descriptions, Open Graph and X/Twitter metadata, Person JSON-LD structured data, favicon, web manifest and `robots.txt`.

The branded social sharing image is ready locally. Once the production domain is established, the canonical URL, absolute Open Graph image URL, X/Twitter image metadata, structured data URL and XML sitemap must be finalized. Search Console submission and indexing verification follow deployment.

The manifest provides website metadata and branding; offline PWA functionality is not implemented.

### Hosting security configuration

`vercel.json` configures SPA routing and response headers including:

- `X-Content-Type-Options` and `X-Frame-Options`.
- `Referrer-Policy` and `Permissions-Policy`.
- `Strict-Transport-Security` and `Cross-Origin-Opener-Policy`.
- `Content-Security-Policy-Report-Only` for compatibility testing.
- Long-lived caching for fingerprinted assets under `/assets/`.

The CSP is report-only, not enforced. Its compatibility with the early theme script, asynchronous font loading, external contact service and document previews must be evaluated on the hosted website before enforcement. Vite's local preview does not verify Vercel response headers.

## Deployment

The application is configured for Vercel.

| Setting               | Value                                          |
| --------------------- | ---------------------------------------------- |
| Framework             | Vite                                           |
| Node.js               | 22.x                                           |
| Build command         | `npm run build`                                |
| Output directory      | `dist`                                         |
| Routing               | SPA fallback to `index.html`                   |
| Environment variables | None required for current frontend integration |

### Release procedure

1. Review the source tree, dependency lockfile, public assets and applicable licensing notices.
2. Run a clean dependency installation, production build and dependency audits.
3. Import the repository into Vercel and verify the build settings.
4. Establish the production domain and complete canonical URLs, sitemap and sharing metadata.
5. Verify direct navigation to `/archive`, document links, themes and contact delivery.
6. Inspect live response headers and browser console output.
7. Repeat mobile and desktop Lighthouse checks on the hosted website.`
8. Validate structured data and social previews, then submit the sitemap through Google Search Console.

Production URL: pending initial deployment.

## Development roadmap

- [x] Editorial homepage and personal content integration
- [x] Persistent three-theme design system
- [x] Interactive projects, workflow and skills presentation
- [x] Searchable engineering archive and certificate previews
- [x] Responsive layout and local Lighthouse optimization
- [x] Optimized portrait and social sharing assets
- [x] Local FormSubmit activation
- [ ] Initial production deployment and live contact verification
- [ ] Domain-specific sitemap, canonical and social metadata
- [ ] Live security header checks and CSP enforcement evaluation
- [ ] Project screenshots and verified demo/source links
- [ ] Dedicated services page
- [ ] Future interactive 3D experiences
- [ ] Dedicated linting and automated regression tests

## Repository usage

This repository is maintained as a personal portfolio. Public availability of the code does not by itself grant permission to reuse all source code, photographs, resume documents, certificates or other personal assets. Respect applicable upstream and third-party license terms and preserve any required notices.

## Contact

**Saurabh Tiwari**  
Computer Science Undergraduate — PSIT, Kanpur, India  
AI/ML Engineering & Full-Stack Development

| Platform   | Link                                                                        |
| ---------- | --------------------------------------------------------------------------- |
| Email      | [saurabh.tiwari.techdev@gmail.com](mailto:saurabh.tiwari.techdev@gmail.com) |
| GitHub     | [Saurabh-Tiwari05](https://github.com/Saurabh-Tiwari05)                     |
| LinkedIn   | [saurabh-tiwari05](https://www.linkedin.com/in/saurabh-tiwari05/)           |
| LeetCode   | [SaurabhTiwari_01](https://leetcode.com/u/SaurabhTiwari_01/)                |
| HackerRank | [saurabhtiwari_01](https://www.hackerrank.com/profile/saurabhtiwari_01)     |
| Resume     | [View PDF](public/resume/Saurabh_Tiwari_Resume.pdf)                         |

---

<div align="center">

**CURIOSITY / CODE / CREATION**

_Building what matters._

Maintained by Saurabh Tiwari.

</div>
