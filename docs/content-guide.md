# Content Guide

## Content organization

Typed shared content lives in `src/data/`: navigation, skills, projects, education and training, and contact links. Section-specific copy, form messages, and some presentation details remain in their React components. Page metadata lives in `index.html`.

## Editing procedure

1. Inspect the relevant data type and component to confirm which file owns the content.
2. Edit the smallest appropriate source. Keep shared portfolio data in `src/data/`; keep copy specific to one component near that component.
3. Preserve existing field types, link behavior, and ordering unless the task explicitly approves a change.
4. Check rendered text, links, and relevant responsive states. Run the applicable checks in `docs/rules/testing.md`.

## Assets

Static files served directly by Vite belong under `public/`. Existing assets include the brand mark, hero emblem, project illustrations, licensed fonts, Open Graph image, custom 404 page, and `CV File/Abdallah-Hassoun.pdf`. Keep filenames and paths aligned with references in `index.html` and components. Update the CV and image files only with owner-provided approved material; do not expose private records or credentials.

## Accurate professional claims

Use only factual, owner-approved information about experience, projects, skills, education, credentials, clients, and outcomes. Do not inflate responsibility, completion, production use, or proficiency. Keep project links and certificate links tied to verifiable destinations. Ask the owner when a claim or status is uncertain; do not infer it from a roadmap item.
