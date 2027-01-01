import { all, gsap, useMotion } from './useMotion.js';

// Project drawings: built piece by piece, then kept working while they are on screen.
// `loop` adds the repeating part, `intro` can add more to the build.
export function useScene(loop, intro) {
  return useMotion((svg) => {
    gsap.fromTo(svg, { y: 12 }, { y: -12, ease: 'none', scrollTrigger: { trigger: svg.parentNode, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });

    const scene = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 88%', end: 'bottom top', toggleActions: 'play pause resume pause' } });
    scene.from(all('rect, circle, path:not(.curve)', svg), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, stagger: { amount: 0.9 }, ease: 'back.out(1.3)' });
    const repeating = gsap.timeline({ repeat: -1, defaults: { duration: 0.6, ease: 'power2.inOut' } });
    loop(repeating, svg);
    scene.add(repeating, '+=.2');
    if (intro) intro(scene, svg);
  });
}
