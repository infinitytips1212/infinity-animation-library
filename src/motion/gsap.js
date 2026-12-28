import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initGsap() {
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro.from('.hero .eyebrow', { y: 18, opacity: 0, duration: 0.7 })
    .from('.hero h1', { y: 55, opacity: 0, duration: 1 }, '-=0.35')
    .from('.hero-copy, .hero-actions', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.5');

  gsap.utils.toArray('.section .eyebrow, .section h2, .section-heading > p, .card, .showcase-copy, .motion-panel, .code-card').forEach((element) => {
    gsap.from(element, {
      y: 28,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 88%', once: true }
    });
  });

  gsap.to('.orbit-one', {
    rotation: 338,
    duration: 28,
    repeat: -1,
    ease: 'none',
    transformOrigin: '50% 50%'
  });
  gsap.to('.orbit-two', {
    rotation: -332,
    duration: 36,
    repeat: -1,
    ease: 'none',
    transformOrigin: '50% 50%'
  });
}
