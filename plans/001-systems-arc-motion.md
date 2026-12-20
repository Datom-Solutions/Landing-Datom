# 001 — Tune the systems arc reveals

- **Status**: TODO
- **Commit**: b2ff803
- **Severity**: LOW
- **Category**: Easing & duration / Cohesion & tokens
- **Estimated scope**: 4 files, 30–50 lines

## Problem

The four homepage sections use several near-identical GSAP entrance timings:

```js
// src/components/sections/Positioning.jsx:39
{ opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: ANIMATION_TOKENS.easings.smooth }

// src/components/sections/Capabilities.jsx:36
duration: 0.65,
stagger: 0.08,

// src/components/sections/Solutions.jsx:50
duration: 0.72,
stagger: 0.1,

// src/components/sections/Process.jsx:56
duration: 0.7,
stagger: 0.09,
```

These are acceptable marketing timings individually, but the sequence currently reads as four separate fade-and-rise sections instead of one connected systems story. The new layout makes the repeated entrance pattern more visible.

## Target

Keep the existing GSAP and ScrollTrigger architecture, but use one intentional reveal rhythm for the systems arc:

- Head copy: `duration: 0.55`, `stagger: 0.06`, existing `ANIMATION_TOKENS.easings.smooth`.
- Content rows/pillars/steps: `duration: 0.65`, `stagger: 0.07`, existing `ANIMATION_TOKENS.easings.precision`.
- Keep all initial `y` offsets at `14–20px` on mobile and `20–28px` on desktop.
- Add `immediateRender: false` to every ScrollTrigger entrance tween so prerendered content stays visible before its trigger fires.
- Keep the Process progress fill as a scrubbed `scaleX` transform; do not animate layout properties.
- Preserve the current `useReducedMotion()` early return and ensure reduced motion leaves content visible without positional movement.

## Repo conventions to follow

- Use `ANIMATION_TOKENS` from `src/animations/gsapConfig.js`; do not add a second animation library.
- Keep ScrollTrigger setup inside each section's existing `useGSAP` scope.
- Follow the current `reducedMotion` branch in `src/components/sections/Process.jsx:29`.

## Steps

1. Update the head reveal duration and stagger in `Positioning.jsx`, `Capabilities.jsx`, `Solutions.jsx`, and `Process.jsx` to `0.55` and `0.06`.
2. Update the repeated content reveal duration and stagger in the same files to `0.65` and `0.07`.
3. Set desktop content offsets to no more than `28px`; retain the existing smaller mobile offsets.
4. Do not change the new section markup or copy.

## Boundaries

- Do not add Framer Motion, Tailwind, or another animation dependency.
- Do not change the `ScrollTrigger` start/end positions unless a rendered test proves the reveal is invisible.
- Do not remove reduced-motion handling.
- If the cited code has materially drifted, stop and re-audit rather than improvising.

## Verification

- **Mechanical**: run `npm run lint` and `npm run build`; both must pass.
- **Feel check**: inspect the homepage at desktop and 390px mobile. Confirm the four sections feel like one sequence, no text starts invisible before JS, and the Process progress line remains smooth while scrolling.
- Toggle `prefers-reduced-motion` and confirm content remains visible with movement removed.
- **Done when**: the systems arc has one coherent reveal cadence and no animation writes to layout properties.
