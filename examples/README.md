# Focused examples

These examples describe the individual role of each dependency. The runnable combined implementation is in `src/`.

## 1. Vanta.js — background effect

`src/effects/vanta.js` creates a Vanta WAVES scene on the fixed `#vanta-bg` element. It supplies the imported Three.js instance and exposes a destroy function so the WebGL renderer can be cleaned up.

Official references:
- https://www.vantajs.com/
- https://github.com/tengbao/vanta

## 2. Lenis — smooth scrolling

`src/motion/lenis.js` creates Lenis with `autoRaf: false` and advances it from GSAP's ticker. This keeps the scroll engine and GSAP animations on one animation clock. The Lenis scroll event updates ScrollTrigger.

Official references:
- https://lenis.darkroom.engineering/
- https://github.com/darkroomengineering/lenis

## 3. GSAP — timelines and scroll triggers

`src/motion/gsap.js` uses a timeline for the hero entrance and ScrollTrigger for reveal animations. It also rotates the decorative rings in the demo panel.

Official references:
- https://gsap.com/docs/v3/
- https://gsap.com/docs/v3/Plugins/ScrollTrigger/

## 4. Combined integration

The application starts Vanta, Lenis, and GSAP from `src/main.js`. For production applications, also add route-level cleanup for GSAP timelines and ScrollTriggers when mounting/unmounting views.
