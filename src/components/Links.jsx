import { createContext, useContext } from 'react';
import { canMove } from '../motion/useMotion.js';

export const OnHome = createContext(false);

// Smooth scrolling is done here because the CSS version would fight ScrollTrigger's refresh.
function scrollToSection(event) {
  const { hash } = event.currentTarget;
  const target = document.querySelector(hash);
  if (!target) return;
  event.preventDefault();
  history.pushState(null, '', hash);
  target.scrollIntoView({ behavior: canMove ? 'smooth' : 'auto' });
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

// A link to part of the page the visitor is on
export function HashLink({ to, ...props }) {
  return <a href={`#${to}`} onClick={scrollToSection} {...props} />;
}

// A link to a section of the home page, from any page
export function SectionLink({ to, ...props }) {
  return useContext(OnHome) ? <HashLink to={to} {...props} /> : <a href={`/#${to}`} {...props} />;
}

export function NewTabLink({ children, quiet = false, ...props }) {
  return (
    <a target="_blank" rel="noopener" {...props}>
      {children}
      {!quiet && <span className="vh"> (opens in a new tab)</span>}
    </a>
  );
}
