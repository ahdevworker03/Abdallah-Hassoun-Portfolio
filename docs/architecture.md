# Architecture

## Overview

The portfolio is a static, single-page React application built with TypeScript, Vite, and Tailwind CSS. `src/main.tsx` mounts `App` inside React Strict Mode and an error boundary. `src/App.tsx` activates in-page smooth navigation and scroll-reveal hooks and assembles the sticky navigation bar, page sections, centered footer, and floating circular scroll-progress / return-to-top control. Navigation uses in-page anchors; there is no client-side router, backend, database, or global state manager.

## Source layout

- `src/components/layout/` contains the sticky navbar (with mobile drawer and theme toggle) and centered footer with social icon links.
- `src/components/sections/` contains the page sections, in order of appearance — Hero, Projects, About, Experience, Skills, Education, and Contact.
- `src/components/ui/` contains `ProjectCard` (branded cover artwork plus an animated accessible disclosure) and `ScrollToTop` (circular progress ring and return-to-top control).
- `src/data/` contains typed navigation, skills, project, education, and contact data. Some section copy remains directly in section components.
- `src/hooks/` contains `useScrollSpy` (active navigation anchor), `useTheme` (light/dark state with system-preference sync and `localStorage` persistence), `useSmoothScroll` (synchronous focus/hash anchor navigation with eased scrolling cancellable by pointer or manual scroll/focus keys), and `useScrollReveal` (reduced-motion-aware `IntersectionObserver` reveals using CSS `translate` with post-transition class cleanup).
- `src/index.css` provides Tailwind directives, self-hosted `@font-face` rules, light/dark CSS custom properties, responsive rules (including phone-only centering), and component styling.
- `public/` contains static assets (`mark.svg`, `emblem.svg`, `images/` branded project covers, `fonts/`, `og-image.png`), the local CV (`CV File/Abdallah-Hassoun.pdf`), and `404.html`.

## Runtime behavior

`index.html` runs a small pre-paint script to set `document.documentElement.dataset.theme` from `localStorage` (`ah-portfolio-theme`) or `prefers-color-scheme: dark`. `useTheme` in `Navbar` manages toggling, persists explicit user choices, and follows OS theme changes when no explicit choice is stored.

`Navbar` tracks the active section with `useScrollSpy` and manages mobile menu state below `900px`, marking the collapsed navigation `inert` and restoring focus on `Escape`. `ProjectCard` renders the approved branded cover for each project and toggles an accessible disclosure panel (`aria-expanded`, `aria-controls`, `inert` when closed). `ScrollToTop` updates its SVG progress ring via `requestAnimationFrame` and hides itself when near the top or when overlapping content below `1320px` width.

Contact form values, validation, and submission state are local to `Contact`; when `VITE_FORMSPREE_ENDPOINT` is configured, the form sends a JSON POST to Formspree with loading, success (`role="status"`), and retry-preserving error (`role="alert"`) feedback. Without the variable, submission is disabled and the UI directs visitors to contact directly. There is no server-side form handling in this repository.

The [design system](design-system.md) alternates deep-forest and ivory bands in light mode and layered forest surfaces with curved edges in dark mode. All animations, scroll reveals, and smooth anchor navigation respect `prefers-reduced-motion: reduce`. Private source repositories are identified with plain-text labels; the public social profiles, WhatsApp contact link, live Markab site, and local CV download remain active.

## Tooling and deployment configuration

`package.json` defines `npm run dev`, `npm run build` (`tsc -b && vite build`), `npm run lint`, `npm run format`, and `npm run preview`. TypeScript uses strict settings. Playwright is installed as a devDependency, with no configured automated test suite committed to the repository.

`vercel.json` specifies `npm run build`, output directory `dist`, and the Vite framework. The README describes deployment from `main`; repository files do not verify live Vercel settings or deployment behavior.
