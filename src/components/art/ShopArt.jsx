import { useScene } from '../../motion/useScene.js';

// Items go into the basket, then the order is paid
function loop(tl, svg) {
  [...svg.querySelectorAll('.a2')].slice(0, 3).forEach((item) => {
    tl.fromTo(item, { scale: 1 }, { immediateRender: false, scale: 1.12, duration: 0.22, repeat: 1, yoyo: true }, '+=.35');
  });
  tl.fromTo(svg.querySelector('.a1'), { scale: 1 }, { immediateRender: false, scale: 0.92, duration: 0.16, repeat: 1, yoyo: true }, '+=.3').to({}, { duration: 0.8 });
}
export default function ShopArt() {
  const ref = useScene(loop);
  return (
    <svg ref={ref} viewBox="0 0 400 250">
      <rect className="a2" x="20" y="24" width="62" height="58" rx="5"/>
      <rect className="a5" x="98" y="36" width="90" height="9" rx="2"/>
      <rect className="a3" x="98" y="56" width="56" height="8" rx="2"/>
      <rect className="a2" x="20" y="97" width="62" height="58" rx="5"/>
      <rect className="a5" x="98" y="109" width="72" height="9" rx="2"/>
      <rect className="a3" x="98" y="129" width="64" height="8" rx="2"/>
      <rect className="a2" x="20" y="170" width="62" height="58" rx="5"/>
      <rect className="a5" x="98" y="182" width="84" height="9" rx="2"/>
      <rect className="a3" x="98" y="202" width="48" height="8" rx="2"/>
      <rect className="s" x="216" y="24" width="164" height="204" rx="6"/>
      <rect className="a3" x="232" y="44" width="60" height="8" rx="2"/>
      <rect className="a3" x="332" y="44" width="32" height="8" rx="2"/>
      <rect className="a3" x="232" y="66" width="46" height="8" rx="2"/>
      <rect className="a3" x="340" y="66" width="24" height="8" rx="2"/>
      <path className="o3" d="M232 90.5h132"/>
      <rect className="a5" x="232" y="106" width="40" height="10" rx="2"/>
      <rect className="a5" x="318" y="106" width="46" height="10" rx="2"/>
      <rect className="o3" x="232.5" y="136.5" width="131" height="26" rx="4"/>
      <rect className="a2" x="240" y="143" width="20" height="13" rx="2"/>
      <rect className="a3" x="270" y="146" width="70" height="7" rx="2"/>
      <rect className="a1" x="232" y="178" width="132" height="32" rx="4"/>
    </svg>
  );
}
