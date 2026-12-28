# Infinity Animation Library

A practical collection of interactive web animation examples built with popular JavaScript motion libraries.

## Included
- **Vanta.js** — animated WebGL backgrounds.
- **Lenis** — smooth, controllable scrolling.
- **GSAP** — timelines, transitions, and ScrollTrigger-based motion.
- **Combined demo** — all three libraries working together.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Project structure

- `src/effects/vanta.js`: Vanta background setup and cleanup.
- `src/motion/lenis.js`: Lenis + GSAP ticker integration.
- `src/motion/gsap.js`: GSAP entrance and scroll animations.
- `src/main.js`: demo bootstrap.
- `examples/README.md`: focused examples and references.

## Official documentation

- [Vanta.js](https://www.vantajs.com/) · [Vanta GitHub](https://github.com/tengbao/vanta)
- [Lenis](https://github.com/darkroomengineering/lenis) · [Lenis documentation](https://lenis.darkroom.engineering/)
- [GSAP](https://gsap.com/docs/v3/) · [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

This project uses the libraries as npm dependencies and contains original integration examples. Each dependency retains its own licence and attribution; see the upstream project for licence terms.
