import { useEffect } from 'react';
import { gsap, useMotion } from '../motion/useMotion.js';

// Counts up once when it comes into view. The final number is already in the page.
// `current` can work out a fresher number in the browser than the one saved at build time.
export default function Counter({ value, decimals = 0, current }) {
  const final = () => (current ? current() : value);
  const ref = useMotion((el) => {
    const n = { v: 0 };
    gsap.to(n, {
      v: final(), duration: 1.4, ease: 'power2.out', snap: { v: decimals ? 0.1 : 1 },
      onUpdate: () => { el.textContent = n.v.toFixed(decimals); },
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
    return () => { el.textContent = final().toFixed(decimals); };
  });
  useEffect(() => {
    ref.current.textContent = final().toFixed(decimals);
  }, []);
  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}
