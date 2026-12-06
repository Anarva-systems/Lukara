# Audit log

## Round 2 (redesign) – success criteria and results
- Logo and favicon are real vectors wired into the code: header, footer and three favicon links resolve; no embedded raster. PASS
- Page behaves as a store: sticky filters, uniform product grid, bag drawer, category rail, deep-linkable filters. PASS
- Real footage instead of decoration: three hero clips play, pause on demand, pause off-screen, and stay still for reduced motion. PASS
- 45 automated checks (qa/interact.py), 0 failures. 0 lint warnings, 0 type errors, 0 console errors, no horizontal overflow at 390px or 1440px.

Defects found and fixed this round
- Anchor jumps overshot by ~2x: scroll-padding-top and scroll-margin-top were both applied (this bug also existed in round 1).
- Category tile clicks scrolled before the filtered grid rendered (now flushSync, then scroll).
- Category tiles repeated the first row of the grid; previews changed.
- Instagram rail's first post sat flush against the screen edge (scroll-padding added).
- Permanent full-width "Add to bag" bars covered too much of each photo on phones (compact corner button).

## Round 1
See the notes in the previous version: heading tracking, mobile caption overlap, pillar class conflict, placeholder contrast, hover states, lint.

## Deliberate choices
- No prices or product claims were invented; the grid shows descriptive names taken from what is visible in the photos.
- The logo green (#64A05B, sampled from the supplied files) is used as a graphic and as a button/background colour with dark text. It is not used for small text on white (3.1:1); `leaf-deep` is for that.
- Hero video is muted, loops, has a visible Pause control and respects prefers-reduced-motion.
