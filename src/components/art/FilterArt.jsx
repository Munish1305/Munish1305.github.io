import { useScene } from '../../motion/useScene.js';

// The active filter changes and the results answer
function loop(tl, svg) {
  const active = svg.querySelectorAll('.a1')[1];
  const results = svg.querySelectorAll('g');
  [[90, 74], [172, 54], [20, 62]].forEach(([x, width]) => {
    tl.to(active, { attr: { x, width } }, '+=.9')
      .to(results, { y: 14, opacity: 0.35, duration: 0.25, stagger: 0.06 }, '<.1')
      .to(results, { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'back.out(1.6)' });
  });
}
export default function FilterArt() {
  const ref = useScene(loop);
  return (
    <svg ref={ref} viewBox="0 0 400 250">
      <rect className="s" x="20" y="24" width="360" height="38" rx="6"/>
      <circle className="o5" cx="42" cy="42" r="6"/>
      <path className="o5" d="m46.5 46.5 5 5"/>
      <rect className="a3" x="62" y="38" width="120" height="9" rx="2"/>
      <rect className="a1" x="318" y="30" width="56" height="26" rx="4"/>
      <rect className="a3" x="20" y="76" width="62" height="20" rx="10"/>
      <rect className="a3" x="90" y="76" width="74" height="20" rx="10"/>
      <rect className="a3" x="172" y="76" width="54" height="20" rx="10"/>
      <rect className="a1" x="20" y="76" width="62" height="20" rx="10"/>
      <g>
        <rect className="s" x="20" y="112" width="112" height="116" rx="6"/>
        <rect className="a2" x="28" y="120" width="96" height="58" rx="3"/>
        <rect className="a5" x="28" y="190" width="70" height="8" rx="2"/>
        <rect className="a3" x="28" y="206" width="48" height="8" rx="2"/>
      </g>
      <g>
        <rect className="s" x="144" y="112" width="112" height="116" rx="6"/>
        <rect className="a2" x="152" y="120" width="96" height="58" rx="3"/>
        <rect className="a5" x="152" y="190" width="58" height="8" rx="2"/>
        <rect className="a3" x="152" y="206" width="66" height="8" rx="2"/>
      </g>
      <g>
        <rect className="s" x="268" y="112" width="112" height="116" rx="6"/>
        <rect className="a2" x="276" y="120" width="96" height="58" rx="3"/>
        <rect className="a5" x="276" y="190" width="76" height="8" rx="2"/>
        <rect className="a3" x="276" y="206" width="40" height="8" rx="2"/>
      </g>
    </svg>
  );
}
