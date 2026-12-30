# Portfolio Design System

This specification documents the verified React/TypeScript/Tailwind portfolio implementation, derived from the owner-approved `Abdallah-Hassoun-Portfolio(1).html` reference and the latest responsive alignment decision recorded in Notion (30 December 2026).

## Visual identity

The brand mark identifies the design as **Quiet Ambition (Q1 / C5)**. Deep forest and warm ivory alternate across light-mode surfaces, with dark-mode forest tones and selective indigo accents. Display headings use regular-weight `Space Grotesk`; body copy uses `DM Sans`. Curved transitions separate alternating bands, and tapered hairlines with centered rotated diamonds divide adjacent same-surface sections.

## Color and surfaces

### Light mode (default)

| Token / Surface | Value | Role |
| --- | --- | --- |
| `--forest` | `#19382c` | Root background, text on light surfaces, mark foreground |
| `--ivory` | `#e9e2d1` | Text on dark surfaces, light sections, primary buttons, mark background |
| `--paper` | `#f5f1e8` | Project card surface and form field text |
| `--indigo` | `#302a60` | Project links and focus outlines on light sections |
| `--muted` | `#425e50` | Light section paragraphs, metadata, project types, private notes, capability copy |
| `--pale` | `#d4d9c9` | Dark section paragraphs, metadata, address text, footer role/copyright |
| `--line` | `#e9e2d13d` | Dividers on dark surfaces (`.light` overrides to `#19382c38`) |

Body background is `#133226`, sticky header is `#15372b`, footer is `#102d23`, hero lead text is `#e1e5d8`, and dark-surface focus outlines use `#d6cfff`.

### Dark mode (`:root[data-theme="dark"]`)

- Page / body background: `#0d211a`
- Sticky header and mobile nav shell: `#112b21`
- Footer: `#0a1d16`
- Formerly ivory `.light` sections and curves: `#1b3c30`, with `2px` curve rim (`#99bc9f77`) via `box-shadow` on `::before` and `::after`
- Card surfaces (`.project`, `.capability`): `#102b22` with `#adc9b046` border
- `.light` foreground text (`--forest`): `#eee8d9`; muted (`--muted`): `#bacdc0`; accent (`--indigo`): `#d1c7ff`
- Tags: `#254737` background, `#e3e9dc` text, `#8da99566` border; capability icons: `#305442` background, `#e9e2d1` foreground

### Theme selection and persistence

- `index.html` runs an inline pre-paint script to initialize `document.documentElement.dataset.theme` from `localStorage` (`ah-portfolio-theme`) or `prefers-color-scheme: dark`, avoiding theme flicker.
- `src/hooks/useTheme.ts` syncs the toggle state, tracks system preference changes until the user stores an explicit choice, and persists explicit clicks in `localStorage`.
- The compact circular `.theme-toggle` sits in the header bar (after `Menu` on mobile, right-aligned on desktop) with a `44 × 44px` hit target, a ~`34px` visible border circle (`::before` at `inset: 5px`), `17 × 17px` moon/sun icons, and dynamic `aria-label` / `title` (`Switch to dark mode` / `Switch to light mode`).

### Background layers

- Hero desktop: `radial-gradient(ellipse 55% 480px at 50% 140px, #38634e 0%, #224936 50%, transparent 100%)` over `linear-gradient(115deg, #112d23, #19382c 58%, #102b22)` (dark mode uses `#2a5140` / `#173729` over `#0b2118` / `#142f24`).
- Hero at `≤770px`: `radial-gradient(ellipse 90% 390px at 50% 118px, #345f4a, transparent)` over `#133226` (dark mode `#2a5140` over `#0b2118`).
- About and Experience wrapper (`.story`): `radial-gradient(ellipse 30% 52% at 65% 45%, #224938, transparent 100%)` (dark mode `#1b382b`).

## Typography

Self-hosted TTF faces in `public/fonts/` (`Space Grotesk` 400, `DM Sans` 400 and 700, `font-display: swap`):

- Heading stack: `"Space Grotesk", "DM Sans", sans-serif` (weight `400`, balanced wrap).
- Body stack: `"DM Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- Hero name: `clamp(3rem, 8.2vw, 6.65rem)`, line-height `1.02`, tracking `-0.035em`.
- Section heading (`h2`): `clamp(2rem, 3.7vw, 3rem)`, line-height `1.12`, tracking `-0.025em`.
- Card/subsection heading (`h3`): `clamp(1.35rem, 2.1vw, 1.66rem)`, line-height `1.2`, tracking `-0.02em`.
- Hero lead: `clamp(1.03rem, 1.52vw, 1.25rem)`, line-height `1.55`, `55ch` max.
- Lead prose paragraph (`.prose p:first-child`): `clamp(1.2rem, 1.85vw, 1.5rem)`, line-height `1.45`.
- Role and metadata (`.role`, `.meta`): `0.86rem`, uppercase, `0.13em` tracking (`0.78rem` at `≤570px`).

## Layout, spacing and separators

- `.inner` is centered with `max-width: 1200px` and inline padding `--gutter: clamp(20px, 5vw, 64px)`.
- Section padding uses `--pad: clamp(44px, 5.3vw, 72px)` and `--rise: clamp(16px, 3vw, 44px)`.
- Standard split sections use `minmax(0, 1fr) minmax(0, 1.8fr)` (`1fr 1.35fr` on Contact) and stack at `≤900px`.
- Curved `.light` bands render top/bottom elliptical curves (`height: var(--rise)`), pointer-events disabled.
- Same-color section separators (`.split + .split`, used between About/Experience and Skills/Education) render a `2px` tapered gradient hairline (`::before`) with a `10 × 10px` rotated diamond (`::after`) positioned at `top: 1px; left: 50%; transform: translate(-50%, -50%) rotate(45deg)` so it stays centered horizontally and vertically across all viewports and both themes.

## Hero, brand artwork and project covers

- **Header mark**: `public/mark.svg` (`36 × 36px`, circular crop; `32px` at `≤570px`, `28px` at `≤355px`) paired with `Abdallah Hassoun`.
- **Hero**: Always centered across all viewports. Renders `public/emblem.svg` (`clamp(188px, 20vw, 274px)`, `166px` at `≤570px`) with subtle entrance animation (`emblem-in`), descriptor `Software & Automation`, heading `Abdallah Hassoun`, business-first lead, primary/secondary action buttons, and local CV download link (`/CV File/Abdallah-Hassoun.pdf`).
- **Project covers** (`.project-cover.brand-cover`, aspect ratio `2.08` on stacked cards, full-bleed with subtle `1.025` hover scale):
  - **Markab**: Blue radial/linear gradient with subtle `.road` contour arcs and two isolated `<svg>` viewBox slices (`248 130 758 592` for symbol, `330 749 594 355` for bilingual wordmark with `brightness(3.4) saturate(0.55)`) over `public/images/markab-logo.png` using `mix-blend-mode: screen`.
  - **WhatsApp Outreach Dashboard**: `public/images/outreach-cover.png` (`1808 × 870`, emerald ribbon-loop logo and Outreach wordmark).
  - **Content OS**: `public/images/content-os-cover.png` (`1808 × 870`, indigo layered C and Content OS wordmark). On desktop (`≥771px`) inside the spanning `1fr 1fr` card, the cover stretches vertically over `linear-gradient(140deg, #171234, #2b1b5b)` with a top/bottom feathered `mask-image` so the full lockup remains visible without clipping.

## Components and interactions

- **Navigation**: Sticky header (`76px` desktop, `66px` at `≤900px`) with animated underline (`scaleX`) on hover and active `aria-current="location"` (via `useScrollSpy`). At `≤900px`, the dropdown overlays below the header with a `0.24s ease` grid-row and opacity transition, `inert` when closed, and closes on outside click, link activation, focus leaving header, or `Escape` (returning focus to `#toggle`).
- **Project cards**: Two-column desktop grid (`24px` gap) with the third card spanning both columns (`1fr 1fr`), stacking into one column at `≤770px`. Compact technology tags use `5px` gap, `14px` block margin, `3px 8px` padding, `0.78rem` text, and `1.45` line height.
- **Project disclosure**: Custom accessible button/panel (`aria-expanded`, `aria-controls`, `inert` when closed) animating `grid-template-rows` (`0.18s ease-out`), `opacity` (`0.14s ease-out`), and `+` icon rotation (`45deg` over `0.18s ease-out`). The disclosure label and icon strictly keep the theme foreground (`--forest`, i.e., `#19382c` in light mode and `#eee8d9` in dark mode) across rest, hover, focus, active, and open states—never purple/lavender—while retaining a visible `:focus-visible` indicator and subtle card border on `:focus-within`.
- **Capabilities grid**: 2-column `.capabilities` grid (`1fr` at `≤570px`) with 8 `.capability` cards and consistent `19 × 19px` SVG line icons inside `32 × 32px` rounded badges.
- **Contact form**: `18px` grid gap, `14px` rounded lightly tinted inputs (`#ffffff09`, `#b9d3bf75` border, `#becdc3` placeholder, subtle focus glow and keyboard `:focus-visible` ring), and `Send Message` button with an animated send icon. Preserves client-side validation (nonblank name, valid email, message `≥10` chars), `aria-invalid`/`aria-describedby`/`role="alert"` errors, loading state (`Sending...`), Formspree JSON POST to `VITE_FORMSPREE_ENDPOINT`, `role="status"` confirmation, retry-safe error alert, and disabled fallback when `VITE_FORMSPREE_ENDPOINT` is unset.
- **Footer & scroll-to-top**: Centered `.bottom` footer with brand name, `Software & Automation` role, accessible icon buttons for GitHub, LinkedIn, and Instagram (`46 × 44px`), and copyright. Floating `.to-top` control (`42 × 42px` visible circle with `50 × 50px` touch target via `::before`) displays an SVG circular progress meter (`pathLength="100"`) and up arrow, appearing after `scrollY > 350` and automatically hiding below `1320px` width when colliding with page text or controls.
- **Smooth navigation & scroll reveals**: `useSmoothScroll` updates the URL hash, ensures `tabindex="-1"`, and moves focus to the target section synchronously on anchor activation (so immediate `Tab` works reliably, including for the skip-to-content link). It then animates in-page `#` links with sticky-header offset, cancels an in-progress scroll on `wheel`/`touchstart`/`pointerdown` or manual scroll/focus keys (`ArrowUp`, `ArrowDown`, `PageUp`, `PageDown`, `Home`, `End`, `Space`, `Tab`), and jumps immediately when `prefers-reduced-motion: reduce` is active or distance is negligible. `useScrollReveal` applies restrained `IntersectionObserver` reveals using the independent CSS `translate` property (preserving card `transform` hover transitions) and removes `reveal-pending`/`revealed` once the reveal transition finishes.

## Responsive behavior and alignment

All breakpoints are inclusive max-width queries unless noted:

| Width | Layout & alignment behavior |
| --- | --- |
| `>900px` | Desktop horizontal nav, split sections (`1fr 1.8fr`), 2-column + spanning 3rd project card, 2-column capabilities. Hero and footer centered; all section content and project cards left-aligned. |
| `≤900px` | Compact `66px` sticky bar with `Menu` toggle and right-aligned `.theme-toggle`; 2-column mobile nav dropdown; split sections and Contact stack. Section content and project cards remain left-aligned on tablets (`768px`). |
| `≤770px` | Single-column project stack (Content OS returns to `2.08` aspect cover), mobile hero gradient. |
| `≤570px` | Phone-only content centering: section headings, prose, project cards (titles, types, descriptions, details, tags, actions, centered disclosure label with right-aligned icon), capability cards, education, contact intro/address, submit button, and status hints are centered. Form labels and text inputs remain left-aligned for natural legibility and entry. Capabilities and Name/Email fields stack to one column. |
| `≤355px` | Hero buttons stack full width; compact header brand/menu sizing. |

## Accessibility and reduced motion

- Skip link targets `#main-content`. Landmarks, `aria-current="location"`, `aria-expanded`, `aria-controls`, `inert` hidden menus/panels, accessible names on icon-only links/buttons, and visible focus outlines (`#d6cfff` dark / `--indigo` light / `currentColor` disclosures) are preserved.
- Under `prefers-reduced-motion: reduce`, CSS transitions and animations are disabled, scroll-reveal hiding is skipped, hover transforms are neutralized, and in-page anchor navigation jumps immediately.
