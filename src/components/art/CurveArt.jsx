import { useScene } from '../../motion/useScene.js';

// The line draws itself, then the dot follows it
function loop(tl, svg) {
  const curve = svg.querySelector('.curve');
  const dot = svg.querySelector('.dot');
  const length = curve.getTotalLength();
  const pos = { t: 0.5 };
  const onUpdate = () => {
    const p = curve.getPointAtLength(length * pos.t);
    dot.setAttribute('cx', p.x);
    dot.setAttribute('cy', p.y);
  };
  tl.to(pos, { t: 1, duration: 1.1, onUpdate }).to(pos, { t: 0, duration: 2.2, onUpdate }, '+=.6').to(pos, { t: 0.5, duration: 1.1, onUpdate }, '+=.6');
}

function draw(scene, svg) {
  const curve = svg.querySelector('.curve');
  const length = curve.getTotalLength();
  scene.fromTo(curve, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 0.3);
}
export default function CurveArt() {
  const ref = useScene(loop, draw);
  return (
    <svg ref={ref} viewBox="0 0 400 250">
      <path className="o3" d="M50 40.5h300M50 95.5h300M50 150.5h300M125.5 30v190M200.5 30v190M275.5 30v190"/>
      <path className="o5" d="M50 30v180h310"/>
      <path className="o3 dash" d="M50 210h150M350 40H200"/>
      <path className="o1 curve" d="M50 210C200 210 200 40 350 40"/>
      <circle className="s" cx="200" cy="210" r="5"/>
      <circle className="s" cx="200" cy="40" r="5"/>
      <circle className="a1 dot" cx="200" cy="125" r="9"/>
    </svg>
  );
}
