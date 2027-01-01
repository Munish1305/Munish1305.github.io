import { useEffect, useRef, useState } from 'react';
import { all, canMove, gsap, hasMouse, useBrowserEffect, useMotion } from '../motion/useMotion.js';

const BLOCKS = [
  { name: 'head', label: 'Custom Gutenberg block', body: <><div><i className="t1" /><i className="t1 short" /><i className="t2" /><i className="pill" /></div><i className="pic" /></> },
  { name: 'find', label: 'Search and filter', body: <><i className="field" /><i className="chip on" /><i className="chip" /><i className="chip" /></> },
  { name: 'shop', label: 'WooCommerce products', body: [1, 2, 3].map((n) => <div key={n}><i className="pic" /><i className="t2" /><i className="t2 short" /></div>) },
  { name: 'form', label: 'Form connected to n8n', body: <><i className="field" /><i className="field" /><i className="pill" /></> },
];

// The small block editor in the hero. The selection frame moves from block to block.
export default function EditorPreview() {
  const [selected, setSelected] = useState(0);
  const [label, setLabel] = useState('');
  const frame = useRef(null);
  const blocks = useRef([]);
  const hovering = useRef(false);

  const canvas = useMotion((el) => {
    gsap.from(el, { y: 24, autoAlpha: 0, duration: 0.9, delay: 0.2, ease: 'power3.out' });
    gsap.from(all('.b i', el), { scale: 0.4, autoAlpha: 0, duration: 0.55, delay: 0.5, stagger: 0.045, ease: 'back.out(1.5)', clearProps: 'all' });
    gsap.to(el, { yPercent: -14, ease: 'none', scrollTrigger: { trigger: el.closest('.hero'), start: 'top top', end: 'bottom top', scrub: 0.5 } });
    if (hasMouse) return leanToMouse(el);
  });

  useBrowserEffect(() => {
    const place = () => {
      const b = blocks.current[selected];
      Object.assign(frame.current.style, { transform: `translate(${b.offsetLeft}px,${b.offsetTop}px)`, width: `${b.offsetWidth}px`, height: `${b.offsetHeight}px` });
    };
    place();
    let active = true;
    document.fonts?.ready.then(() => active && place());
    addEventListener('resize', place);
    const rename = setTimeout(() => setLabel(BLOCKS[selected].label), label ? 280 : 0);
    return () => {
      active = false;
      removeEventListener('resize', place);
      clearTimeout(rename);
    };
  }, [selected]);

  // Moves on by itself, and the newly selected block reacts
  useEffect(() => {
    if (!canMove) return;
    const timer = setInterval(() => {
      if (hovering.current || document.hidden || scrollY > innerHeight) return;
      const next = (selected + 1) % BLOCKS.length;
      setSelected(next);
      gsap.fromTo(all('i', blocks.current[next]), { scale: 0.9 }, { scale: 1, duration: 0.6, delay: 0.3, stagger: 0.05, ease: 'back.out(2.5)', clearProps: 'transform' });
    }, 2600);
    return () => clearInterval(timer);
  }, [selected]);

  return (
    <div
      className={label ? 'canvas ready' : 'canvas'}
      aria-hidden="true"
      ref={canvas}
      onMouseEnter={() => { hovering.current = true; }}
      onMouseLeave={() => { hovering.current = false; }}
    >
      {BLOCKS.map(({ name, body }, i) => (
        <div key={name} className={`b b-${name}`} ref={(el) => { blocks.current[i] = el; }} onMouseEnter={() => setSelected(i)}>{body}</div>
      ))}
      <div className="sel" ref={frame}><span>{label}</span></div>
    </div>
  );
}

function leanToMouse(el) {
  gsap.set(el, { transformPerspective: 1000 });
  const leanX = gsap.quickTo(el, 'rotationX', { duration: 0.7, ease: 'power3.out' });
  const leanY = gsap.quickTo(el, 'rotationY', { duration: 0.7, ease: 'power3.out' });
  const hero = el.closest('.hero');
  const move = (e) => {
    leanY((e.clientX / innerWidth - 0.5) * 8);
    leanX((e.clientY / innerHeight - 0.5) * -6);
  };
  const rest = () => { leanX(0); leanY(0); };
  hero.addEventListener('mousemove', move);
  hero.addEventListener('mouseleave', rest);
  return () => {
    hero.removeEventListener('mousemove', move);
    hero.removeEventListener('mouseleave', rest);
  };
}
