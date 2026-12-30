# Portfolio Design System

The approved visual reference is `Abdallah-Hassoun-Portfolio-Final.html`. This specification describes the prototype’s design and interactions for implementation. CSS selectors and SVG IDs below refer to that file.

## Visual identity

The brand mark identifies the design as **Quiet Ambition (Q1 / C5)**. Deep forest and warm ivory alternate across the page, with indigo accents on light surfaces. Use regular-weight display type, generous spacing, and subtle curves between contrasting surfaces. Concentrate detailed textures in the emblem and project artwork. The project illustrations depict the work through a route map, message bubbles, and layered editorial pages.

## Color and surfaces

| Prototype token | Value | Role |
| --- | --- | --- |
| `--forest` | `#19382c` | Root background, text on light surfaces, mark foreground |
| `--ivory` | `#e9e2d1` | Text on dark surfaces, light sections, primary buttons, mark background |
| `--paper` | `#f5f1e8` | Project card surface and form field text |
| `--indigo` | `#302a60` | Project links, hovered disclosures, certificates, focus on light sections |
| `--muted` | `#425e50` | Light section paragraphs, metadata, descriptions, course status |
| `--pale` | `#d4d9c9` | Dark section paragraphs, metadata and address text |
| `--line` | `#e9e2d13d` | Dividers on dark surfaces |
| `.light --line` | `#19382c38` | Dividers on light surfaces |

Body background is `#133226`, sticky header is `#15372b`, and hero lead text is `#e1e5d8`. Dark surface focus is `#d6cfff`. Card borders are `#19382c1a`, tag borders `#aab4a2`, field backgrounds `#ffffff08`, field borders `#90a698`, and textarea placeholder text `#c0cdc1`.

### Background layers

- Hero desktop, front to back: `radial-gradient(ellipse 55% 480px at 50% 140px,#38634e 0%,#224936 50%,transparent 100%)` over `linear-gradient(115deg,#112d23,#19382c 58%,#102b22)`.
- Hero at `≤770px`: `radial-gradient(ellipse 90% 390px at 50% 118px,#345f4a,transparent)` over `#133226`.
- About and Experience wrapper: `radial-gradient(ellipse 30% 52% at 65% 45%,#224938,transparent 100%)`.
- Projects and the shared Skills/Education surface use solid ivory. Their upper and lower curves use the same fill. Texture comes from the SVG linework, maps, orbits, and dot pattern described below.

## Typography

The prototype embeds normal Space Grotesk `400` and DM Sans `400` and `700` as TTF faces with `font-display: swap`. The heading stack is `"Space Grotesk","DM Sans",sans-serif`. The body stack is `"DM Sans",system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif`.

| Element | Size | Line height and tracking |
| --- | --- | --- |
| Body | `1rem` | `1.62` |
| Hero name | `clamp(3rem,8.2vw,6.65rem)` | `1.02`, `-.035em` |
| Section heading | `clamp(2rem,3.7vw,3rem)` | `1.12`, `-.025em` |
| Card and subsection heading | `clamp(1.35rem,2.1vw,1.66rem)` | `1.2`, `-.02em` |
| Fourth-level heading | `1.12rem` | `1.12`, `-.02em` |
| Hero lead | `clamp(1.03rem,1.52vw,1.25rem)` | `1.55`, balanced wrap, `55ch` max |
| First prose paragraph when it is the first child | `clamp(1.2rem,1.85vw,1.5rem)` | `1.45`, `-.02em` |
| Role and metadata | `.86rem` | Uppercase, `.13em`, `14px` bottom margin |

Headings are weight `400` with balanced wrapping. Links and buttons generally use `.9rem`, menu and disclosure labels `.93rem`, tags `.8125rem`, course status and certificate links `.85rem`, and form hints `.875rem`. Skill terms use weight `700`.

## Layout, spacing and curves

- `.inner` is full width, centered, with a `1200px` maximum and inline padding `--gutter: clamp(20px,5vw,64px)`. Elements use border-box sizing.
- `--pad: clamp(44px,5.3vw,72px)` controls section spacing. Story and Contact use `calc(var(--pad) + var(--rise))` vertically. Projects use `clamp(40px,4.7vw,68px)`. Skills adds `--pad` above and Education adds it below. Adjacent split sections use `--pad` as both margin and padding above a `1px` divider.
- Standard split sections use `minmax(0,1fr) minmax(0,1.8fr)` with `clamp(32px,5vw,72px)` gap. Contact uses `1fr 1.35fr`.
- Both ivory surfaces have full-width curves of height `--rise: clamp(16px,3vw,44px)`. The upper curve sits at `bottom: calc(100% - 2px)` with radius `50% 50% 0 0 / 100% 100% 0 0`. The lower sits at `top: calc(100% - 2px)` with radius `0 0 50% 50% / 0 0 100% 100%`. Both ignore pointer events.
- Radius is `20px` on cards, `12px` on buttons and fields, `8px` on technology tags, and `50%` on the header mark. Paragraphs generally have a `14px` top margin.

## Hero and brand artwork

- Header mark: use the prototype’s inline `180 × 180` SVG, displayed at `36 × 36px` and clipped to a circle. It shows the forest monogram and dot on ivory, followed by the name with a `12px` gap. The link returns to the top and has the accessible name “Abdallah Hassoun.”
- Hero: center the folded monogram, uppercase role, name, lead, projects and contact buttons, and CV link. Vertical padding is `clamp(30px,3.6vw,56px)` above and `clamp(56px,7vw,104px)` below. Lead margins are `22px auto 28px`. Actions wrap at a `12px` gap, and the action group and CV link use a `24px` gap.
- Hero emblem: reuse the `280 × 150` SVG, decorative and hidden from assistive technology. Width is `clamp(188px,20vw,274px)`, limited to `100%`, with `16px` below. Its ivory construction lines use opacity `.28`, stroke width `.8`, and dash pattern `2 4` on the dashed guides. The circle has radius `70` and the ivory dot radius `7`.
- Preserve the SVG geometry and its gradient endpoints: `face` `#fffbea → #cbc9a9` with `x2=.85, y2=1`; `fold` `#96b89c → #49745e` with `x2=.2, y2=1`; `edge` `#2c5842 → #0e2b21` with `x2=.7, y2=.8`. The small connector face uses `#aec5a8`.

### Project illustrations

All three covers use decorative SVGs with viewBox `0 0 560 276`. Reuse the prototype artwork.

| Project | Gradient and texture |
| --- | --- |
| Markab | `maplight` radial `#5a5790 → #28244f`, `cx=.6, cy=.36, r=.76`. Map block pattern `138 × 105`, rotated `-23°`, ivory strokes at `.16` opacity. Route, pin and vehicle sit above the map. |
| WhatsApp Outreach Dashboard | `msglight` radial `#497962 → #173b2e`, `cx=.42, cy=.45, r=.74`. Three elliptical orbits in `#b8d6bf` at `.32` opacity, rotated `-14°`. Front message bubble gradient `#fff9e9 → #d3d5bd` with `x2=.8, y2=1`, rear bubble fill `#17382d`. |
| Content OS | `studio` radial `#83799e → #383659`, `cx=.58, cy=.35, r=.8`. `22 × 22` dot pattern, radius `1.1`, white at `.24` opacity. Layered pages use `#34315f`, `#1c4334` and `#f3eedf`. |

## Components

- **Navigation and footer** use a flex row with `space-between`, `20px` gap and `76px` minimum height. The header is sticky at `top: 0`, `z-index: 10`, with a `1px` bottom divider. Navigation gap is `clamp(16px,2.3vw,32px)` and anchor scroll padding is `82px`. Navigation links underline on hover and when marked current, at `6px` offset. The footer has a `1px` top rule, `14px` block padding and `22px` between social links.
- **Buttons and text links** use `48px` minimum height for buttons, `12px 20px` padding, `1px` ivory border and `1.3` line height. Primary is ivory with forest text and `#fffdf5` on hover. Secondary is transparent with ivory text and `#ffffff15` on hover. The CV link has a decorative `16 × 16px` icon and `7px` gap. Regular navigation and utility links have a `44px` minimum height. Link and button color transitions take `.16s`.
- **Project cards** use two equal columns with `24px` gap, `26px` top margin and top alignment. The final card spans both columns with a `1fr 1fr` cover/body split and centered alignment. Its cover fills the card height over `#383659`. Cards clip artwork within the radius, and body padding is `clamp(20px,2.5vw,30px)`. Tags wrap with `7px` gaps, `20px` block margins, and `4px 9px` padding. Native `details`/`summary` uses a top divider, `44px` minimum summary height and a `1.45rem` plus/minus indicator. The visually hidden project name distinguishes repeated “Project details” labels.
- **Skills and education** use definition and course rows with `1px` top rules. Skill rows use `30% 1fr`, `18px` gap and `16px` block padding, with no leading rule. Course rows use `1fr auto`, `10px` gap and `6px` block padding. Certificate links are underlined.
- **Contact** pairs text and a vertical address with a labeled form. The intro is limited to `36ch`. The address starts `22px` below and uses underlined `1rem` links. Name and Email share equal columns at a `16px` gap, while Message spans the form. Labels have an `18px` bottom margin. Fields use `1rem` type, `12px 14px` padding, a `1px` border and `7px` top margin. The textarea is five rows and resizes vertically. “Send Message” uses the primary button.
- **Form behavior** validates a nonblank name, a valid email and a message with at least 10 characters after trimming. Name and email use their respective autocomplete tokens. Fields show validation feedback after blur or submission, with errors associated through `aria-describedby`. The form sends a JSON POST to the Formspree endpoint set in `VITE_FORMSPREE_ENDPOINT`. The button reads “Sending...” and the fields and button are disabled while the request is pending. Success clears the fields and announces confirmation through `role="status"`. Failure shows an alert and keeps the entered values for retry. When the endpoint is missing, the form disables submission and directs visitors to the email link.

## Responsive behavior

All breakpoints are inclusive max-width queries. Narrow layouts inherit the preceding overrides.

| Width | Changes |
| --- | --- |
| `≤900px` | Header bar wraps with `66px` minimum height and zero gap. Use the menu toggle and two equal nav columns in a dropdown beneath the sticky header. The expanded nav scrolls at `65vh` max height and has `6px 0 14px` padding. Split sections and Contact stack at `26px` gap. Contact copy uses `55ch` max and address top margin drops to `12px`. |
| `≤770px` | Hero uses the mobile gradient. Name becomes `clamp(3rem,10vw,4.75rem)`. Projects stack, including the final card whose cover returns to natural height. Hero action-group gap drops to `16px`. Footer wraps with `4px 24px` gaps and moves social links to a full-width last row. |
| `≤570px` | Hero top padding is `28px`. Emblem is `166px` wide with `12px` below. Name uses `clamp(3.25rem,15vw,4.7rem)`, `8ch` max, line height `.99`. Role and metadata use `.78rem`. Lead uses `18px auto 24px` margins and `35ch` max. Action group and CV stack at `6px` gap, buttons have `13px` inline padding, and button gap is `9px`. Project grid top margin is `20px`. Fields and skill rows stack at `4px` gap. Course rows wrap with `0 16px` gaps and `6px` block padding on links and status. Footer social gap drops to `16px`. |
| `≤355px` | Hero buttons stack at full width. Brand label uses `.9rem`. |

## Mobile menu and accessibility

- At `≤900px`, the Menu button controls `#navigation` via `aria-controls` and reflects the open state through `aria-expanded`. Closed mobile navigation is inert, and desktop navigation is visible with the toggle hidden. Crossing the breakpoint resets the menu state.
- The dropdown shell is absolutely positioned below the sticky header with `inset: 100% 0 auto`. It spans the header width, uses `--gutter` for inline padding and shares the header background `#15372b`. It overlays the page so opening or closing it keeps section positions stable.
- The shell transitions grid rows `0fr → 1fr` and opacity `0 → 1` over `.24s ease`, with visibility immediate on open and delayed by `.24s` on close. Nav padding transitions over `.24s ease`. The two `20 × 1.5px` toggle bars have `5px` vertical margins and translate by `±3.25px` and rotate by `±45deg` over `.24s ease`.
- Close on outside click, nav link activation, Escape, or focus leaving the header. Escape returns focus to Menu. The current section gets `aria-current="location"` when its top reaches `115px` from the viewport top, with Contact selected within `2px` of the document bottom.
- The skip link targets `#main-content` and appears on focus at `top: 10px`, `left: 12px`, with `10px` padding, ivory background and forest text. Links, buttons, summaries and fields use a `3px` focus-visible outline with `4px` offset. Use `#d6cfff` on dark surfaces and indigo inside light sections.
- Preserve landmarks, labeled controls, native disclosures, the accessible names on the brand and navigation, and decorative SVGs excluded from the accessibility tree. With `prefers-reduced-motion: reduce`, scrolling is instant and transitions are disabled.
