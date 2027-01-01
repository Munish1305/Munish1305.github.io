import { all, gsap, ScrollTrigger, useMotion } from '../motion/useMotion.js';

// Copies the heading with every word in its own mask
function maskWords(node) {
  const copy = node.cloneNode(false);
  node.childNodes.forEach((child) => {
    if (child.nodeType !== Node.TEXT_NODE) return copy.append(maskWords(child));
    child.textContent.split(/(\s+)/).forEach((word) => {
      if (!word.trim()) return copy.append(word);
      const mask = document.createElement('span');
      const inner = document.createElement('span');
      mask.className = 'w';
      mask.setAttribute('aria-hidden', 'true');
      inner.textContent = word;
      mask.append(inner);
      copy.append(mask);
    });
  });
  return copy;
}

// A heading whose words rise into place. React's own nodes are put back when it ends.
export default function RisingHeading({ as: Tag = 'h2', children }) {
  const ref = useMotion((title) => {
    const original = [...title.childNodes];
    const restore = () => {
      title.replaceChildren(...original);
      title.removeAttribute('aria-label');
    };
    let tween;
    const rise = () => {
      title.setAttribute('aria-label', title.textContent);
      title.replaceChildren(...maskWords(title).childNodes);
      tween = gsap.from(all('.w > span', title), { yPercent: 115, rotation: 4, transformOrigin: '0 100%', duration: 0.85, stagger: 0.055, ease: 'power4.out', onComplete: restore });
    };
    if (Tag === 'h1') rise();
    else ScrollTrigger.create({ trigger: title, start: 'top 92%', once: true, onEnter: rise });
    return () => {
      tween?.kill();
      restore();
    };
  });
  return <Tag ref={ref}>{children}</Tag>;
}
