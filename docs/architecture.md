# Architecture

## Overview

The portfolio is a static, single-page React application built with TypeScript, Vite, and Tailwind CSS. `src/main.tsx` mounts `App` inside React Strict Mode and an error boundary. `src/App.tsx` assembles the navigation, page sections, and footer with a back-to-top link. Navigation uses in-page anchors; there is no client-side router, backend, database, or global state manager.

## Source layout

- `src/components/layout/` contains the navbar and footer.
- `src/components/sections/` contains the page sections, in order of appearance — Hero, Projects, About, Experience, Skills, Education, and Contact.
- `src/components/ui/` contains the project card with a native details disclosure.
- `src/data/` contains typed navigation, skills, project, education, and contact data. Some copy remains directly in section components.
- `src/hooks/` contains the active-section scroll hook.
- `src/index.css` provides Tailwind directives, CSS custom properties, and shared effects.
- `public/` contains static assets, the CV, and `404.html`.

## Runtime behavior

`App` renders the portfolio sections. The sticky navbar tracks the active anchor with `useScrollSpy`. The mobile menu uses local state and makes closed navigation inert. Contact form values, validation, and submission state are local to Contact; when configured, the form posts to Formspree using `VITE_FORMSPREE_ENDPOINT`. Without the variable, the UI reports that configuration is missing. There is no server-side form handling in this repository.

The [design system](design-system.md) uses alternating forest and ivory sections. Tailwind provides utilities and font stacks. CSS custom properties in `src/index.css` define the palette and spacing. Mobile menu transitions and smooth scrolling respect reduced motion. The implementation retains Formspree, the local CV download and full professional content, including additional project details. Private source repositories are identified with plain-text labels. The public GitHub profile and the live Markab site remain linked.

## Tooling and deployment configuration

`package.json` defines `npm run dev`, `npm run build` (`tsc -b && vite build`), `npm run lint`, `npm run format`, and `npm run preview`. TypeScript uses strict settings. Playwright is a dependency, but no automated test suite or Playwright configuration is present.

`vercel.json` specifies `npm run build`, output directory `dist`, and the Vite framework. The README describes deployment from `main`; repository files do not verify live Vercel settings or deployment behavior.
