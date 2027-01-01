import { gsap, useMotion } from '../motion/useMotion.js';

const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][n] || 'th');

// Climbs from 10th to the real position
export default function Rank({ value }) {
  const ref = useMotion((el) => {
    const n = { v: 10 };
    gsap.to(n, {
      v: value, duration: 1.2, ease: 'power2.out', snap: 'v',
      onUpdate: () => { el.textContent = ordinal(n.v); },
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
    return () => { el.textContent = ordinal(value); };
  });
  return <strong ref={ref}>{ordinal(value)}</strong>;
}
