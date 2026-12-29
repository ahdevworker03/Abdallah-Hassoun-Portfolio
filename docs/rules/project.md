# Project

## Purpose and Scope

This repository contains Abdallah Hassoun's personal portfolio website. It presents professional experience, projects, skills, education, and contact options. Keep work focused on a clear, credible, maintainable portfolio. Do not turn the site into a broader product or assume unapproved professional positioning.

## Technology and Architecture

The current stack is React 19, TypeScript in strict mode, Vite 8, Tailwind CSS 3, ESLint 9, and Prettier. npm and `package-lock.json` are the package manager and dependency lockfile source. Playwright is installed, but the repository has no configured automated test suite.

The site is a static single-page application. `src/App.tsx` assembles layout, sections, and UI; `src/components/` contains focused React components; `src/data/` holds typed content; `src/hooks/` contains local browser behavior. There is no client-side router, backend, database, or external state manager. Preserve this architecture unless the owner approves a material change.

## Authoritative Documentation

- `AGENTS.md` routes agents to repository rules.
- `docs/rules/` defines repository execution rules.
- `docs/01-architecture.md` describes current architecture.
- `docs/03-design-system.md` documents the current design implementation.
- `docs/04-content-guide.md` describes content editing.
- `docs/05-roadmap.md` records proposed future work; it does not authorize implementation by itself.
- `docs/06-changelog.md` records project history.
- `README.md`, `package.json`, lockfile, and configuration provide setup and tool facts.

## Engineering Principles

Favor clarity, accessibility, stability, and simple maintainable changes. Preserve existing behavior and use the current architecture, patterns, and design system. Prefer Tailwind utilities and existing components. Keep content and presentation organized according to the current repository rather than adding layers without a demonstrated need.

## Current Boundaries and Limitations

The portfolio is a static frontend with a Formspree contact form configured through `VITE_FORMSPREE_ENDPOINT`. There is no test suite or CI configuration documented in this repository. `vercel.json` specifies `npm run build`, output directory `dist`, and the Vite framework. The README documents automatic deployment from `main`; repository files do not establish the live Vercel project settings or deployment state.

Treat current architecture and design documentation as descriptions of the implementation. Roadmap items are future proposals unless the task explicitly approves them.
