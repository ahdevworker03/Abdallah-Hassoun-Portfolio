# Architecture

## Overview

The portfolio is a static, single-page React application built with TypeScript, Vite, and Tailwind CSS. `src/main.tsx` mounts `App` inside React Strict Mode and an error boundary. `src/App.tsx` assembles the navigation, page sections, footer, and scroll-to-top control. Navigation uses in-page anchors; there is no client-side router, backend, database, or global state manager.

## Source layout

- `src/components/layout/` contains the navbar and footer.
- `src/components/sections/` contains the page sections, including Hero, About, Skills, Projects, Education, and Contact.
- `src/components/ui/` contains reusable presentation elements such as buttons, project cards, skill pills, and scroll-to-top.
- `src/data/` contains typed navigation, skills, project, education, and contact data. Some copy remains directly in section components.
- `src/hooks/` contains scroll reveal, scroll position, and active-section behavior.
- `src/index.css` provides Tailwind directives, CSS custom properties, and shared effects.
- `public/` contains static assets, the CV, and `404.html`.

## Runtime behavior

`App` renders the portfolio sections. The navbar uses scroll hooks for its compact state and active anchor; the mobile menu is local component state. Reveal effects use `IntersectionObserver`. Contact form values, validation, and submission state are local to Contact; when configured, the form posts to Formspree using `VITE_FORMSPREE_ENDPOINT`. Without the variable, the UI reports that configuration is missing. There is no server-side form handling in this repository.

The app has one dark theme. Styling uses Tailwind CSS 3 utilities and tokens in `tailwind.config.js`, backed by CSS custom properties in `src/index.css`. Motion includes section reveal and interaction effects, with a reduced-motion media query.

## Tooling and deployment configuration

`package.json` defines `npm run dev`, `npm run build` (`tsc -b && vite build`), `npm run lint`, `npm run format`, and `npm run preview`. TypeScript uses strict settings. Playwright is a dependency, but no automated test suite or Playwright configuration is present.

`vercel.json` specifies `npm run build`, output directory `dist`, and the Vite framework. The README describes deployment from `main`; repository files do not verify live Vercel settings or deployment behavior.
