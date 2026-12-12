# MECF — Design System

Vite + React + TypeScript, Tailwind v4. This file is the record of decisions, so later
passes stay consistent. The site went through three palette passes: an initial dark
"Chamber Dark" duotone (dark anechoic-chamber backdrops behind the hero, simulator, and
PCB journey, alternating with light "Daylight Lab" sections), a middle pass that unified
everything onto a single light "Cleanroom / Braun precision" canvas with a placeholder
rust/teal accent pair, and a final pass that replaced the placeholder accents with the
**actual MECF logo's colors** once the real logo image was supplied. The `--mecf-chamber*`
and `--mecf-emerald*` CSS variable names are holdovers from the first two passes — they now
hold the real brand's navy/green values, kept as names only because every signature
component already references them.

## Brief

- **Subject:** MECF (MCCIA Electronic Cluster Foundation) — a Section 8 non-profit SPV
  operating a MeitY-approved Common Facility Centre (CFC) at MIDC Bhosari, Pune: EMI/EMC,
  safety, IP and reliability testing for Indian electronics manufacturers.
- **Audience:** hardware OEMs/ODMs, R&D teams, automotive/EV and defense engineering teams,
  MSMEs and startups deciding where to get compliance testing done; secondarily MCCIA
  members checking subsidy eligibility.
- **Job of the site:** get visitors to request a testing quote or book a facility visit,
  and establish credibility as a government-backed, NABL-accredited, TÜV Rheinland-operated
  facility (not a startup lab).
- **Constraints:** real content already exists (facility specs, partner list, governance,
  compliance standards) — this is not a placeholder portfolio. Many visitors are on
  MSME/office hardware, so motion must degrade gracefully, not require a high-end GPU.

## Concept Card

```
Idea:        The site is a circuit board's own journey through the facility: it is designed,
             built, stressed, tested for interference, and certified, in that order.
Metaphor:    A PCB moving through five real operating-partner stages (3D Engineering Ansys
             simulation -> Cyronics pre-compliance -> TÜV Rheinland 10m chamber -> MECF
             climatic/vibration labs -> NABL certification).
Signature:   "Journey of a Board" — a vector PCB in a sticky side panel (CSS `lg:sticky`, no
             scroll-jacking) that redraws its copper traces and pulses EM field rings as a
             vernier-scale stage scrubber advances through the 5 real stages
             (JourneyOfBoardSection.tsx).
Emotion:     Precise, technical, credible — a lab instrument, not a startup pitch deck.
Motion verb: "probe and read out" — a field-line cursor bends around hero text, telemetry
             readouts update live, traces draw themselves in; nothing bounces or wobbles.
Screenshot:  The vernier stage scrubber mid-transition beside the PCB's field-ring overlay
             and the "EMI / EMC Chamber Validation" stage copy.
```

**Anchor:** the facility's actual service sequence — design/simulation -> SMT/prototype ->
test & measurement -> EMI/EMC chamber -> NABL certification — is a real, specific fact about
MECF (it is literally the order a client's board moves through the building). Swapping in a
different subject (a law firm, a bakery) breaks the concept immediately: portability is low,
which is what we want.

**Territories used:** the material of the profession (PCB fabrication/testing, territory 2)
and how they work / process metaphor (the facility's actual workflow, territory 4).

**Why this concept over alternatives considered in the prior pass's research:** a literal
3D/WebGL exploded hero (territory 2, pure material) scored well on originality but poorly on
feasibility-without-risk for this audience (device/perf constraints); a floor-plan-only
interactive explorer (territory 4, process) was too shallow to carry the whole site alone. The
built concept absorbs both as secondary moments (the exploded PCB as the signature, the floor
plan as a supporting interaction) rather than competing concepts.

## System

- **Palette** (`src/index.css` `:root` — a single light "Cleanroom / Braun precision" canvas;
  `--mecf-emerald*`/`--mecf-chamber*` are legacy names from earlier passes, not color
  descriptions — these are the real MECF logo's colors, not a placeholder choice):
  - `--mecf-ink: #0F1E36` (ground text / headings — logo navy, darkened for contrast)
  - `--mecf-muted: #667085` (body / secondary)
  - `--mecf-emerald: #1E3A63` (CTA / active state — logo navy, exact)
  - `--mecf-emerald-dark: #132642`
  - `--mecf-amber: #C89446` (secondary accent — copper/circuit motif, used sparingly; distinct
    from the logo's saffron, which is applied as a literal hex, see below)
  - `--mecf-stone` / `--mecf-surface: #F7F9FC` (neutral ground) · `--mecf-border: #DCE3EC`
    (hairlines)
  - `--mecf-chamber*`: alias the same light values (`#FFFFFF`/`#F7F9FC`/`#0F1E36` text) — the
    signature moments (hero, simulator, PCB journey) read these tokens but no longer sit on a
    dark backdrop.
  - `--mecf-cyan: #009B4D` (logo green — pass/compliant/live-status accent, despite the name)
  - Logo saffron `#E67E22` is applied as a literal hex (not a CSS variable) in
    `FieldLineCursor.tsx` (cursor probe lines) and `MecfMonogram.tsx` (left-side PCB traces);
    the monogram's right-side traces use the green above.
- **Type:** Archivo (display + body, variable axis `wght@100..900`) + JetBrains Mono for
  specs/labels/numerals. Display sizes use `clamp()` fluid scale; mono is used only for data
  (frequencies, tonnage, phone numbers, coordinates), never for body copy.
- **Grid & rhythm:** `max-w-7xl` content column, generous `py-20`–`py-36` section rhythm.
- **Shape:** soft rounded corners (`rounded-lg`/`rounded-xl`/`rounded-2xl`) on cards, photo
  frames, and telemetry panels.
- **Motion language:** per-component `requestAnimationFrame` + GPU-only `transform`/`opacity`
  (no shared GSAP timeline driving content components — see Engine below). Reduced motion and
  touch both degrade to a static, fully visible state with no JS-level fallback branch needed
  where CSS `position: sticky` is used.
- **Signature moments:**
  - `FieldLineCursor.tsx` — pointer-tracked field-line probe grid in the hero; returns `null`
    on touch or reduced motion.
  - `EmcSpectrumSimulator.tsx` — interactive 9 kHz–40 GHz spectrum analyzer with a stepped
    CISPR-style limit line, named illustrative peaks, Filter On/Off, and a mandatory
    "Illustrative simulation — not real chamber test data" badge.
  - `JourneyOfBoardSection.tsx` — see Concept Card; CSS `lg:sticky` + `IntersectionObserver`,
    vernier-scale stage scrubber, `trace-draw`/`field-pulse` CSS keyframe animations.
  - `IndustryMatrix.tsx` — 10-sector standards selector with a live compliance-path dossier
    panel, replacing a flat 10-card grid.
  - `ScrollWaveformIndicator.tsx` — fixed oscilloscope-style scroll-progress readout.
  - `MecfMonogram.tsx` — the actual MECF emblem (navy pillar/ring/horizon arc, flanked by
    three ascending saffron PCB traces on the left and three green on the right), rebuilt to
    match the real logo image once supplied; `ink`/`light` variants, replacing the original
    raster logo in the Navbar and footer.
  - Magnetic-hover CTA and live facility-status line (coordinates, chamber status) in
    `Navbar.tsx`.
- **RISE/FORCE lab template** (`ServicesPage.tsx`, the page hosting the four testing
  verticals): each vertical opens with a risk-first "what skipping this test costs" callout,
  keeps its real facility photo, and closes with a named lab-expert contact card sourced from
  `OPERATIONS_TEAM` (real people, no fabricated names); a numbered 01–04 "Why MECF" strip sits
  once near the top; a "find problems early" pre-compliance callout appears only on the
  Cyronics/Test & Measurement vertical.

## Engine

This is an infrastructure/compliance site for a non-profit, not a portfolio or launch
microsite — theatre is scaled down accordingly:

- `src/engine/env.ts` — reduced-motion/touch helpers (`prefersReducedMotion()`, `isTouch()`,
  `isMobile()`), shared `ease` vocabulary. Used directly by content components
  (`FieldLineCursor`, `JourneyOfBoardSection`, `ScrollWaveformIndicator`, the Navbar's
  magnetic-hover hook) rather than through a shared animation timeline.
- `src/engine/scroll.ts` — Lenis smooth-scroll on the GSAP ticker, plus `resetScroll()` /
  `refreshScroll()` called from `App.tsx` on page navigation.
- `src/engine/transition.ts` — the curtain wipe between pages (`playLeave()`/`playEnter()`),
  the only remaining GSAP/ScrollTrigger usage outside the engine files themselves; no content
  component is GSAP-pinned anymore (`JourneyOfBoardSection` moved from a 400vh GSAP pin to
  CSS `lg:sticky` + `IntersectionObserver`, which needs no separate touch/reduced-motion
  fallback branch).
- **Deliberately not built:** loader (first paint is fast static content), WebGL (the PCB
  visual and field-line cursor achieve the same idea in SVG/CSS, cheaper on MSME-office
  hardware), custom cursor (this audience is task-focused; the native cursor stays visible).
- **Reduced motion / touch:** every pointer- or scroll-driven component (`FieldLineCursor`,
  the Navbar magnetic-hover hook, `ScrollWaveformIndicator`) returns `null` or a static state
  under `prefersReducedMotion()`/`isTouch()`; Lenis itself does not initialize under reduced
  motion (native scroll only).

## Removed

These components were built during earlier passes, then superseded and unmounted; they have
since been deleted along with the files: `TunnelFlight.tsx` (hero flight, superseded by the
`FieldLineCursor` hero), `TypeLedHeadline.tsx`, `MediaAndPressSection.tsx`,
`InteractiveLabExplorer.tsx`, `ParallaxFacilityTour.tsx`, `ScrollInstrumentRail.tsx`
(superseded by `ScrollWaveformIndicator.tsx`).

## Known gaps

No automated axe/Playwright pipeline is wired into this project; no custom favicon
(`/favicon.ico` 404s); no page-transition coverage for direct hash-URL navigation (only
click-through nav triggers the curtain + scroll reset).
