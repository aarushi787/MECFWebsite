# MECF Website — Master Plan & UI Design

A working plan for the MCCIA Electronic Cluster Foundation (MECF) website: what it's
for, how it's structured, what it looks like today, and the specific moves that would
take it from "well-built institutional site" to genuinely award-caliber (Awwwards /
FWA tier). This supersedes the narrative in `DESIGN.md`, which describes an earlier
dark "circuit board journey" concept that has since been replaced site-wide by the
light architectural system described below — treat this file as current, `DESIGN.md`
as historical record of how we got here.

---

## 1. What this site is for

**Subject.** MECF is a Section 8 non-profit SPV running a MeitY-approved Common
Facility Centre (CFC) at MIDC Bhosari, Pune — shared electronics testing
infrastructure (EMI/EMC, environmental, mechanical, simulation) that would otherwise
mean a multi-month overseas lab queue for Indian manufacturers.

**Primary visitor jobs, in priority order:**
1. An engineer or compliance manager at an OEM/ODM, automotive/EV supplier, defense
   contractor, MSME or startup — needs to know *can this facility test my product, to
   what standard, and how do I book it* — fast, with real numbers.
2. An MCCIA member or government stakeholder — needs to confirm legitimacy,
   accreditation and governance.
3. A partner or prospective partner (TÜV Rheinland tier) — needs to see the
   consortium structure.

**The site's one job:** convert #1 into an enquiry or a booked slot, in as few clicks
as possible, without ever overstating what's verified. Every other goal is
secondary to that.

**Non-negotiable constraints:**
- No invented specs, accreditations, partners, numbers or quotes. Every claim traces
  to `src/data/konkData.ts` or a named, verifiable source.
- Real facility photography only — no stock "generic AI lab" imagery passed off as
  MECF's own equipment.
- Degrades gracefully on ordinary MSME-office hardware, not just high-end devices.

---

## 2. Information architecture

Eight pages today, one hash-routed SPA (`App.tsx` + `src/pages/*.tsx`), no
server-side routing:

| Route | Page | Job |
|---|---|---|
| `#home` | `HomePage.tsx` | Convert cold visitors — hero + full lifecycle overview + consortium + CTA |
| `#services` | `ServicesPage.tsx` | The facility catalogue — 4 engineering stages, comparison matrix, booking |
| `#compliance` | `CompliancePage.tsx` | Standards & accreditation reference |
| `#about` | `AboutPage.tsx` | Institutional mandate, governance, board, operations team |
| `#operating-partners` | `OperatingPartnersPage.tsx` | Consortium deep-dive (TÜV, Cyronics, 3D Engineering, MCCIA, MeitY) |
| `#origin` | `OriginPage.tsx` | Founding story / history |
| `#contact` | `ContactPage.tsx` | Booking form, direct channels, map |
| (linked from Compliance) | `EmcEmiDatasheetPage.tsx` | Deep technical reference for EMC/EMI specs |

This structure is sound and shouldn't change. The opportunity isn't in adding pages —
it's in **density and differentiation within them** (see §5).

---

## 3. Current visual system (as-built, this is the real source of truth)

Palette, in `src/index.css` — a single light "architectural blueprint" canvas,
shared by every page now (Home, Services, Operating Partners, About, Contact):

```
--mecf-ink:              #0B162C   primary text / headings
--mecf-muted:            #475569   secondary text
--mecf-blueprint-bg:     #F8FAFC   page background
--mecf-blueprint-warm:   #F5F3EA   alternating warm section surface
--mecf-blueprint-border: #CBD5E1   hairlines
--mecf-blueprint-active: #0B162C   primary action / accent
--mecf-emerald:          #1E3A63   legacy name, logo navy
--mecf-cyan:             #477B60   logo green, pass/accredited accent
--mecf-amber:            #D88A45   copper/circuit secondary accent
--mecf-obsidian:         #0B1120   the one deliberately dark surface (Partners spotlight)
```

- **Type:** Manrope (display) + Inter (body) + IBM Plex Mono (genuinely technical
  content only — specs, frequencies, phone numbers, table data; *not* decorative
  labels, see §5.1).
- **Shape language:** `.blueprint-grid` (hairline grid backdrop) is the sitewide
  structural motif. `.corner-cut` (notched clip-path) is now scoped to Operating
  Partners only — its own distinct "Precision Industrial & Deep-Tech" treatment,
  not a sitewide default. `.freq-sweep` is a single amber frequency-sweep hairline
  signature device, used once per page rather than tiled.
- **Motion:** GSAP + Lenis smooth scroll, `useReveal`/`useStaggerReveal` scroll
  reveals, `prefers-reduced-motion` respected throughout, no scroll-jacking.
- **Components:** hand-built Tailwind throughout. `@astryxdesign/core` was trialed
  on one section of Services and then fully reverted (see §5 #10) — the cost
  (+414 kB CSS / +170 kB JS for 4 cards) wasn't justified with no further expansion
  planned.
- **The one dark surface:** `--mecf-obsidian` now does double duty, deliberately —
  the Operating Partners spotlight panel, and the EMC spectrum simulator's plotting
  surface (its own "professional instrument" moment). Nowhere else.

---

## 4. Content inventory already available (use these, don't invent)

From `src/data/konkData.ts` — this is the material a design has to work *with*:

- **Chamber specs:** 10m semi-anechoic chamber, 9 kHz – 40 GHz, 3,000 kg turntable
- **Environmental:** −70°C to +180°C, 10–98% RH, IPX1–IPX8 / IP5X-IP6X
- **Vibration:** 3.5-ton electrodynamic shaker, 5 Hz – 3000 Hz
- **Accreditation:** NABL ISO/IEC 17025, BIS CRS, CE, FCC, CISPR, IEC, MIL-STD
- **Partners:** TÜV Rheinland India (TIC/EMC/environmental), Cyronics Instruments
  (T&M/pre-compliance), 3D Engineering Automation (CAE/simulation), MCCIA, MeitY &
  Govt. of Maharashtra
- **Governance:** 12-member Executive Board, 4-member Executive Committee, 3-person
  Operations team (named, with real contact details)
- **10 industry sectors served**, each with applicable standards
- **Real photography:** `anechoic-chamber.jpg`, `environmental-chambers.jpg`,
  `smt-line.jpg`, `mecf-building-exterior.jpg`, plus board/team portraits

This inventory is unusually rich for an institutional site — most of the
"award-winning" opportunity below is about **surfacing this material better**, not
inventing new content.

---

## 5. Where the design is left on the table — ranked ideas

These are concrete, prioritized moves, each scoped to specific files. All ten items
below are now implemented.

### Done
1. ✅ Removed uppercase-tracked mono labels sitewide (the single biggest "generated
   template" tell) — mono now reserved for genuinely technical data.
2. ✅ Home hero rebuilt as a full-bleed scene: the real anechoic chamber photo *is*
   the hero, not a bordered card beside the headline.
3. ✅ Added `.freq-sweep`, a signature frequency-sweep hairline, as the one
   recurring device replacing the repeated grid-backdrop copy-paste.
4. ✅ Each of the four Services stages now has its own material signature
   (`StageSignature` in `ServicesPage.tsx`): a PCB copper-trace line for Design, an
   oscilloscope trace for Pre-Compliance/RF, a real −70°C→+180°C temperature-gradient
   bar for Environmental, and the `.freq-sweep` device (9 kHz–40 GHz) for EMC.
5. ✅ The EMC spectrum simulator (`EmcSpectrumSimulator.tsx`) was retheme'd onto a
   dark `--mecf-obsidian` plotting surface — the site's one other deliberate dark
   surface alongside Operating Partners' spotlight — with tabular-nums readouts
   throughout, and **wired into the Services EMC stage section** (it was previously
   built but never rendered anywhere). "Book bench time" routes to Contact with the
   chamber pre-selected and the full diagnostic reading pre-filled.
6. ✅ `.corner-cut` retired as a sitewide default; it now appears only on Operating
   Partners' own card grid, kept there as that page's distinct signature treatment.
   Every other page uses a plain hairline border.
7. ✅ Compliance's standards list is now a real `<table>` (code, scope, applicable
   test, turnaround, facility, action) instead of a card grid — genuine reference
   documentation, with mono reserved for the tabular technical data.
8. ✅ Re-audited for "one real moment per page" rather than six identical hero
   patterns: Home (full-bleed chamber scene), Services (the dark EMC chart),
   Operating Partners (obsidian spotlight) each have a distinct visual anchor.
   About, Compliance and Contact were deliberately **left without an added photo
   moment** — About's bordered, formal hero/stakeholder photography was an
   explicit, already-approved choice to read as more institutional than Home's
   immersive style; Compliance's moment is its own reference table (#7); Contact's
   is the working embedded map and live form. Forcing a decorative image onto
   either would be the kind of "moment" this very principle warns against.
9. ✅ Executive Board grid (`AboutPage.tsx`) rebuilt as a denser, hairline-divided
   masthead grid (up to 6 columns), with the seat number as a large muted mono
   numeral above the portrait rather than a corner badge.
10. ✅ Astryx reverted. The trial on 4 Services tiles cost +414 kB CSS / +170 kB JS;
    with no further expansion planned, the hand-built Tailwind system — which does
    all the actual design work on this site — was kept instead.

### Smaller polish, do alongside the above
- Standardize all phone/chamber numbers to `tabular-nums` wherever they appear
  (temperature ranges, frequencies, turnaround figures).
- Audit remaining `rounded-full` pill usage — keep only where it's a real status
  indicator (live/accredited dot), not decoration.
- Confirm every image has a meaningful, specific `alt` (not just the filename
  reworded) — most already do; spot-check `FacilityShowcase.tsx`.

---

## 6. Interaction & motion principles (keep these, they're already right)

- One easing curve, a handful of durations, nothing animates `width`/`height`/
  `top`/`left` — only `transform`/`opacity`/named color/border transitions.
- `prefers-reduced-motion` returns every animated component to a static, fully
  visible state — no separate fallback branch needed where CSS `sticky` is used.
- No scroll-jacking, no WebGL, no custom cursor — correct calls for this audience
  (task-focused engineers on ordinary office hardware), keep them.
- Reveal-on-scroll (`useReveal`/`useStaggerReveal`) stays subtle: short fade + small
  y-offset, staggered, once per element.

---

## 7. Technical plan / roadmap

**Phase 1 (done):** uppercase-label purge, Home hero rebuild, signature device.

**Phase 2 (done):** stage material signatures (#4), EMC simulator rebuilt and wired
into Services (#5), corner-cut retirement (#6), Compliance page as reference (#7).

**Phase 3 (done):** per-page "moment" audit (#8), About board grid refinement (#9).

**Phase 4 (done):** Astryx reverted (#10) — the hand-built Tailwind system does the
actual design work; the trial's bundle cost wasn't worth keeping for 4 cards.

**What's next** is no longer prescribed by this document — all ten ranked ideas are
shipped. Any further work should start from a fresh audit against the current state
(§3) rather than this list.

**Ongoing, every phase:**
- `tsc --noEmit` clean before every commit.
- Production build checked for bundle-size regressions (`vite build`, watch the
  chunk-size warning).
- Live browser verification on desktop (≥1920px) and mobile (390px) — no
  horizontal overflow, no broken reveal animations, every CTA/mailto/tel link
  actually exercised, not just visually inspected.
- No fact, number, partner or accreditation claim added without a citation to
  `konkData.ts` or an explicit "ask the user" flag.

---

## 8. What "Awwwards-caliber" means for *this* site specifically

Not: glassmorphism, 3D hero scenes, custom cursors, or WebGL particle fields — those
would actively undermine credibility for this audience and constraints. For an
institutional deep-tech site, the jury-relevant signals are:

- **Content as the visual** — the chamber photo, the frequency sweep, the real
  governance list *are* the design, not decoration around generic copy (this is
  what §5 items #4, #5, #8 push toward).
- **Typographic and structural confidence** — one scale, one accent, real
  hierarchy, no filler (already largely true after this session's pass).
- **One unmistakable signature** that couldn't belong to another institution's
  site — currently the frequency-sweep hairline + the chamber hero; strengthen by
  reviving the PCB-lifecycle motion idea (#8) in a scoped, lightweight form.
- **Total content integrity** — zero invented facts, which for *this* subject
  (a NABL-accredited institution) is itself a point of craft, not just a
  compliance checkbox.

---

## 9. Open decisions — resolved

1. ~~Astryx — commit or revert?~~ **Reverted.** (§5 #10)
2. ~~Revive the PCB-lifecycle animation on Services?~~ **Not revived** — the EMC
   simulator and per-stage material signatures (§5 #4, #5) now carry that job
   without reintroducing a dark-theme set piece into the light system.
3. ~~Priority order?~~ All items were implemented; no remaining priority call.

No open decisions remain from this plan. The next one, if any, should come from a
fresh look at the live site rather than this document.
