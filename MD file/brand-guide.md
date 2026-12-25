# Jupiter AI brand guide

This is the source of truth for how Jupiter AI looks and sounds. It replaces the Shopify conversion studio guide and the older cream, green and brass design.

## 1. Positioning

- **What we do:** We build how new brands are seen, through everything people find about them online.
- **Who it's for:** Founders of new D2C product brands, from zero orders to early orders.
- **Core idea:** When a buyer looks you up, everything they find should agree with each other, and with how you want to be seen.
- **Working headline:** Become the brand you want to be known as.
- **Main action:** Book a free perception call. Use "Book a free call" where space is tight, such as the nav bar.

## 2. Tone of voice

- **Founder to founder:** Use plain words about what buyers see, what they find and why they trust a brand. No marketing jargon.
- **Confident, not salesy:** Let real proof do the persuading, such as Psylish's 3.5× more orders.
- **Honest:** Build on what's true about a product. Never promise sales.
- **One idea at a time:** Each scroll section makes one point, with short mono margin notes to support it.

### Words

| Use | Avoid |
| --- | --- |
| How you want to be seen | Perception management, brand equity |
| What buyers find | Digital footprint (in client-facing copy) |
| Your story, your store | Funnels, synergy, solutions |
| First 100 customers | Wasted clicks, leaks, ad spend |

### Proof rules

- Use only confirmed numbers, clients and quotes. Quote clients exactly.
- Confirmed: 150+ brands served, 3× average revenue boost, 98% client satisfaction, Psylish 3.5× more orders (+258%) in the three months after the rebuild.
- Never show Psylish's raw order numbers.
- Label made-up brands clearly as examples, such as "Example, not a client".
- Don't claim a zero-to-brand launch until there is a real one to show.
- Don't use StoryBrand terms, such as "hero", in anything a client sees.

## 3. Logo

- Use the SVG files in `public/logo/svg/`. Don't rebuild the logo in text or redraw it.
- On `--c2` plum and `--c5` forest green, use the light version.
- On `--paper`, `--c10` yellow and `--c1` light blue, use the dark version.

## 4. Colour

Colours are flat. No gradients, glass effects or neon glows. Each colour has a job.

### Core

| Token | Hex | Use |
| --- | --- | --- |
| `--ink` | `#201e1f` | Main text, 1px borders, dark buttons |
| `--paper` | `#f4efe8` | Main background, text on dark sections |
| `--c2` | `#3d1235` | Opening section and final call section (deep plum) |
| `--accent` | `#fc4109` | Main buttons, progress bars, key highlights |

### Section colours

Use these as full-width backgrounds to mark a change in the story.

| Token | Hex | Section | Text |
| --- | --- | --- | --- |
| `--c10` | `#f8d867` | Proof: Psylish and client work | `--ink` |
| `--c5` (`--green`) | `#1c3d24` | The plan: 3 steps and 6 services | `--paper` |
| `--c1` (`--blue`) | `#5d9dc5` | Getting found and first fans | `--ink` |

### Small uses

| Token | Hex | Use |
| --- | --- | --- |
| `--bottle` | `#26512f` | Cards and borders inside `--c5` sections |
| `--c8` (`--mint`) | `#69b488` | Positive tags, with `--ink` text |
| `--tomato` | `#e83729` | Errors and "what's missing" callouts |
| `--pink` | `#ffabc8` | Illustrations, props and category tags only |
| `--purple` | `#e7bfff` | Illustrations, props and category tags only |
| `--lilac` | `#cb9cf8` | Illustrations, props and category tags only |
| `--ocker` | `#a67325` | Illustrations, props and category tags only |

### Using the accent

| Background | Icons and small details | Accent button border |
| --- | --- | --- |
| `--paper` | `--accent` | 1px `--ink` |
| `--c5` forest green | `--accent` | 1px `--paper` |
| `--c2` plum | `--accent` | 1px `--paper` |
| `--c10` yellow | `--ink` | 1px `--ink` |
| `--c1` light blue | `--ink` | 1px `--ink` |

- `--accent` may be used for one or two italic serif words on `--paper` at 28px or larger. Never for small text.
- Never place `--c2` and `--c5` sections next to each other. They are too close in darkness.
- `--tomato` looks close to `--accent`, so always pair it with an icon or a text label.

## 5. Typography

| Role | Token | Font | Use |
| --- | --- | --- | --- |
| Display and body | `--f-display`, `--f-body` | Bricolage Grotesque, optical size 24 | Headlines, labels, paragraphs |
| Emphasis | `--f-serif` | Instrument Serif | One key phrase in a headline, such as *known as*, and large numbers such as 3.5× |
| Notes | `--f-mono` | Cutive Mono | Section counters, column headings, captions |

### Type scale

| Token | Size | Use |
| --- | --- | --- |
| `--fs-word` | `clamp(48px, 7vw, 140px)` | Very large single numbers or words |
| `--fs-say` | `clamp(36px, 5vw, 100px)` | Opening line of a section |
| `--fs-head` | `clamp(30px, 4.6vw, 92px)` | Section headings |
| `--fs-cap` | `clamp(22px, 2.6vw, 50px)` | Subheadings, quotes, card titles |
| `--fs-note` | `clamp(16px, 1.6vw, 30px)` | Body copy |
| `--fs-mono` | `clamp(15px, 1.45vw, 23px)` | Mono notes and section labels |

- Nav bar, menus, forms and footer use fixed sizes from 15px to 18px, not the fluid scale.
- Write headings and labels in sentence case.

## 6. Layout and UI

- **Side padding:** `--pad: clamp(16px, 2.4vw, 40px)` on every section and the header, so everything lines up.
- **Top space:** `--top: max(15vh, 112px)` below the fixed header in each section.
- **Lines:** Separate cards, tables and rows with 1px solid `--ink`. On dark sections, use 1px solid `rgba(244, 239, 232, 0.25)`.
- **Surfaces:** Flat. No drop shadows or blur.
- **Corners:** 0 to 4px.

### Header and mega menu

- `--paper` background, `--ink` text, 1px solid `--ink` line below. Sticky, about 80px tall.
- Labels and descriptions in `--f-display`, column headings in `--f-mono`, all 15px to 18px.
- Icons and arrows in `--accent`. The open menu item gets a light `--ink` tint of about 6%.
- Dropdowns are flat and full width, with 1px lines between items.

### Buttons

- **Main:** `--accent` background, `--ink` text, `--f-display` Bold, with the border from section 4. On hover: `--ink` background, `--paper` text.
- **Second:** Transparent, 1px solid `--ink` with `--ink` text. On dark sections, `--paper` border and text. Ends with an arrow (→).

### Icons

- Use the SVG files in `src/assets/icons/`. Keep to one line style.
- Show them inline at 24px with the same visual size and line weight, coloured with `currentColor`.
- Follow the accent table in section 4 for icon colour.

### Preloader

- Use the Jupiter intro.
- Play it once per session, and skip it for visitors who prefer reduced motion.

### Accessibility

- Keep a visible focus style on every link and button.
- Respect `prefers-reduced-motion` in every animation.

## 7. Homepage story

| Section | Label | Background | Content |
| --- | --- | --- | --- |
| 1 | Be known | `--c2` (purple) | Statue banner, headline, two-line strip statement |
| 2 | What buyers find | `--paper` (paper) | Two friends chatting ("A chat you'll never see") and "You never saw this chat. You just didn't get the order." |
| 3 | The shelf | `--c2` (purple) | "Would a buyer pick your pack?" with five kraft packs on a paper shelf; middle pouch turns `--accent` orange with bold "Your brand" |
| 4 | How it works | `--c1` (light blue) | "How it works." — 5 illustrated steps (We talk, What you’re known for, Plan your look, We make it, Easy to find) leading to "Book a free call" |
| 5 | The proof | `--c10` (yellow) | "See what changed for our clients." — Psylish 3.5× orders & Payal quote, Gem Blessings, Luxury Handicrafts, 18-brand monochrome logo grid, recognition line, "Book a free call" |
| 6 | Pricing and FAQ | `--paper` (paper) | Packages and common questions |
| 7 | Your turn | `--c2` (purple) | Final call to book |

Colour order down the homepage: `purple, paper, purple, light blue, yellow, paper, purple`.

Questions and the footer follow on `--paper`, without a section number.

### The three steps

1. Decide how you want to be seen.
2. Build everything people find.
3. Get found and win your first fans.

### The six services

1. Positioning and story
2. Name and look
3. Packs and labels
4. Content and campaigns
5. Stores, search and AI
6. Events and spaces

## 8. Images

- **Opening visual:** A search for a new brand's name. The results start empty, then its website, Instagram, reviews and search result fill in, all in one style. Use a made-up brand.
- **Composition:** About 75% flat `--c2` wall above a 25% paper-coloured floor. A phone or product crosses the line between them to create depth without shadows.
- **Real work first:** Show real client stores, packs and content, framed with flat 1px borders.
- **Avoid:** Glowing AI brains, purple gradients, stock photos of people pointing at laptops, and crowded multi-column grids.