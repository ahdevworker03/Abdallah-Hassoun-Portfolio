# Abdallah Hassoun — Portfolio

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Vercel-000?logo=vercel&logoColor=white)](https://vercel.com)

Personal portfolio for Abdallah Hassoun — Software & Automation. Exploring business needs, identifying improvement opportunities, and building practical software, automation systems, and digital products.

The site highlights featured projects, background and work approach, experience, capabilities, education, downloadable CV, and ways to get in touch.

**Live site**: [https://www.abdallahhassoun.com](https://www.abdallahhassoun.com)

## Features

- Responsive layout — centered hero across all viewports, phone-only section centering (`≤570px`), and left-aligned tablet/desktop content and project cards
- Accessible light and dark modes with system theme preference support and `localStorage` persistence
- Branded project cards with smoothly animated, accessible expandable details
- Active navigation highlighting based on scroll position, smooth in-page anchor navigation, and restrained scroll-reveal animations
- Circular scroll-progress indicator and return-to-top button with content-overlap avoidance
- Interactive contact form with inline validation (powered by Formspree) and direct WhatsApp contact link
- Downloadable CV
- Keyboard accessible with skip-to-content link, `inert` collapsed menus/panels, and visible focus indicators
- Respects `prefers-reduced-motion`

## Tech Stack

| Layer       | Technology                             |
| ----------- | -------------------------------------- |
| Framework   | React 19                               |
| Language    | TypeScript (strict)                    |
| Bundler     | Vite 8                                 |
| Styling     | Tailwind CSS 3 + CSS custom properties |
| Icons       | Inline SVG                             |
| Fonts       | Space Grotesk and DM Sans (local)      |
| Deployment  | Vercel                                 |
| Lint/Format | ESLint 9 + Prettier                    |

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar (with mobile menu & theme toggle), Footer
│   ├── sections/     # Hero, Projects, About, Experience, Skills, Education, Contact
│   └── ui/           # ProjectCard, ScrollToTop
├── data/             # Static content (navigation, skills, education, projects, contact)
├── hooks/            # useScrollSpy, useTheme, useSmoothScroll, useScrollReveal
├── App.tsx           # Root component
├── main.tsx          # Entry point
└── index.css         # Tailwind directives, light/dark custom properties, responsive rules
```

Content is separated from UI in `src/data/`. Editing a project, skill, or nav link only requires changing the corresponding data file — no component edits needed. Static assets (local fonts, brand SVGs, branded project covers in `public/images/`, social-sharing image `public/og-image.png`, and local CV) live in `public/`.

## Documentation

- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Content guide](docs/content-guide.md)
- [Roadmap](docs/roadmap.md) (proposed work; not authorization to implement)
- [Repository agent rules](AGENTS.md)

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Clone & Install

```
git clone <repo-url>
cd <repo-directory>
npm install
```

### Development

```
npm run dev
```

Opens a local dev server at `http://localhost:5173` with hot module replacement.

### Build

```
npm run build
```

Produces an optimized production build in `dist/`.

### Preview

```
npm run preview
```

Serves the production build locally.

### Lint & Format

```
npm run lint
npm run format
```

### Environment Variables

| Variable                  | Required | Description                 |
| ------------------------- | -------- | --------------------------- |
| `VITE_FORMSPREE_ENDPOINT` | Yes      | Formspree form endpoint URL |

Copy `.env.example` to `.env` and set the value. The contact form will not work without this variable.

### Deployment

The repository includes Vercel configuration in `vercel.json` (`npm run build`, output directory `dist`, framework `vite`). Live deployment settings and behavior are not verified by this repository.

Manual deploy:

```
npm run build
npx vercel --prod
```

## Accessibility

- Skip-to-content link visible on tab focus, moving focus directly into `#main-content`
- Custom focus-visible indicators on all interactive elements in both light and dark themes
- ARIA attributes on nav (`aria-current`), menu and project disclosures (`aria-expanded`, `aria-controls`), and `inert` on collapsed panels
- Semantic HTML — landmarks, headings, labeled form controls
- `prefers-reduced-motion` fully supported — animations, scroll reveals, and smooth scrolling respect reduced motion
- Verified color contrast across both light and dark themes

## Performance

- Static single-page build — no client-side routing overhead
- Locally served fonts, brand SVGs, and branded project cover artwork
- Pre-paint theme initialization to prevent theme flash on load
- Lightweight client-side architecture with minimal runtime overhead

## Author

**Abdallah Hassoun**

- GitHub: [https://github.com/ahdevworker03](https://github.com/ahdevworker03)
- LinkedIn: [https://www.linkedin.com/in/ahdevworker03/](https://www.linkedin.com/in/ahdevworker03/)
- Instagram: [https://www.instagram.com/abdallahhassoun.dev/](https://www.instagram.com/abdallahhassoun.dev/)
