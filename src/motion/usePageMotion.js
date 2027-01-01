import { all, canMove, gsap, hasMouse, ScrollTrigger, useBrowserEffect } from './useMotion.js';

// Animation shared by every page. Parts with their own behaviour animate themselves.
export function usePageMotion() {
  useBrowserEffect(() => {
    if (!canMove) return;
    const listeners = new AbortController();
    const context = gsap.context(() => {
      // Header and bottom menu slide in
      gsap.from('.top > *', { y: -70, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' });
      gsap.from('.dock', { y: 110, duration: 0.8, delay: 0.2, ease: 'power3.out', clearProps: 'transform' });
      gsap.from(all('.intro > :not(h1), .page-head > :not(h1)'), { y: 18, autoAlpha: 0, duration: 0.7, delay: 0.35, stagger: 0.09, ease: 'power3.out' });

      // Reading progress along the top of the window
      gsap.fromTo('.progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

      // Content rises in once. It is only moved, never hidden, so a slow device can't show a blank section.
      enter('.split > h3, .more > p, .off, .sub, .rows > div, .role, .meta > div, .case-body article > :not(h2), .next > *, .contact .mail, .foot-cols > *', 'top 94%',
        { y: 44 }, { y: 0, duration: 0.8, stagger: 0.08, clearProps: 'transform' });
      // Boxes tip up into place
      enter('.stats > div, .card, .wf, .case-flow, .facts > div, .key', 'top 96%',
        { y: 70, scale: 0.94, rotationX: -14, transformPerspective: 900, transformOrigin: '50% 100%' },
        { y: 0, scale: 1, rotationX: 0, duration: 0.9, stagger: 0.1, clearProps: 'transform,transformOrigin' });
      // List items slide in from the side, one by one
      enter('.role li, .learn li, .foot-cols li', 'top 95%', { x: 36 }, { x: 0, duration: 0.7, stagger: 0.07, clearProps: 'transform' });

      if (hasMouse) followMouse(listeners.signal);
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      listeners.abort();
      context.revert();
    };
  }, []);
}

function enter(selector, start, from, to) {
  const els = all(selector);
  if (!els.length) return;
  gsap.set(els, from);
  ScrollTrigger.batch(els, { start, once: true, onEnter: (batch) => gsap.to(batch, { ease: 'power3.out', ...to }) });
}

// Cards lean towards the pointer, buttons follow it slightly
function followMouse(signal) {
  const follow = (el, move, rest) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { duration: 0.5, ease: 'power3.out', overwrite: 'auto', ...move((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5) });
    }, { signal });
    el.addEventListener('mouseleave', () => gsap.to(el, { duration: 0.7, ease: 'power3.out', overwrite: 'auto', ...rest }), { signal });
  };
  all('.card, .wf').forEach((card) => {
    const lean = card.classList.contains('wide') ? 3 : 6;
    follow(card, (x, y) => ({ rotationY: x * lean, rotationX: y * -lean, y: 0, scale: 1, transformPerspective: 900 }), { rotationY: 0, rotationX: 0 });
  });
  all('.btn, .talk').forEach((button) => follow(button, (x, y) => ({ x: x * 12, y: y * 10 }), { x: 0, y: 0 }));
  all('.link-chips li').forEach((chip) => follow(chip, () => ({ y: -4 }), { y: 0 }));
}
