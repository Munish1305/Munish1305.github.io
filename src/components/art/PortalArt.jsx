import { useScene } from '../../motion/useScene.js';

// Ticking a topic reorders the list
function loop(tl, svg) {
  const tick = svg.querySelectorAll('.a1')[1];
  const rows = svg.querySelectorAll('g');
  tl.to(tick, { y: 24, duration: 0.4 }, '+=.9')
    .to(rows[0], { y: 73 }, '<.2').to(rows[1], { y: -73 }, '<')
    .to(tick, { y: 0, duration: 0.4 }, '+=1.1')
    .to(rows[1], { y: 73 }, '<.2').to(rows[2], { y: -73 }, '<')
    .to(rows, { y: 0 }, '+=1.1');
}
export default function PortalArt() {
  const ref = useScene(loop);
  return (
    <svg ref={ref} viewBox="0 0 400 250">
      <rect className="s" x="20" y="24" width="104" height="204" rx="6"/>
      <rect className="a5" x="34" y="40" width="50" height="8" rx="2"/>
      <rect className="a1" x="34" y="64" width="12" height="12" rx="2"/>
      <rect className="a3" x="54" y="66" width="54" height="8" rx="2"/>
      <rect className="o3" x="34.5" y="88.5" width="11" height="11" rx="2"/>
      <rect className="a3" x="54" y="90" width="42" height="8" rx="2"/>
      <rect className="o3" x="34.5" y="112.5" width="11" height="11" rx="2"/>
      <rect className="a3" x="54" y="114" width="58" height="8" rx="2"/>
      <rect className="o3" x="34.5" y="136.5" width="11" height="11" rx="2"/>
      <rect className="a3" x="54" y="138" width="36" height="8" rx="2"/>
      <rect className="a1" x="34" y="112" width="12" height="12" rx="2"/>
      <g>
        <rect className="s" x="138" y="24" width="242" height="58" rx="6"/>
        <rect className="a2" x="148" y="34" width="50" height="38" rx="3"/>
        <rect className="a5" x="212" y="38" width="110" height="9" rx="2"/>
        <rect className="a3" x="212" y="57" width="144" height="8" rx="2"/>
      </g>
      <g>
        <rect className="s" x="138" y="97" width="242" height="58" rx="6"/>
        <rect className="a2" x="148" y="107" width="50" height="38" rx="3"/>
        <rect className="a5" x="212" y="111" width="86" height="9" rx="2"/>
        <rect className="a3" x="212" y="130" width="128" height="8" rx="2"/>
      </g>
      <g>
        <rect className="s" x="138" y="170" width="242" height="58" rx="6"/>
        <rect className="a2" x="148" y="180" width="50" height="38" rx="3"/>
        <rect className="a5" x="212" y="184" width="124" height="9" rx="2"/>
        <rect className="a3" x="212" y="203" width="98" height="8" rx="2"/>
      </g>
    </svg>
  );
}
