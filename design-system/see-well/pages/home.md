# Home Page — See Well Overrides

> **Brand (always wins):** Teal `#0E5B5B`, cream `#F7F4EE`, coral `#E8927C`, **Newsreader + Inter**.
> Ignore skill-generated cyan/green palette and Figtree. Use skill for motion checklist and anti-patterns only.

## Motion (Framer Motion)

- Scroll reveal: fade + **16px up**, easeOut, **250–400ms**, stagger ~60–80ms
- Hero: layered parallax (title / card / aura at different rates) — subtle only
- Count-up on numeric stats
- Card hover: scale **1.02**, shadow lift, spring; inner content slight translate
- CTA hover: 150–250ms, coral accent shift
- Route: AnimatePresence crossfade
- Image: clip-path reveal (hero: mount, below-fold: inView)
- **prefers-reduced-motion:** disable all above

## Anti-patterns (AVOID)

- AI purple/pink gradients · emoji icons · harsh motion · forced dark mode
- Glassmorphism · layout-thrash (transform/opacity only)

## Pre-delivery

- cursor-pointer on clickables · focus rings · contrast 4.5:1+
- Responsive 375 / 768 / 1024 / 1440
- LCP: hero text + image first; defer non-critical motion

## Sections (home)

1. Hero (editorial + lead doctor card)
2. Stats bar
3. Services bento
4. Doctors grid
5. Testimonials
6. Health tourism CTA
7. Location (shared motion tokens)
