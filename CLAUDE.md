# Jupiter AI website

A one-page scroll story for a Shopify conversion studio that helps D2C brands turn ad spend into orders.

Stack: Astro + TypeScript, plain CSS with custom properties, npm. gsap (ScrollTrigger) and lenis. No Tailwind, no UI library.

- `npm run dev`: local server, http://localhost:4321
- `npm run build`: `astro check` followed by a production build into `dist/`
- `npm run preview`: serves `dist/`

## Content

- **Never invent copy, results, client logos or testimonials.** Use only text the owner has supplied. Anything not yet supplied is a clearly marked placeholder (`src/components/Placeholder.astro`).
- Contact details are defined once, in `src/data/site.ts`:
  - WhatsApp: https://wa.me/919116955257 (+91 91169 55257)
  - Email: info@jupiter-ai.co
- Chapter ids, numbers, labels, themes and menu text are also defined in `src/data/site.ts`.

## Colour (src/styles/tokens.css)

| Token | Hex | Token | Hex |
|---|---|---|---|
| --ink | #201e1f | --paper | #f4efe8 |
| --c2 (cobalt) | #004edf | --accent | #fc4109 |
| --c10 (yellow) | #f8d867 | --c5 (deep green) | #1c3d24 |
| --c1 (blue) | #5d9dc5 | --bottle | #26512f |
| --c8 | #69b488 | --tomato | #e83729 |
| --pink | #ffabc8 | --purple | #e7bfff |
| --lilac | #cb9cf8 | --ocker | #a67325 |

- **Flat colour only.** No gradients, shadows, glass or glow. Corner radius 0 to 4px (`--radius` is 2px).
- **Never use --accent or --c8 for small text on --paper.**
- **--tomato is for leaks and errors only**, and always comes with a text label.
- Text contrast must be at least 4.5:1.
- Themes live in `src/styles/themes.css`. Each sets `--bg`, `--fg` and `--line`:

| Theme | Background | Text |
|---|---|---|
| cobalt | --c2 | --paper |
| paper | --paper | --ink |
| yellow | --c10 | --ink |
| green | --c5 | --paper |
| blue | --c1 | --ink |

## Chapters (full-width flat colour, in this order)

1. Hero: cobalt. id `hero`.
2. The Leak: paper. id `leak`.
3. The Proof: yellow. id `proof`.
4. The Plan: green. id `plan`.
5. Pricing and FAQ: paper. id `pricing`.
6. Autopilot: blue. id `autopilot`.
7. Final CTA: cobalt. id `final-cta`.

Footer: green (--c5) with paper text.

## Type

- `--f-display` and `--f-body`: Bricolage Grotesque (variable, wght axis only).
- `--f-serif`: Instrument Serif, used **italic only** for accents such as "actual orders".
- `--f-mono`: Cutive Mono, used for chapter labels such as "02 / 07 — THE LEAK".
- The fonts are self-hosted via @fontsource and listed in `src/styles/fonts.css`. Load only the styles that are used. Add a weight or style there only when a design needs it.
- Sizes:

| Token | Value |
|---|---|
| --fs-word | clamp(48px, 7vw, 140px) |
| --fs-say | clamp(36px, 5vw, 100px) |
| --fs-head | clamp(30px, 4.6vw, 92px) |
| --fs-cap | clamp(22px, 2.6vw, 50px) |
| --fs-note | clamp(16px, 1.6vw, 30px) |
| --fs-mono | clamp(15px, 1.45vw, 23px) |

## Alignment

- **One shared grid** (`.grid` in `src/styles/grid.css`): 12 columns from 768px, 4 below. The outer margin is `--pad` (clamp(16px, 2.4vw, 40px)) and the column gap is `--gutter`.
- The logo, chapter labels, headlines, body text, buttons and footer watermark all start on the same left line, which is column 1.
- Every chapter uses the grid and `padding-block: var(--top)`, where `--top` is max(15vh, 112px).
- **No one-off margins.** For vertical spacing use `--gap-s`, `--gap-m` and `--gap-l`, or the grid's row-gap.
- Children of `.grid` span the full width by default. Place them with `grid-column` inside media queries.
- No sideways scrolling at 360px.
- During development only, Shift+G toggles a grid overlay (`src/components/GridOverlay.astro`).

## Logo (public/logo/)

- **Header and intro wordmark:**
  - Inline, through `src/components/Wordmark.astro`. Its paths are generated unchanged from `svg/jupiter-wordmark-paper.svg`.
  - The orange oval is its own element (`.wm-dot`).
  - The letters are `--ink` on paper, yellow and blue, and `--paper` on cobalt and green. These are the only two official wordmark colours, matching `jupiter-wordmark-ink.svg` and `jupiter-wordmark-paper.svg`.
  - Height is 32px on mobile and 40px from 768px.
  - The header and the intro share the bar styles in `src/styles/brandbar.css`, so the logo sits in the same place in both.
- **Hero symbol:** `svg/jupiter-symbol-paper.svg`. It's decorative, and its space is always reserved: the right 5 columns from 1024px, below the buttons on smaller screens.
- **Browser tab and Apple icon:** `svg/favicon.svg` and `png/apple-touch-icon.png`.
- **Footer:** `svg/footer-watermark-green.svg` spans the full content width and touches the bottom edge. It is decorative, so `alt=""`.
- **Never recolour, stretch, rotate or redraw the logo.**
- The source files are in `jupiter-logo-files/`. Copy files from there unchanged.

## Components (src/components/)

- **Header:**
  - Fixed and transparent, with the logo on the left. On the right: menu links (inline from 1024px) and the WhatsApp button.
  - `data-theme` follows the chapter behind it (`src/scripts/header-theme.ts`).
  - Below 1024px there is a Menu toggle that opens a full-screen panel. While the panel is open, the page is inert, Esc closes the panel, and focus returns to the toggle.
  - Below 480px the header's WhatsApp button moves into the panel.
- **Button primary:** `--accent` background, `--ink` text, bold, 1px border. The border is `--ink` on light chapters and `--paper` on dark ones, via `--line`. On hover: `--ink` background, `--paper` text.
- **Button secondary:** transparent background, 1px border and an arrow.
- **Chapter:** takes the props id, number, label and theme (plus `labelAs` and `labelledby`). It shows the mono label "NN / 07 — LABEL".
- **Preloader:** described under "Intro" below.
- **Footer:**
  - Left: "Let's find what's costing you sales."
  - Right: WhatsApp, email, "Supported by Google for Startups and iStart Rajasthan", "© 2026 Jupiter AI".
  - Bottom: the watermark.

## Accessibility

- Semantic HTML, a skip link, and visible keyboard focus: a 2px outline in the theme's text colour.
- Tap targets are at least 44px (`--tap`).
- All content stays readable without JavaScript. Without JS, the header keeps its cobalt colours and the menu toggle is hidden.

## Motion (src/scripts/motion.ts)

- **There is one animation loop:** `gsap.ticker` drives Lenis (`lenis.raf`). Lenis scroll calls `ScrollTrigger.update`, and `gsap.ticker.lagSmoothing(0)` is set. Never add another `requestAnimationFrame` loop.
- **Shared values:** `motion.fast` 0.3s, `motion.normal` 0.7s, `motion.slow` 1.2s, `motion.ease` 'power3.out', `motion.stagger` 0.08s. Import them, never hard-code timings. CSS mirrors them as `--dur-fast` and `--ease`.
- **Scrolling:**
  - Anchor links go through `scrollToTarget()`, which uses Lenis and then moves focus to the target.
  - Keyboard scrolling stays native.
  - `lockScroll()` and `unlockScroll()` pause and resume page scrolling for overlays.
- **prefers-reduced-motion: reduce:** no Lenis and no movement. Any animation must check `prefersReducedMotion()` or use `gsap.matchMedia`.

## Intro (preloader)

This replaces all earlier preloader quotes, timelines and rules. Files:
- `src/components/Preloader.astro`: markup and styles.
- `src/scripts/preloader.ts`: the steps.
- `src/scripts/planet.ts`: the WebGL planet. Its shader, planet positions and slow-device quality drop are reused from `MD file/preloader-reference.html`.
- `src/scripts/intro-sound.ts`: Web Audio.

No libraries beyond gsap.

**When it shows**
- On the first visit only: `localStorage` key `jupiter:intro-seen`, read and written inside try/catch.
- Never when the URL has a `#section`, `gclid` or `fbclid`.
- `?preloader=1` always shows it, for testing.
- An inline `<head>` script decides before first paint and adds `html.intro`. It needs JavaScript and WebGL; without them no intro shows and the real hero (always in the HTML) is simply there.
- The intro code is a separate chunk, loaded only when the intro shows.
- If it hasn't started within 6s, the page is shown.

**Layout**
- Background `#050404`, text `--paper`. Orange appears only in the red spot and the logo oval. The planet is the only place shading is allowed.
- The logo, quote and button start on the shared left line. The intro logo is the header logo: same place, same size, no oval.
- Desktop: text in the left 5 columns; the planet is centred 80% across and runs off the right edge.
- Narrow (width/height < 1.36): text in the top half; the planet rises from the bottom.
- Quote, on two lines: "Stay hungry." / "Stay foolish." in Bricolage Grotesque 700 at `--fs-say`. Its full space is reserved from the start.
- Attribution, in Cutive Mono at `--fs-mono`, fading in after typing: "Steve Jobs, 2005, quoting the Whole Earth Catalog".
- Never show a photo of Steve Jobs or an Apple logo, or anything that suggests endorsement.
- Buttons: 56px high, fixed width (240px, or half the row on narrow screens), 4px radius. "Enter Jupiter AI" takes the exact place of "Begin with sound".
- "Skip intro" and the sound control are small mono text buttons with 44px tap targets.

**Steps**
1. **Begin:**
   - The logo without its oval, and the planet as a thin ring of light.
   - "Begin with sound" (primary, paper) and "Begin without sound" (secondary).
   - Fonts and hero assets load meanwhile.
   - "With sound" creates the AudioContext inside the click, then loads `public/sounds/jupiter-sounds/`. Sound is never loaded otherwise; the sound control also creates it inside its own click.
   - Typing starts once the key sounds are ready, or after 1s.
2. **Typewriter (about 4s):**
   - Letter by letter, with a solid block cursor, 90 to 140ms per letter. A 300ms pause between words, 500ms after the first full stop.
   - Each letter plays a random key-1 to key-4, never the same twice in a row, with a small volume change. Spaces play key-space. The letter and its sound happen in the same frame.
   - Each finished word adds one moon and a quarter of the light. After "foolish." the planet is fully lit and the red spot faces us.
   - The Enter button fills with `--paper` as the letters type, then reads "Enter Jupiter AI". Until then it is `aria-disabled`.
   - Screen readers get the full quote once, through a visually hidden description of the dialog.
3. **Enter (1.4s):**
   - universe.mp3 plays at once; its loudest point is at 1.4s.
   - The text fades, and the camera flies into the red spot.
   - The screen is flat `--accent` at exactly 1.4s.
4. **Dot lands (0.8s):**
   - A copy of the logo's own oval path (tilted -14 degrees) starts big enough to cover the screen. It shrinks and flies to the "i", revealing the cobalt hero.
   - The target is measured with getBoundingClientRect and the path geometry.
   - On landing, the logo's own oval shows and the copy is removed in the same frame, so it never jumps. dot-land.mp3 plays.
   - The hero headline, text and buttons fade in during this step and work at once.
5. **Planet arrives (2s after landing):**
   - `jupiter-symbol-paper.svg` rises into its reserved hero space over 1.2s, with planet-arrive.mp3.
   - Returning visitors see it at once.

**Sound**
- Key sounds at about 0.5 volume, the others at 0.8.
- Mute works at any moment: the intro's sound control, then a small fixed "Sound" button until the last sound ends.
- All sound stops when the tab is hidden.
- The AudioContext closes after the last sound.

**After, skip and reduced motion**
- **While open:** scroll is locked (`lockScroll()`, which stops Lenis). The page is inert, and Tab wraps inside the intro.
- **On landing:**
  - `unlockScroll()` (lenis.start) and `ScrollTrigger.refresh()`.
  - The hero gets focus and the seen flag is saved.
  - The planet loop stops and WebGL is released as soon as the screen is flat `--accent`.
- **Skip intro and Escape:** stop sound and fade to the finished hero in 0.3s.
- **prefers-reduced-motion:** the full quote, the lit planet and the Enter button show at once. Enter (or skip) fades to the finished hero, with no typing, flying or sound.

## Locked decisions (not built yet)

- **Vanta:** test Topology in the Final CTA chapter only, on desktop only, loaded late.
- **Not built yet:** finished chapter designs, scroll animations and Vanta.
