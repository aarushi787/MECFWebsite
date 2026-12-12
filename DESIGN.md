# MECF — Design System

Applied `/awwwards` inside an existing project (Vite + React + TypeScript, Tailwind v4).
This file is the record of decisions, so later passes stay consistent. It documents a
concept that was already substantially built before this pass (the exploded-board /
"Journey of a Board" direction); this write-up formalizes it and the system around it,
rather than replacing a from-scratch build.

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
Metaphor:    A PCB moving through five fabrication/certification stages (the facility's own
             process), exploded into its physical layers (solder mask, copper, components).
Signature:   "Journey of a Board" — a pinned 5-stage scroll sequence where an exploded PCB
             separates its layers as the visitor scrolls, cross-fading to each stage's real
             facility photo (JourneyOfBoardSection.tsx).
Emotion:     Precise, technical, credible — a lab, not a startup pitch deck.
Motion verb: "separate and settle" — layers pull apart under scroll, traces draw themselves,
             panels explode and re-seat; nothing bounces or wobbles.
Screenshot:  The exploded PCB mid-separation (copper grid above solder mask, components
             lifted above that) beside the "EMI / EMC Chamber" stage copy.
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

- **Palette** (established in `src/index.css` `:root` — a credible ink/terracotta pair, not
  an AI-default gradient; the accent moved from green to a rust/terracotta since the first
  pass, so the `--mecf-emerald*` variable names are a legacy label, not a color description):
  - `--mecf-ink: #263241` (ground text / headings)
  - `--mecf-muted: #667085` (body / secondary)
  - `--mecf-emerald: #9B5539` (accent / CTA / active state — a rust/terracotta, despite the
    variable name)
  - `--mecf-emerald-dark: #72402D`
  - `--mecf-amber: #C89446` (secondary accent — copper/circuit motif, used sparingly)
  - `--mecf-stone` / `--mecf-surface: #F4F6F3` (neutral ground) · `--mecf-border: #D9DFDA`
    (hairlines)
- **Type:** Archivo (display + body, now loaded as a true variable axis `wght@100..900` so
  `TypeLedHeadline` can thicken live on scroll) + JetBrains Mono for specs/labels/numerals.
  Display sizes use `clamp()` fluid scale; mono is used only for data (frequencies, tonnage,
  phone numbers), never for body copy.
- **Grid & rhythm:** `max-w-7xl` content column, generous `py-20`–`py-36` section rhythm,
  varied per section (the pinned sequences run full-bleed/full-height; static sections keep
  the 7xl column).
- **Shape:** soft rounded corners (`rounded-lg`/`rounded-xl`/`rounded-2xl`) on cards and
  photo frames; the exploded-PCB layers use the same radius family.
- **Motion language:** one clock (GSAP ticker drives Lenis + ScrollTrigger — see Engine
  below). Eases: `expo.out` for entrances, `expo.inOut` for the page-transition curtain,
  `power3.out` for small UI. Pinned/scrubbed sections use `start: 'top top'` /
  `start: 'top bottom'` with `scrub: true`, matching the engine contract.
- **Signature moment:** `JourneyOfBoardSection.tsx` — see Concept Card.
- **Secondary moments:** `TunnelFlight.tsx` (hero flight through facility photography,
  pre-existing, ported to ScrollTrigger this pass), `ParallaxFacilityTour.tsx` (depth
  parallax), `TypeLedHeadline.tsx` (variable-weight "MECF" + PCB-trace underline),
  `InteractiveLabExplorer.tsx` (hover floor plan).

## Engine (ported this pass, scaled to the brief)

This is an infrastructure/compliance site for a non-profit, not a portfolio or launch
microsite — theatre is scaled down accordingly:

- **Ported:** `src/engine/env.ts` (reduced-motion/touch helpers, shared `ease` names),
  `src/engine/scroll.ts` (Lenis on the GSAP ticker; every scroll-driven component now reads
  `ScrollTrigger`, not its own `addEventListener('scroll')`), `src/engine/transition.ts` (a
  curtain wipe between pages, replacing the previous hard cut in `App.tsx`'s page switch).
- **Deliberately not ported:** loader (first paint is fast static content, a loader would
  just add latency for no theatrical gain here), WebGL/`gl.ts` (the exploded PCB and parallax
  layers achieve the same idea in CSS 3D transforms, cheaper on MSME-office hardware — the
  skill's own guidance is to scale the spectacle to the brief), custom cursor (this audience
  is task-focused; a cursor follower adds no legibility and the native cursor must stay
  visible regardless).
- **Reduced motion:** every ScrollTrigger-driven component (`TunnelFlight`,
  `JourneyOfBoardSection`, `ParallaxFacilityTour`, `TypeLedHeadline`) checks
  `prefersReducedMotion()` and renders a fully visible, non-animated fallback; Lenis itself
  does not initialize under reduced motion (native scroll only).

## Known gaps (see final QA report for the full list)

Tracked here so a later pass does not need to re-derive them: no automated axe/Playwright
pipeline was run this pass (tooling not installed in this environment — see final message);
no custom favicon (pre-existing gap, `/favicon.ico` 404s); no page-transition coverage for
direct hash-URL navigation (only click-through nav triggers the curtain + scroll reset).
