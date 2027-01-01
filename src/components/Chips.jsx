import { gsap, useMotion } from '../motion/useMotion.js';
import { NewTabLink } from './Links.jsx';

export default function Chips({ items, links }) {
  const ref = useMotion((list) => {
    gsap.from(list.children, { y: 30, scale: 0.7, duration: 0.6, stagger: 0.04, ease: 'back.out(1.8)', clearProps: 'transform', scrollTrigger: { trigger: list, start: 'top 92%', once: true } });
  });
  return (
    <ul className={links ? 'chips link-chips' : 'chips'} ref={ref}>
      {links
        ? links.map(({ label, href }) => <li key={label}><NewTabLink href={href}>{label}</NewTabLink></li>)
        : items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
