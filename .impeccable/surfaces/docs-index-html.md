---
version: 1
slug: "docs-index-html"
primary_target: "docs/index.html"
related_targets: []
---

# Surface Brief: NLSound Landing Page (`docs/index.html`)

## Scope & Mode

- **Primary target:** `docs/index.html` (with modular `docs/styles.css`, `docs/app.js`, and local assets in `docs/`)
- **Mode:** Persuade
- **Audience:** Rooted Android audio enthusiasts and modders arriving mostly on mobile from Telegram, GitHub, and forums.
- **Job:** Understand what the NLSound Team builds, compare Stock Android vs Module v4.5 vs App v2.0 honestly, explore the real NLSound App v2.0 UI, and either download stable Module v4.5 or join Telegram for App v2.0 beta testing.
- **Proof:** Live interactive signal-path calibration specimen in the first viewport, interactive multi-tab replica of actual NLSound App v2.0 Compose screens (Overview, Sound Tuning, Dolby DAX3 77-bin QMF EQ & Stage Radar, Live Diagnostics, Recovery Center), verifiable architectural comparison table, and real module/app specs straight from source code.
- **Constraints:** Pure static HTML/CSS/JS in `docs/` for GitHub Pages; RU (default) + EN toggle; zero fabricated metrics or testimonials; official links (`Briclyaz/NLSound_module_QCom`, `Briclyaz/NLSound-app`, `@nlsound_updates`, `@nlsound_support`, `pohorg43/daxtune` GPL-3.0); mobile-first with smooth hardware-accelerated animations and `prefers-reduced-motion`.

## Direction contract

- **THESIS:** Treats NLSound's landing page like a Swiss acoustic foundry specimen sheet where a real interactive signal-path calibration axis proves the engineering immediately, refusing the dark-neon AI-slop "cyber chassis" template and generic SaaS icon grids.
- **OWN-WORLD:** Warm archival studio paper (`#F6F4EE`), recessed linen surface (`#ECE9E0`), obsidian graphite ink (`#141416`), hairline measurement rules (`#DFDBD0`), exact Signal Orange (`#FF6B35`) from the official `NL` monogram dot, paired with crisp high-contrast dark `NLSound-app` (`#0B0B0F` / `#1C1C23` / `#FFB2B8` / `#7ADCF0`) device inlays; `Onest` tight display, `Golos Text` body, `JetBrains Mono` strictly for tabular Hz/dB/SHA-256 readouts.
- **STORY:** Visitor immediately feels the difference between OEM-restricted Android and NLSound via the live specimen axis, inspects how the audio pipeline works, clicks through real NLSound App v2.0 screens, sees an honest side-by-side comparison of Module v4.5 vs App v2.0, meets the open-source team + DaxTune credit, and downloads Module v4.5 or joins Telegram for App v2.0 beta.
- **FIRST VIEWPORT:** Clean hairline header (`NL` SVG monogram, 5 concise section links, RU/EN toggle, Telegram CTA), asymmetric 2-column specimen stage on desktop (stacking cleanly on mobile): oversized `Onest` headline, live interactive Stock-to-NLSound calibration slider driving real SVG frequency/dynamic response + tabular readouts (`HPF 4 Hz`, `100 steps`, `DIRECT_PCM`), dual CTAs (`Download Module v4.5` + `App v2.0 Beta in Telegram`), opposite an interactive dark `NLSound-app` v2.0 phone frame above a 4-column hairline factual strip.
- **FORM:** Interactive Acoustic Specimen (`variable-font-specimen` winning challenger, fused to NLSound), seed:28a68f7305fd09a1.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance".

## Motion Thesis

- **Focal moment:** The first-viewport interactive Stock → NLSound calibration axis continuously morphs the live acoustic response SVG curve (sub-bass 25 Hz rolloff opening flat down to 4 Hz, DRC peak compression releasing, volume notches expanding from 15 to 100) and updates variable display weight / tabular readouts in real time, mirrored by the live interactive `NLSound-app` screen switcher with spring-like clip/fade continuity.
- **Continuity:** Smooth tab transitions inside the interactive NLSound App v2.0 simulator (Overview / Dolby 77-bin QMF EQ / Stage Radar / Live Diagnostics / Safety Center), seamless RU/EN copy cross-fade, and scroll-linked signal pulse traveling down the Android audio pipeline diagram.
- **Feedback:** Tactile detent feedback on the calibration slider, interactive toggles inside the app preview, collapsible FAQ accordions, and crisp button press transitions (`120–180ms` exponential ease-out).
- **Budget:** GPU-composited `transform`, `opacity`, `clip-path`, and SVG path morphing only; all content visible by default without JS dependency; nonessential loops pause offscreen via `IntersectionObserver`; full `prefers-reduced-motion` path snapping cleanly without erasing feedback.
