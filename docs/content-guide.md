# Content Guide

## Content organization

Typed shared content lives in `src/data/`:

- `src/data/navigation.ts`: main navigation anchor links (`Projects`, `About`, `Experience`, `Skills`, `Education`, `Contact`).
- `src/data/projects.ts`: the three portfolio projects (`Markab — مَركب`, `WhatsApp Outreach Dashboard`, and `Content OS`) with project type labels, business-first summaries, expanded descriptions, technology tags, branded cover paths, and optional live links.
- `src/data/skills.ts`: the eight capability groups (`Requirements & problem-solving` through `Languages`) with icon keys and concise descriptions.
- `src/data/education.ts`: verified university education record (`Bachelor of Science in Computer Science`, Jinan University, Tripoli, Lebanon, expected June 2028). The earlier `Additional training` / Udemy courses list was removed as part of the portfolio refinement.
- `src/data/contact.ts`: email (`mailto:`), direct WhatsApp link on the displayed phone number (`+961 71 819 509` → `https://wa.me/96171819509` with no extra visible WhatsApp label), and location (`Tripoli, Lebanon`).

Section-specific copy, form messages, and component presentation remain in their React components (`Hero`, `About`, `Experience`, `Contact`, `Footer`). Page metadata and pre-paint theme initialization live in `index.html`.

## Approved positioning and terminology

- **Hero descriptor**: `Software & Automation`.
- **Hero lead**: `I work with businesses to understand their needs, identify improvement opportunities and build suitable technology solutions.`
- **Projects naming**: Use `Projects` consistently for the section heading and internal link labels (e.g., `View my projects` in Hero, `View projects ↗` in Experience, `Projects` in Navbar).
- **Private repositories**: Identify private source code with plain-text notes (`Source code is private`). Preserve the live Markab link (`https://markab-lb.com`), public social profiles (GitHub, LinkedIn, Instagram), and local CV download.
- **Responsive alignment**: Section content and project cards center on phones (`≤570px`) and left-align on tablets and desktops, while the hero and footer stay centered across all screen sizes; see [design-system.md](design-system.md#responsive-behavior-and-alignment).

## Editing procedure

1. Inspect the relevant data type and component to confirm which file owns the content.
2. Edit the smallest appropriate source. Keep shared portfolio data in `src/data/`; keep copy specific to one component near that component.
3. Preserve existing field types, link behavior, Formspree production behavior, and ordering unless the task explicitly approves a change.
4. Check rendered text, links, light/dark contrast, and responsive states. Run the applicable checks in `docs/rules/testing.md`.

## Assets

Static files served directly by Vite belong under `public/`:

- Brand & hero graphics: `public/mark.svg`, `public/emblem.svg`, `public/og-image.png`.
- Approved project cover assets: `public/images/markab-logo.png`, `public/images/outreach-cover.png`, `public/images/content-os-cover.png`.
- Self-hosted fonts: `public/fonts/space-grotesk.ttf`, `public/fonts/dm-sans.ttf`, `public/fonts/dm-sans-bold.ttf`, and `public/fonts/LICENSE.txt`.
- Downloadable CV and fallback page: `public/CV File/Abdallah-Hassoun.pdf` and `public/404.html`.

Keep filenames and paths aligned with references in `index.html` and components. Update the CV and image files only with owner-provided approved material; do not publish private client screenshots, private records, or credentials. Dedicated per-project pages remain future scope.

## Accurate professional claims

Use only factual, owner-approved information about experience, projects, skills, education, credentials, clients, and outcomes. Do not inflate responsibility, completion, production use, or proficiency. Keep external links tied to verifiable destinations. Ask the owner when a claim or status is uncertain; do not infer it from a roadmap item.
