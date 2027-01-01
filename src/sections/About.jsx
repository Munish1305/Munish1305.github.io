import { Fragment } from 'react';
import RisingHeading from '../components/RisingHeading.jsx';
import { gsap, useMotion } from '../motion/useMotion.js';

const OPENING = 'I’m a WordPress developer who works on both sides of a website and likes getting rid of repetitive work.';

export default function About() {
  // The opening sentence fills in word by word while you scroll
  const opening = useMotion((el) => {
    gsap.fromTo(el.children, { opacity: 0.3 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 50%', scrub: 0.4 } });
  });
  return (
    <section id="about">
      <div className="wrap split">
        <RisingHeading>About</RisingHeading>
        <div>
          <p className="big" ref={opening}>
            {OPENING.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span>{word}</span></Fragment>)}
          </p>
          <div className="more">
            <p>On the front end I match the Figma design and add motion. On the back end I write the PHP, custom fields, search and filters that make the site useful, then hand over something the client can edit without touching code.</p>
            <p>I joined 7Span as an intern in January 2024 and stayed on as a software engineer. I also build n8n workflows, so teams don’t have to copy and paste between tools. Running student placements at L.J. University taught me to stay organised and talk clearly with people.</p>
          </div>
          <p className="off">Outside work: football, badminton, chess, drawing and gaming.</p>
        </div>
      </div>
    </section>
  );
}
