# Jiaxuan Website Opening Concept 03

## Theme

Interactive Scroll Opening

---

# Core Idea

The Jiaxuan logo is the user's first window into the Jiaxuan world.

This is not a logo animation.

This is an interactive transition from a brand mark into an immersive visual experience.

The user should never feel that the logo simply becomes larger.

Instead, they should feel that they are gradually entering the world inside the logo.

---

# Design Goal

Create a premium, scroll-driven opening experience.

The interaction should feel:

- Calm
- Minimal
- Editorial
- Natural
- Interactive

The logo should evolve from a brand mark into an entrance.

---

# Design Reference

Reference:

https://www.gene.com/

Only reference the interaction language.

Do NOT copy the visual design.

---

# Viewport

Desktop

1440 × 800 px

Background:

White (#FFFFFF)

---

# Motion Principles

One stage communicates one idea.

Never animate multiple ideas simultaneously.

Motion should always feel intentional.

Avoid:

- Flashy transitions
- Decorative effects
- Unnecessary movement
- New graphic elements
- Abrupt animation

---

# Logo Structure

The Jiaxuan SVG consists of two elements:

1. Ribbon
2. Dot

These two elements have completely different responsibilities.

Ribbon = Static

Dot = Dynamic

---

# Storyboard

## Stage 1 — Brand

The Jiaxuan logo starts perfectly centered.

The background is white.

No video is visible.

The logo is presented as a clean brand mark.

---

## Stage 2 — Discover

The user begins scrolling.

The logo gradually becomes a video mask.

The video is visible only inside the logo.

The entire logo:

- moves slightly toward the right
- scales slightly

Once the logo reaches its final position:

Everything stops.

Freeze:

- logo position
- logo scale
- ribbon
- dot

The logo remains a video mask.

---

## Stage 3 — Enter

Stage 3 begins only after Stage 2 has completely finished.

The logo never moves again.

The ribbon never moves again.

The logo never scales again.

Only the existing SVG dot is animated.

The existing dot:

- keeps exactly the same center position
- does not translate
- only scales

No new circles.

No duplicated SVG elements.

No additional portal graphics.

No overlays.

The existing SVG dot simply becomes larger and larger.

As the dot expands, more of the video fills the screen.

Eventually, the expanded dot covers the entire viewport.

The final state is fullscreen video.

---

# Interaction Rules

Stage 1

↓

Stage 2

↓

Stage 3

The stages happen sequentially.

There must never be overlap between stages.

Each stage communicates exactly one idea.

---

# Visual Rules

Always use the original Jiaxuan SVG.

Never redraw the logo.

Never generate new circles.

Never duplicate SVG elements.

Never replace the existing dot.

Never create additional masks or portal graphics.

The logo should always remain a video mask until the fullscreen transition is complete.

---

# Technical Notes

Preferred animation:

GSAP + ScrollTrigger

All animation is driven by scroll.

No autoplay.

Expose configurable variables where appropriate.

Suggested variables:

- logoScale
- logoOffsetX
- scrollDistance
- dotScale

---

# Success Criteria

The prototype is successful if the user experiences:

Stage 1

"I see the Jiaxuan logo."

↓

Stage 2

"There is a world inside the logo."

↓

Stage 3

"I've entered that world."

The technology should disappear.

Only the experience should remain.