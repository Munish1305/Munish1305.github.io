import Counter from '../components/Counter.jsx';
import Icon from '../components/Icon.jsx';
import { NewTabLink } from '../components/Links.jsx';
import N8nLogo from '../components/N8nLogo.jsx';
import RisingHeading from '../components/RisingHeading.jsx';
import WorkflowCards from '../components/WorkflowCards.jsx';
import { workflows } from '../data/workflows.js';
import { gsap, useMotion } from '../motion/useMotion.js';

export default function Automation() {
  // The dark panel widens to the full window
  const panel = useMotion((el) => {
    gsap.fromTo(el, { clipPath: 'inset(0% 4% round 32px)' }, { clipPath: 'inset(0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: 0.4 } });
  });
  return (
    <section id="automation" className="auto" ref={panel}>
      <div className="wrap">
        <div className="head">
          <div className="title">
            <RisingHeading>Automation work</RisingHeading>
            <NewTabLink className="n8n-link" href="https://n8n.io/" title="Visit n8n.io" quiet>
              <N8nLogo />
              <span className="vh">Visit n8n.io (opens in a new tab)</span>
            </NewTabLink>
          </div>
          <p className="sub">I build n8n workflows that connect websites, spreadsheets and other tools, so nobody has to copy and paste between them.</p>
        </div>
        <dl className="facts">
          <div><dt>Workflows built</dt><dd><Counter value={37} />+</dd></div>
          <div><dt>Hours of manual work saved a week</dt><dd><Counter value={57} />–<Counter value={75} /></dd></div>
          <div><dt>Apps integrated</dt><dd><Counter value={10} />+</dd></div>
        </dl>
        <WorkflowCards items={workflows.slice(0, 3)} as="h3" />
        <p className="cta"><a className="btn" href="/workflows.html">View all workflows<Icon name="arrow" /></a></p>
      </div>
    </section>
  );
}
