import { useScene } from '../../motion/useScene.js';

// The selection moves between the three columns
function loop(tl, svg) {
  const frame = [svg.querySelector('.o1'), svg.querySelector('rect:last-child')];
  const columns = svg.querySelectorAll('.a3');
  [[114, 2], [-114, 0], [0, 1]].forEach(([x, column]) => {
    tl.to(frame, { x }, '+=.9').fromTo(columns[column], { scale: 1 }, { immediateRender: false, scale: 0.93, duration: 0.18, repeat: 1, yoyo: true }, '-=.1');
  });
}
export default function BlockEditorArt() {
  const ref = useScene(loop);
  return (
    <svg ref={ref} viewBox="0 0 400 250">
      <rect className="s" x="20" y="20" width="360" height="210" rx="8"/>
      <rect className="a2" x="36" y="36" width="328" height="78" rx="4"/>
      <rect className="a5" x="52" y="54" width="130" height="10" rx="2"/>
      <rect className="a5" x="52" y="70" width="92" height="10" rx="2"/>
      <rect className="a1" x="52" y="90" width="46" height="12" rx="3"/>
      <rect className="a3" x="36" y="128" width="100" height="86" rx="4"/>
      <rect className="a3" x="150" y="128" width="100" height="86" rx="4"/>
      <rect className="a3" x="264" y="128" width="100" height="86" rx="4"/>
      <rect className="o1" x="144" y="122" width="112" height="98" rx="4"/>
      <rect className="a1" x="144" y="106" width="40" height="16" rx="3"/>
    </svg>
  );
}
