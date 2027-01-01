import EditorPreview from '../components/EditorPreview.jsx';
import Icon from '../components/Icon.jsx';
import { HashLink } from '../components/Links.jsx';
import RisingHeading from '../components/RisingHeading.jsx';
import { site } from '../data/site.js';
import { gsap, useMotion } from '../motion/useMotion.js';

export default function Hero() {
  // The text leaves more slowly than the preview
  const intro = useMotion((el) => {
    gsap.to(el, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: el.closest('.hero'), start: 'top top', end: 'bottom top', scrub: 0.5 } });
  });
  return (
    <div className="hero" id="home">
      <div className="wrap">
        <div className="intro" ref={intro}>
          <RisingHeading as="h1">I build custom <b>WordPress</b> sites and <b>n8n automation</b>.</RisingHeading>
          <p className="lead">I’m Munish Prajapati, a WordPress developer at 7Span in Ahmedabad, India. I turn Figma designs into <b>custom blocks</b>, page builder sites, plugins and <b>WooCommerce</b> stores that clients can edit themselves, and <b>automate</b> repetitive work.</p>
          <p className="cta">
            <HashLink className="btn" to="work">See my work<Icon name="arrow" /></HashLink>
            <a className="btn line" href={site.resume} target="_blank" rel="noopener"><Icon name="doc" />Resume</a>
          </p>
        </div>
        <EditorPreview />
      </div>
    </div>
  );
}
