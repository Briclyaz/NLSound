# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS, and vanilla JavaScript with local assets served directly from `docs/` via GitHub Pages (zero build pipeline).

## Users

- **Primary:** Rooted Android users and audio enthusiasts (Magisk, KernelSU, APatch) who want to remove stock OEM audio restrictions (15-step volume, DRC/limiters, 25 Hz HPF cutoff, forced AudioFlinger resampling, low Bluetooth bitrate) and understand whether to flash the stable NLSound v4.5 module now while waiting for the upcoming NLSound App v2.0 (currently in closed beta, releasing very soon).
- **Secondary:** Existing NLSound module users and DaxTune / Dolby Atmos modders evaluating the migration from flashable ZIP scripts to the unified hardware-aware NLSound App v2.0.

## Product Purpose

The NLSound landing page (`https://briclyaz.github.io/NLSound/`) is the public home of the NLSound Team. It explains plainly what the team builds, what the proven NLSound v4.5 root module does today, how the next-generation NLSound App v2.0 (in active development/beta) evolves the module into a hardware-aware System Audio + Dolby Atmos DAX3 studio, and what concrete architectural differences separate the two.

Success means a visitor — especially on a mobile phone — grasps the real hardware mechanisms in under a minute without marketing hype, sees honest side-by-side differences between Stock Android, Module v4.5, and App v2.0, explores the real interface of NLSound App v2.0, and either downloads the latest stable module release on GitHub or joins Telegram for app beta builds and community support.

## Positioning

- **Non-commercial, open-source engineering (GNU GPL-3.0):** Zero ads, zero paywalls, zero placebo tweaks — built by an independent team for Android users who care about clean sound. Telemetry in App v2.0 is transparent and toggleable in settings (never claim "zero telemetry").
- **Honest evolution from scriptable module to live hardware-aware studio:** Instead of pretending the legacy flashable ZIP is obsolete or hiding that the App is in beta, the site clearly presents both: Module v4.5 works today on Android 9–15+ with zero background apps, while App v2.0 (Android 12+, arm64-v8a) replaces static ZIP guessing with live codec/SmartPA/ELF scanning, exact unified diff preview, integrated Dolby Atmos DAX3 (DaxTune), live AudioFlinger/ALSA/`param.tee` verification, and SHA-256 Golden Stock recovery.
- **Verifiable signal-path transparency:** Every feature claimed on the site maps directly to real mechanisms in the module scripts and Kotlin app codebase (`DIRECT_PCM`, 4 Hz HPF, DRC/compander bypass, `tinymix`, 77-bin Hybrid QMF PEQ, `nlsound_engine`, Bootloop Guard, Integrity Guard).

## Operating Context

- Hosted on GitHub Pages at `https://briclyaz.github.io/NLSound/` from the `docs/` folder of `F:\Projects\CODING\NLSound`.
- Majority of visitors arrive from Telegram channels (`@nlsound_updates`, `@nlsound_support`), GitHub repositories, 4PDA/XDA forums, and mobile browsers on Android phones.
- Bilingual Russian (`ru`, default) and English (`en`) experience with instant client-side language switching and persisted preference.
- Primary CTAs reflect current release status: download the latest stable NLSound Module release (`Briclyaz/NLSound_module_QCom/releases/latest`) and join Telegram (`@nlsound_updates` / `@nlsound_support`) for NLSound App v2.0 beta testing, plus direct links to `Briclyaz/NLSound-app` on GitHub.

## Capabilities and Constraints

- **NLSound Module v4.5 (Stable, Android 9–15+, Magisk / KernelSU / APatch):**
  - Interactive Volume-Key installer (`VOL+`/`VOL-`) with 1-click profile restore on update.
  - 30 / 50 / 100 media volume steps, hardware RX/TX digital gain, 4 Hz headphone HPF, Direct PCM routing, custom PCM bit depth & sample rate, DRC/softclip/battery-throttling removal, Bluetooth SBC HD Dual Channel / aptX Adaptive / Absolute Volume disable, OEM effects cleanup & Dolby DAX profile tuning, and bus-scanned SmartPA/DAC hardware presets (Cirrus Logic CS35L41, TI TAS25xx, NXP TFA98xx, Awinic AW88xx, Maxim MAX98373, Qualcomm WSA/WCD, ESS Sabre, AKM) for Xiaomi/POCO/Redmi, OnePlus, Realme, Google Pixel, Samsung, Sony, plus adaptive fallback.
  - Zero background services, compatible with Magic Mount, KernelSU OverlayFS, Mountify, AML, ViPER4Android, and JamesDSP.
- **NLSound App v2.0 (Closed Beta, releasing very soon; Android 12+ / minSdk 31, targetSdk 36, arm64-v8a):**
  - Unified UID-0 Pure-Kotlin Binder root service managing one companion overlay (`/data/adb/modules/nlsound_engine`) — eliminating module wars.
  - Zero-hardcoding live hardware scan (codecs, SmartPA amps, ALSA `tinymix`, vendor audio XMLs, ACDB binaries via rate-limit-free GitHub CDN, vendor Dolby ELF verification separating real hooks from placebo props).
  - Full integrated Dolby Atmos DAX3 studio (with GNU GPL-3.0 co-developer attribution to DaxTune / `pohorg43/daxtune`): real-time AudioEffect preview, 20-band GEQ, 77-bin Hybrid QMF Complex EQ (10-band PEQ, freehand draw, AutoEQ/EqualizerAPO import, phase/delay alignment), Bass Enhancer, Virtual Bass, MBDRC, Dynamics, Stage Radar, Sibilance Suppressor, Speaker Regulator (Expert Mode), Quick Toggles, JSON presets.
  - Live Signal Diagnostics (bit-perfect vs resampling pipeline, AudioFlinger alignment, ALSA/USB streams, BT A2DP, `tinymix`, Dolby `param.tee` capture, ZIP support packs).
  - Safety Center: unified diff preview before apply, SHA-256 Golden Stock & Dolby OEM backups, Room transaction audit timeline with undo/restore, one-tap clean rebuild, Bootloop Guard watchdog, Integrity Guard (tamper detection, AML merge handling, OTA rebase), and conservative caps with explicit Expert Mode opt-in.
  - Native Quick Settings tiles (NLSound, USB DAC Mic fix, Dolby Atmos) and EN/RU/ZH-CN localization.
- **Technical constraints:**
  - Single-page static site in `docs/` (zero build tools required for GitHub Pages; clean modular CSS/JS files allowed inside `docs/`).
  - Mobile-first responsiveness with zero horizontal overflow and rich, smooth, hardware-accelerated animations respecting `prefers-reduced-motion`.
  - No fabricated benchmarks (such as invented THD percentages), no fake testimonials, no invented download counts or press quotes.
- **Domain terminology:** `NLSound`, `nlsound_engine`, `Direct PCM`, `HPF 4 Hz`, `DRC`, `AudioFlinger`, `ALSA / tinymix`, `SmartPA`, `ACDB`, `Dolby Atmos DAX3`, `77-bin QMF`, `DaxTune`, `param.tee`, `Golden Stock`, `Bootloop Guard`, `Integrity Guard`, `Expert Mode`, `Magisk / KernelSU / APatch`.

## Brand Commitments

- **Name & emblem:** `NLSound` / `NLSound Team`. Official architectural Swiss-grid `NL` monogram with precision orange dot (`#FF6B35` / Signal Orange) from `NLSound-app` (`ic_launcher_foreground.xml` / `NLMonogramLogo.kt`).
- **Official links:**
  - Module GitHub: `https://github.com/Briclyaz/NLSound_module_QCom` (Releases: `https://github.com/Briclyaz/NLSound_module_QCom/releases/latest`)
  - App GitHub: `https://github.com/Briclyaz/NLSound-app`
  - Telegram Updates: `https://t.me/nlsound_updates`
  - Telegram Support & Beta Community: `https://t.me/nlsound_support`
  - DaxTune Co-Developer Attribution: `https://github.com/pohorg43/daxtune` (GNU GPL-3.0)
- **Voice:** Warm, human, everyday Russian & English first — explain what actually changes for the listener (deeper bass, smoother volume, louder/cleaner Bluetooth, safe 1-tap restore) without dumping dense audio/Linux jargon or anglicisms into the main reading flow. Technical details remain available cleanly in an optional expandable section for enthusiasts.
- **Craft reference:** `https://uzorchiki.app/` sets the craft bar for seamless narrative pacing, mobile-first ergonomics, human clarity, and proving the product through real visual demonstrations rather than generic marketing cards (craft bar only, not visual world).

## Evidence on Hand

- Module repository at `F:\Projects\CODING\NLSound` (`README.md`, `README_RU.md`, `module.prop`, `action.sh`, `common/install.sh`, `common/functions.sh`).
- App repository at `F:\Projects\CODING\NLSound-app` (`PRODUCT.md`, `ic_launcher_foreground.xml`, `NLMonogramLogo.kt`, full Material 3 Expressive Compose screens for Overview, System Audio, Dolby Atmos DAX3, Diagnostics, Recovery Center, Settings, and About).
- Interactive UI previews of `NLSound-app` screens authored faithfully from the actual Kotlin/Compose source code (labeled as interactive UI previews, never faking live device telemetry).
- **Do not fabricate:** User testimonials, star/download numbers, measured THD/SNR lab numbers not present in repo, or unreleased store links (Play Store / F-Droid).

## Product Principles

1. **Engineering truth over placebo marketing:** Every claim on the page maps to real module scripts or app code; never invent lab specs or buzzwords.
2. **Seamless narrative, mobile-first:** Guide the visitor naturally from problem to mechanism to product choice to action, with zero layout breaks on phones.
3. **Show the real interface and mechanism:** Demonstrate how NLSound works — signal path, diff-before-apply, 77-bin QMF EQ, live diagnostics — through tactile, interactive UI previews rather than stock icons and vague blurbs.
4. **Honest coexistence of Module v4.5 and App v2.0:** Respect users on Android 9–11 or minimal setups who want the stable ZIP today while clearly presenting the v2.0 App beta roadmap.
5. **Motion with acoustic purpose:** Use fluid, choreographed scroll reveals, transitions, and interactive micro-responses that clarify state and hierarchy without lag or visual clutter.

## Accessibility & Inclusion

- Bilingual Russian (`ru`) and English (`en`) content with semantic HTML landmarks, keyboard-navigable interactive controls, proper contrast ratios, and full `prefers-reduced-motion` support.
