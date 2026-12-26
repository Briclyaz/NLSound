---
name: NLSound
description: Warm archival editorial specimen sheet pairing seamless multiply-blended acoustic illustrations, hairline typography, and light-paper interactive audio demos.
colors:
  paper: "#F6F4EE"
  paper-elev: "#FCFBF8"
  paper-sunk: "#ECE9E0"
  paper-deep: "#E2DDD0"
  ink: "#141416"
  ink-2: "#4D4942"
  ink-3: "#68635A"
  rule: "#DFDBD0"
  rule-strong: "#C9C3B4"
  signal: "#FF6B35"
  signal-btn: "#CE4414"
  signal-btn-hover: "#B5390E"
  signal-ink: "#BC3C10"
  signal-soft: "#FBE9E1"
  ok-ink: "#166534"
  ok-soft: "#E5F3E9"
typography:
  display:
    fontFamily: "'Onest', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.1rem, 4.7vw, 3.9rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
    fontVariation: "'wght' 780"
  headline:
    fontFamily: "'Onest', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.65rem, 3.2vw, 2.55rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Onest', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.14rem, 1.7vw, 1.35rem)"
    fontWeight: 700
    lineHeight: 1.28
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "'Golos Text', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.02rem, 1.35vw, 1.18rem)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body:
    fontFamily: "'Golos Text', system-ui, -apple-system, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  mono-data:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
    fontFeature: "'tnum' 1"
rounded:
  sm: "10px"
  md: "18px"
  lg: "24px"
  pill: "999px"
spacing:
  tight: "8px"
  compact: "12px"
  card-pad: "clamp(24px, 3.2vw, 34px)"
  walk-pad: "clamp(22px, 3.5vw, 38px)"
  grid-gap: "clamp(24px, 4vw, 52px)"
  gutter: "clamp(20px, 4.5vw, 48px)"
  section-y: "clamp(56px, 7.5vw, 96px)"
  container: "1120px"
components:
  button-primary:
    backgroundColor: "{colors.signal-btn}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.signal-btn-hover}"
    textColor: "#FFFFFF"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "50px"
  button-ink-hover:
    backgroundColor: "#2A2A30"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "{colors.paper-elev}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "50px"
  button-outline-hover:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
  mode-pill:
    backgroundColor: "{colors.paper-elev}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
    height: "42px"
  mode-pill-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  feel-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "clamp(22px, 3vw, 32px) 0"
  choice-sheet:
    backgroundColor: "{colors.paper-elev}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-pad}"
  choice-status-stable:
    backgroundColor: "{colors.ok-soft}"
    textColor: "{colors.ok-ink}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  choice-status-beta:
    backgroundColor: "{colors.signal-soft}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  walk-panel:
    backgroundColor: "{colors.paper-elev}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.walk-pad}"
  toggle-btn:
    backgroundColor: "{colors.paper-sunk}"
    rounded: "{rounded.pill}"
    width: "50px"
    height: "30px"
  toggle-btn-active:
    backgroundColor: "{colors.signal-btn}"
  tech-details:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "20px 0"
---

# Design System: NLSound

## Overview

**Creative North Star: "Archival Acoustic Specimen"**

NLSound's visual world fuses the discipline of an interactive type specimen sheet (`variable-font-specimen`, `seed:28a68f7305fd09a1`) with warm, human editorial storytelling. Refusing dark-neon "cyber audio" templates, cramped dark bento phone mockups, and dense jargon walls, the landing page lives on warm archival studio paper divided by crisp 1px hairlines. Seamless editorial illustrations dissolve directly into the page ground, while plain everyday Russian and English copy explains what actually changes for the listener—keeping deeper engineering specs tucked neatly inside an optional expandable disclosure.

Every interactive control stays tactile and physically grounded in the same light archival palette: an unnested Stock-to-NLSound sound feel curve paired with a live variable display weight axis (`Onest`), clean light-paper toggles and tone presets for the upcoming NLSound App v2.0 walkthrough, and a single full-bleed obsidian closing CTA band (`#141416`) that bookends the page without visual noise.

**Key Characteristics:**
- Warm archival studio paper (`#F6F4EE`) alternating with recessed linen (`#ECE9E0`) and elevated cream-white sheets (`#FCFBF8`), separated by 1px hairline rules (`#DFDBD0`, `#C9C3B4`) and a single obsidian closing band (`#141416`).
- Split-role Signal Orange: luminous `#FF6B35` reserved for brand marks, scroll bar, graph pins, and active volume notches; deeper `#CE4414` / `#BC3C10` engineered for WCAG AA button fills, active switches, and readable links on paper.
- Seamless multiply-blended editorial illustrations (`docs/img/hero-sound.jpg`, `docs/img/story-bluetooth.jpg`, `docs/img/story-evolution.jpg`, `docs/img/story-dolby.jpg`, `docs/img/story-safe.jpg`) integrated via `mix-blend-mode: multiply` on `<figure>` and `filter: brightness(1.055) contrast(1.06)` on `<img>` so artwork melts edge-free into any paper tone.
- Plain-language-first hierarchy pairing `Onest` variable display (`wght` 560–800) with calm `Golos Text` body/UI controls and optional tabular `JetBrains Mono` utilities, placing low-level audio terminology inside a collapsible `<details>` block (`.tech-details`).
- Bidirectional gesture-armed scroll choreography (`[data-reveal].reveal-pending` with `data-from="bottom"|"top"` → `.is-shown`) plus gentle scroll parallax (`[data-parallax]`), always painting visible on initial static render and respecting `@media (prefers-reduced-motion: reduce)`.

## Colors

A warm archival studio paper and obsidian graphite palette punctuated by calibrated Signal Orange and a single semantic confirmation pair.

### Primary

- **Signal Mark Orange** (`--signal`, `#FF6B35`): Official accent dot from the `NL` monogram. Used strictly for non-text marks, scroll progress bar, active navigation underlines, calibration slider thumb, bass cutoff marker dot, and top lit volume notches.
- **Signal Action Vermilion** (`--signal-btn`, `#CE4414`): Accessible primary CTA button fill and active light-paper `.toggle-btn` track achieving WCAG AA contrast with pure white (`#FFFFFF`) text/thumb; also used for keyboard `:focus-visible` outlines and text caret color.
- **Signal Action Deep** (`--signal-btn-hover`, `#B5390E`): Hover state for primary pill buttons.
- **Signal Ink** (`--signal-ink`, `#BC3C10`): Accessible text-accent and link ink on warm archival paper (`>= 4.5:1`), used for inline links, hero accent phrase, benefit list icons, beta status pill text, and mobile comparison labels.
- **Signal Tint** (`--signal-soft`, `#FBE9E1`): Soft blush-orange fill backing `.choice-status--beta` pills on elevated paper.

### Neutral

- **Archival Studio Paper** (`--paper`, `#F6F4EE`): Primary page canvas, slider thumb halo, bass marker halo, and inverse text ink on dark buttons/closing band.
- **Elevated Sheet** (`--paper-elev`, `#FCFBF8`): Light card plane for `.choice-sheet`, `.walk-panel`, `.mode-pill` rest states, mobile drawer, and outline buttons (hovering outline buttons brighten to `#FFFFFF`).
- **Recessed Linen** (`--paper-sunk`, `#ECE9E0`): Alternating chapter ground (`.section--sunk`), language switcher track, inactive `.toggle-btn` track, scrollbar track, and site footer.
- **Deep Paper** (`--paper-deep`, `#E2DDD0`): Deepest warm archival step for subtle recessed layering.
- **Obsidian Ink** (`--ink`, `#141416`): Primary headline and body ink, active `.mode-pill` and language buttons, SVG sound curves, rotating About monogram seal, and full-bleed `.closing-cta` background.
- **Umber Graphite** (`--ink-2`, `#4D4942`): Lead paragraphs, descriptions, navigation links, inactive toggle thumbs, and secondary metadata on paper.
- **Warm Slate Muted** (`--ink-3`, `#68635A`): Frequency axis labels, seal interaction hint, and muted mobile table prefixes.
- **Hairline Rule** (`--rule`, `#DFDBD0`): Primary 1px divider across sections, scrolled header edge, switch rows, choice bullet lists, and table rows.
- **Strong Rule** (`--rule-strong`, `#C9C3B4`): Higher-contrast 1px hairline framing `.feel-panel`, `.choice-sheet`, `.compare-wrap`, `.walk-panel`, `.tone-box`, `.tech-details`, `.credits-list`, and `.faq-list`.

### Semantic

- **Verified Forest** (`--ok-ink`, `#166534`) on **Verified Mint** (`--ok-soft`, `#E5F3E9`): Stable release status badge (`.choice-status`) for Module v4.5 on elevated paper.

### Named Rules

**The Signal Split Rule.** Never set white text or light-paper links in raw `#FF6B35` (`--signal`). Keep `#FF6B35` strictly for geometric marks, dots, slider thumbs, and 2–3px indicator strokes, and route every filled primary button or active switch to `#CE4414` (`--signal-btn`) and every accent link or display span on paper to `#BC3C10` (`--signal-ink`) so contrast never dips below WCAG AA.

**The Seamless Paper-Blend Rule.** Never frame editorial raster illustrations inside bordered boxes or shadow cards. Render every `.editorial-art` `<figure>` with `mix-blend-mode: multiply` and `img { filter: brightness(1.055) contrast(1.06); }` so the warm paper perimeter dissolves invisibly into `--paper`, `--paper-sunk`, and `--paper-elev`.

## Typography

**Display Font:** `'Onest', system-ui, -apple-system, sans-serif` (self-hosted variable WOFF2, weights 400–800, Cyrillic + Latin). Engineered geometric sans with crisp Cyrillic proportions and tight display tracking.

**Body & UI Font:** `'Golos Text', system-ui, -apple-system, sans-serif` (self-hosted variable WOFF2, weights 400–700, Cyrillic + Latin). Warm, open-counter Russian/Latin sans used across all prose, buttons, navigation, language toggle, mode pills, release status chips, and collapsible technical notes.

**Monospace Utility Font:** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` (self-hosted variable WOFF2, weights 400–700). Available via `.mono` with `font-variant-numeric: tabular-nums` exclusively when tabular numeric alignment is required—never used decoratively on everyday labels or badges.

All three families ship locally from `docs/fonts/*.woff2` via `docs/fonts.css` with `font-display: swap` and zero external CDN requests.

### Hierarchy

- **Display (`h1`)** (`Onest`, weight 800 / live variable `wght` 560–800 via `--specimen-wght`, `clamp(2.1rem, 4.7vw, 3.9rem)` desktop and `clamp(1.85rem, 8vw, 2.3rem)` at `<=640px`, line-height `1.04`, tracking `-0.03em`, `text-wrap: balance`): Hero headline only; smoothly adjusts weight as the user drags the Stock-to-NLSound slider.
- **Headline (`h2`)** (`Onest`, weight 700, `clamp(1.65rem, 3.2vw, 2.55rem)`, line-height `1.12`, tracking `-0.03em`): Section headers leading each editorial chapter inside `.section-intro` (`max-width: 680px`).
- **Title (`h3`)** (`Onest`, weight 700, `clamp(1.14rem, 1.7vw, 1.35rem)`, line-height `1.28`, tracking `-0.02em`): Benefit items, product choice sheets, walkthrough headings (`clamp(1.3rem, 2.2vw, 1.65rem)`), and FAQ triggers (`clamp(1.06rem, 1.5vw, 1.22rem)`).
- **Lead (`.lead`)** (`Golos Text`, weight 400, `clamp(1.02rem, 1.35vw, 1.18rem)`, line-height `1.6`, measure `<=56ch`, `--ink-2`): Narrative introductions directly under `h1` and `h2`.
- **Body (`body`)** (`Golos Text`, weight 400, `17px` desktop / `16px` mobile `<=640px`, line-height `1.6`, `--ink`): Default reading copy, switch descriptions, table cells (`15px`), FAQ answers (`16px`, `max-width: 66ch`), and `.tech-details__body` (`14.5px`).
- **Mono Data (`.mono`)** (`JetBrains Mono`, weight 600, `13px`, `font-variant-numeric: tabular-nums`): Utility class reserved strictly for tabular numeric/technical figures.

### Named Rules

**The Human-Copy First Rule.** Keep all primary navigation, pills, status badges, comparison rows, and interactive switch labels in everyday `Golos Text` without monospace ornamentation or unprompted jargon; place deep hardware/system specifications cleanly inside the expandable `.tech-details` disclosure.

## Layout

The page reads as a calm sequence of full-bleed horizontal sections (`.section`) separated by 1px `--rule` top borders, alternating between `--paper` (`#F6F4EE`) and `--paper-sunk` (`#ECE9E0`), concluding in a single `--ink` closing band (`#141416`) above a `--paper-sunk` footer.

- **Container & Gutter:** Centered `.wrap` capped at `--container: 1120px` with fluid horizontal padding `--gutter: clamp(20px, 4.5vw, 48px)`. Both `html` and `body` enforce `overflow-x: clip` so sticky headers work cleanly with zero horizontal overflow.
- **Section Rhythm:** Vertical section padding scales fluidly via `clamp(56px, 7.5vw, 96px)` (`padding: clamp(22px, 4vw, 48px) 0 clamp(44px, 6vw, 72px)` for the first-viewport hero).
- **Asymmetric Two-Column Grids:** Desktop pairings stay purposefully asymmetric—`1.06fr / 0.94fr` in `.hero-grid`, `1.25fr / 0.75fr` in `.feel-stage`, `0.92fr / 1.08fr` in `.walk-grid`, `1.18fr / 0.82fr` in `.team-grid`, and `1.15fr / 0.85fr` in `.closing-grid`. Equal-weight grids (`.benefit-list`, `.choice-grid`, `.tech-details__body`) use `repeat(2, minmax(0, 1fr))`.
- **Unnested Hairline Strips:** Both `.feel-panel`, `.compare-wrap`, `.tone-box`, and `.tech-details` frame content directly on the active section ground using top and bottom `1px solid var(--rule-strong)` hairlines rather than nested boxes.

### Responsive Breakpoints

- **Tablet & Drawer Collapse (`max-width: 960px`):** Desktop `.site-nav` and `.header-cta-desktop` hide, revealing the `44×44px` `.menu-toggle` and `.mobile-drawer`. All two-column layouts (`.hero-grid`, `.feel-stage`, `.choice-grid`, `.walk-grid`, `.team-grid`, `.closing-grid`, `.tech-details__body`) stack to `1fr`, `.closing-actions` left-align, and `.hero-art` moves above the headline (`order: -1; max-width: 340px`).
- **Mobile (`max-width: 640px`):** Body drops to `16px`, sticky header compresses from `68px` to `58px`, `.hero-art` caps at `240px`, hero and closing CTAs stack full-width (`min-height: 48px`), `.benefit-list` collapses to `1fr`, `.credit-row` stacks vertically, and `.compare-table` hides `<thead>` and renders stacked rows with bold `data-label` prefixes (`12px` `Golos Text`, `--ink-3` for Module and `--signal-ink` for App).

## Elevation & Depth

This design system is almost entirely flat: visual hierarchy relies on warm archival paper tonal steps (`--paper` ↔ `--paper-sunk` ↔ `--paper-elev`), 1px hairline rules (`--rule`, `--rule-strong`), seamless multiply-blended artwork, and a single dark closing band rather than drop shadows.

### Shadow Vocabulary

- **Primary Button Rest (`btn-primary-rest`):** `0 8px 20px -12px rgba(20, 20, 22, 0.34)` — subtle grounding lift on light archival paper; explicitly stripped (`box-shadow: none`) inside `.closing-cta`.
- **Calibration Slider Thumb (`slider-thumb`):** `0 3px 10px rgba(20, 20, 22, 0.25)` — tactile separation for the `24px` `#FF6B35` range thumb over the calibration track.

### Motion Choreography & Reduced Motion

- **Easings:** Exponential deceleration (`--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`) for entrances, scroll reveals, tab fades, accordions, and hover transitions; crisp snap curve (`--ease-snap: cubic-bezier(0.2, 0.9, 0.2, 1)`) for `.toggle-btn` thumb travel.
- **Hero Entrance:** `.hero-copy` (`680ms`, `heroCopyAppear`) and `.hero-art` (`960ms`, `120ms` delay, `heroArtAppear`: `opacity: 0 → 1`, `translateY(30px) scale(0.92) → none`, `blur(4px) → 0`) animate cleanly on page open.
- **Focal Sound Feel Axis:** Dragging `#feelSlider` continuously interpolates SVG curve `#liveCurve` / `#liveArea`, shifts `#bassDot`, lights up 36 `.volume-notches`, updates plain-language readouts, and drives `--specimen-wght` (`560 → 800`, `120ms linear`), accompanied by `.feel-disclaimer` noting the exaggerated schematic curve.
- **Bidirectional Gesture-Armed Scroll Reveals:** All `[data-reveal]` blocks render visible on initial static load (zero blank captures). On the first real user gesture (`pointermove`, `wheel`, `touchstart`, `keydown`, or `scroll`), an ongoing `IntersectionObserver` animates elements entering from below (`data-from="bottom"`, `translateY(40px) scale(0.98)`) when scrolling down AND re-animates elements entering from above (`data-from="top"`, `translateY(-34px) scale(0.985)`) when scrolling back up (`720ms` opacity / `760ms` transform `var(--ease-out)`, staggered via `--d`).
- **Scroll Parallax:** Editorial illustrations tagged `data-parallax` (`18px` hero, `14px` evolution, `12px` wireless) apply gentle vertical `translate3d` drift on `requestAnimationFrame` while in viewport.
- **Interactive Micro-Motion:** `.walk-panel` fades up via `walkFade` (`380ms`); `.btn-inner` lifts `-1px` on hover and depresses `+0.5px` on active (`200ms`); `.faq-body` expands smoothly via `grid-template-rows: 0fr → 1fr` (`320ms`); `.cookie-seal-bg` spins `+90deg` per tap (`620ms`).
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):** Sets `html { scroll-behavior: auto; }`, collapses all animation and transition durations to `0.01ms !important`, forces `[data-reveal].reveal-pending` immediately to `opacity: 1; transform: none;`, and disables JS scroll parallax and reveal arming.

### Named Rules

**The Hairline Before Shadow Rule.** Never add drop shadows to editorial cards (`.choice-sheet`, `.walk-panel`), tables, illustrations, or buttons on dark bands. Establish hierarchy through tonal paper steps (`--paper` ↔ `--paper-sunk` ↔ `--paper-elev`) and `1px solid var(--rule)` / `--rule-strong` borders; reserve shadows exclusively for light-surface `.btn-primary` and the `.axis-slider` thumb.

## Shapes

Form language pairs clean rectilinear hairline strips with generous pill controls and soft large-radius editorial cards:

- **Radius Scale:** Small (`--radius-sm: 10px`) for compact tags/corners; Medium (`--radius-md: 18px`) for medium containers; Large (`--radius-lg: 24px`) for `.choice-sheet` and `.walk-panel`; Pill (`--radius-pill: 999px`) for buttons, language switcher, mode pills, release status badges, and `.toggle-btn` switches.
- **Edge-Free Editorial Strips:** `.feel-panel`, `.compare-wrap`, `.tone-box`, `.tech-details`, `.credits-list`, and `.faq-list` use `0px` corner radii bounded solely by crisp 1px horizontal hairlines.
- **Brand Monogram:** Official `108×108` SVG emblem (`rx="24"` `#141416` rounded square, `#F4F3EF` Swiss-grid `NL` letterforms, precision `#FF6B35` circle at `cx="75.5" cy="38.5" r="5.5"`).

## Components

### Buttons (`.btn`, `.btn-primary`, `.btn-ink`, `.btn-outline`, `.btn-compact`)

Pill-shaped tactile actions whose inner `.btn-inner` wrapper handles vertical hover/active travel so hit targets never shift.

- **Geometry:** `min-height: 50px` (`40px` for `.btn-compact`), `padding: 0 24px` (`0 16px` compact), `border-radius: 999px`, `1.5px` border, `Golos Text` `15.5px` weight `600`, `9px` icon-label gap.
- **Variants:** Primary (`--signal-btn` `#CE4414` fill, `#FFFFFF` text, hover `#B5390E`); Ink (`--ink` `#141416` fill, `--paper` text, hover `#2A2A30`); Outline (`--paper-elev` `#FCFBF8` fill, `--ink` text, `--rule-strong` border hovering to `--ink` border and `#FFFFFF` fill; transparent with `#4D4D58` border inside `.closing-cta`).
- **States:** Hover translates `.btn-inner` `-1px`; active depresses `+0.5px`; `:focus-visible` draws a `2.5px solid var(--signal-btn)` ring with `3px` offset.

### Sticky Hairline Header & Language Switcher (`.site-header`, `.lang-switch`, `.mobile-drawer`)

Translucent archival header (`rgba(246, 244, 238, 0.92)` with `12px` backdrop blur, transparent bottom edge tightening to `rgba(246, 244, 238, 0.97)` and `1px solid var(--rule)` on scroll) topped by a `2.5px` `--signal` scroll-progress hairline.

- **Navigation:** 5 concise plain-language anchors (`15.5px`, weight `500`, `--ink-2` → `--ink`) with left-origin `2px` `--signal` underline via `scaleX(0 → 1)` on hover and scroll-spy `.is-active`.
- **Language Switcher:** Pill-in-pill segmented toggle (`--paper-sunk` track, `1px solid var(--rule)`, `3px` padding) with `32px`-tall `Golos Text` `13px` RU/EN buttons flipping to `--ink` / `--paper` on `aria-pressed="true"`.
- **Mobile Drawer:** Smooth collapsible drawer (`max-height: 0 → 420px`, `320ms`) triggered by a `44×44px` circular `.menu-toggle` at `<=960px`.

### Interactive Sound Feel Strip (`.feel-panel`) — Signature Component

Unnested hairline-framed sound comparison demonstrating factory Android limits versus NLSound in everyday terms.

- **Anatomy:** Bounded top/bottom by `1px solid var(--rule-strong)` (`padding: clamp(22px, 3vw, 32px) 0`), pairing 2 `.mode-pill` presets (`Factory defaults` / `With NLSound`), live status caption with `9px` `#FF6B35` dot, `1.25fr / 0.75fr` `.feel-stage` combining a morphed SVG curve (`#141416` live stroke, `#A39E93` dashed factory reference, `#FF6B35` `#bassDot` ringed in `#F6F4EE`), custom `.axis-slider`, 36-bar `.volume-notches`, and 3 stacked plain-language `.feel-readout` summaries.
- **States:** Active `.mode-pill` flips to `--ink` / `--paper`; slider thumb (`24px` `#FF6B35` with `3px` `--paper` border) scales `1.12` on hover; active volume notches light in `--ink` with the top 3 highlighted in `--signal`.

### Seamless Editorial Illustrations (`.editorial-art`) — Signature Component

Five custom warm-paper illustrations (`hero-sound.jpg`, `story-bluetooth.jpg`, `story-evolution.jpg`, `story-dolby.jpg`, `story-safe.jpg`) visually grounding the hero, wireless/sound benefits, ZIP-to-App evolution, Dolby Atmos spatial tuning, and one-tap safe rollback tab without dark mockups or hard image boxes.

- **Blending & Motion:** `<figure class="editorial-art">` applies `mix-blend-mode: multiply` while `<img>` applies `filter: brightness(1.055) contrast(1.06)`, plus optional scroll-driven `data-parallax` vertical drift (`18px` / `14px` / `12px`).

### Product Choice Sheets & Human Comparison Table (`.choice-sheet`, `.choice-status`, `.compare-table`)

Side-by-side light elevated cards (`--paper-elev`, `24px` radius, `1px solid var(--rule-strong)`) comparing stable Module v4.5 and beta App v2.0 above a 6-row hairline comparison table (`.compare-wrap`).

- **Status Pills:** `Golos Text` `13px` weight `700` pills (`padding: 5px 12px`) using `--ok-soft`/`--ok-ink` for stable release and `--signal-soft`/`--signal-ink` for open testing.
- **Comparison Table:** Unboxed hairline table (`border-top/bottom: 1px solid var(--rule-strong)`) converting cleanly into stacked labeled rows at `<=640px`.

### Light-Paper App Walkthrough & Toggles (`.walk-panel`, `.toggle-btn`, `.tone-box`)

Three `.mode-pill` tabs (`Only working settings` / `Easy Dolby Atmos` / `Safe rollback`) switching elevated `.walk-panel` sheets (`24px` radius, `walkFade` `380ms`) inside the same light archival world.

- **Light-Paper Switches (`.clean-switch-row`, `.toggle-btn`):** Hairline-divided rows pairing clear everyday titles/descriptions with `50×30px` pill switches (`--paper-sunk` track and `--ink-2` `21px` thumb at rest; `--signal-btn` `#CE4414` track and `#FFFFFF` thumb translated `20px` via `--ease-snap` when `aria-checked="true"`).
- **Dolby Tone Shaper (`.tone-box`):** Hairline-bounded SVG tonal curve with 3 interactive `.mode-pill` presets (`Neutral`, `Deeper bass`, `Clearer voice`) morphing the curve and `#FF6B35` / `#141416` control dots.

### Collapsible Technical Details (`.tech-details`)

Native `<details>` progressive disclosure bounded by `1px solid var(--rule-strong)` hairlines, allowing enthusiasts to inspect exact hardware chips, `4 Hz HPF`, `DIRECT_PCM`, `77-bin Hybrid QMF PEQ`, `nlsound_engine`, and `SHA-256 Golden Stock` without cluttering the main narrative.

- **Anatomy & States:** `Onest` `17px` bold `<summary>` with a `32px` circular `+` icon rotating `45deg` into `--ink` / `--paper` on `[open]`, revealing a 2-column `.tech-details__body` grid (`1fr` at `<=960px`).

### FAQ Accordion & Rotating Monogram Seal (`.faq-item`, `.cookie-seal-btn`)

- **FAQ Accordion:** Hairline-divided `max-width: 820px` list with `22px 0` `Onest` triggers, `32px` rotating `+` icons (`45deg` → `--ink`), and smooth `grid-template-rows` expansion (`320ms`).
- **Monogram Seal:** `132×132px` interactive scalloped `#141416` seal with white/orange `NL` monogram rotating `+90deg` per click (`620ms var(--ease-out)`), accompanied by a `13.5px` `Golos Text` `--ink-3` `.seal-hint`.

## Do's and Don'ts

### Do:
- **Do** preserve the warm archival studio paper ground (`#F6F4EE`) with recessed linen (`#ECE9E0`), elevated sheets (`#FCFBF8`), and 1px hairline dividers (`#DFDBD0`, `#C9C3B4`) across all editorial sections.
- **Do** integrate editorial raster illustrations exclusively via `.editorial-art` (`mix-blend-mode: multiply` + `img { filter: brightness(1.055) contrast(1.06); }`) so artwork blends seamlessly into paper with zero box borders.
- **Do** use `--signal-btn` (`#CE4414`) for primary button fills and active `.toggle-btn` switches, `--signal-ink` (`#BC3C10`) for accent text/links on paper, and reserve `--signal` (`#FF6B35`) strictly for marks, graph pins, slider thumbs, and active indicators.
- **Do** write primary copy, switches, status pills, and comparison rows in clear everyday `Golos Text`, keeping deep audio/Linux engineering terms inside the collapsible `.tech-details` `<details>` disclosure.
- **Do** render all content visible on initial static load, arm scroll reveals only on real user gesture (`[data-reveal].reveal-pending` → `.is-shown`), keep parallax GPU-composited (`translate3d`), and honor `@media (prefers-reduced-motion: reduce)`.
- **Do** stay honest about open-source positioning and App v2.0 telemetry (transparent and toggleable in settings—never claim "zero telemetry" or fabricate lab metrics).

### Don't:
- **Don't** reintroduce dark CSS bento phone mockups, `--app-*` dark theme palettes, dark-neon gradients, or generic SaaS icon-box grids onto the archival paper canvas.
- **Don't** apply raw `#FF6B35` (`--signal`) as text on `#F6F4EE` / `#FCFBF8` paper or as a button background behind white text (fails WCAG AA contrast).
- **Don't** add drop shadows (`box-shadow`) to `.choice-sheet` cards, `.walk-panel` containers, `.editorial-art` figures, or primary buttons inside `.closing-cta`.
- **Don't** use `JetBrains Mono` decoratively on navigation, language toggles, release chips, or everyday switch labels.
- **Don't** load external font CDNs when local self-hosted `Onest`, `Golos Text`, and `JetBrains Mono` WOFF2 subsets already ship in `docs/fonts/`.
- **Don't** hide below-the-fold sections at `opacity: 0` before user interaction or break `overflow-x: clip` mobile ergonomics at `<=640px`.
