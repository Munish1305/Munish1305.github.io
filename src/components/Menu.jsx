import { useContext, useEffect, useState } from 'react';
import { menu } from '../data/site.js';
import { OnHome, SectionLink } from './Links.jsx';

// Which section of the home page is on screen
function useSectionOnScreen(active) {
  const [id, setId] = useState(null);
  useEffect(() => {
    if (!active) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setId(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    document.querySelectorAll('#home, main > section, #contact').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [active]);
  return id;
}

export default function Menu(props) {
  const onHome = useContext(OnHome);
  const seen = useSectionOnScreen(onHome);
  const current = onHome ? seen : 'automation';
  return (
    <nav {...props}>
      {menu.map(({ id, label }) => (
        <SectionLink key={id} to={id} className={id === current ? 'here' : undefined} aria-current={id === current ? 'true' : undefined}>
          {label}
        </SectionLink>
      ))}
    </nav>
  );
}
