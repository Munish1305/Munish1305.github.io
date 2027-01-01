import { gsap, useMotion } from '../motion/useMotion.js';

const KINDS = ['Trigger', 'Process', 'Result'];

// Runs from trigger to result, then starts again while it is on screen
export default function Flow({ steps, details = false, order = 0 }) {
  const ref = useMotion((flow) => {
    const items = [...flow.children];
    const clear = () => items.forEach((s) => s.classList.remove('on'));
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1, delay: (order % 3) * 0.4, scrollTrigger: { trigger: flow, start: 'top 88%', end: 'bottom top', toggleActions: 'play pause resume pause' } });
    tl.call(clear);
    items.forEach((s, i) => {
      if (i) tl.fromTo(s, { '--p': 0 }, { '--p': 1, duration: 0.5, ease: 'power1.inOut' }, '+=.35');
      tl.call(() => s.classList.add('on'), null, '+=.02').fromTo(s, { scale: 1 }, { scale: 1.04, duration: 0.18, repeat: 1, yoyo: true, ease: 'power1.inOut' });
    });
    tl.to({}, { duration: 1.6 });
    return clear;
  });
  return (
    <ol className="flow" ref={ref}>
      {steps.map(({ title, detail }, i) => (
        <li key={title}>
          <small>{KINDS[i]}</small>
          <b>{title}</b>
          {details && <span>{detail}</span>}
        </li>
      ))}
    </ol>
  );
}
