import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const inBrowser = typeof window !== 'undefined';

export const canMove = inBrowser && !matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hasMouse = inBrowser && matchMedia('(hover:hover) and (pointer:fine)').matches;

if (inBrowser) {
  gsap.registerPlugin(ScrollTrigger);
  if (canMove) document.documentElement.classList.add('motion');
}

// The pages are also rendered in Node, where layout effects do nothing.
export const useBrowserEffect = useLayoutEffect;

// Runs an animation once for the element the returned ref is on, and undoes it on unmount.
// Visitors who ask for reduced motion get the still page.
export function useMotion(animate) {
  const ref = useRef(null);
  useBrowserEffect(() => {
    if (!canMove || !ref.current) return;
    const el = ref.current;
    const context = gsap.context(() => animate(el), el);
    return () => context.revert();
  }, []);
  return ref;
}

export const all = (selector, root = document) => [...root.querySelectorAll(selector)];
export { gsap, ScrollTrigger };
