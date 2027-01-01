import Icon from '../components/Icon.jsx';
import { NewTabLink } from '../components/Links.jsx';
import Rank from '../components/Rank.jsx';
import RisingHeading from '../components/RisingHeading.jsx';
import { education, roles } from '../data/home.js';
import { gsap, ScrollTrigger, useMotion } from '../motion/useMotion.js';

function Role({ title, when, place, map, about, points, achievement, used }) {
  const ref = useMotion((el) => {
    ScrollTrigger.create({ trigger: el, start: 'top 60%', onEnter: () => el.classList.add('reached'), onLeaveBack: () => el.classList.remove('reached') });
  });
  return (
    <div className="role" ref={ref}>
      <div className="rh"><h4>{title}</h4><p className="when">{when}</p></div>
      <p className="org"><NewTabLink href={map} quiet><Icon name="pin" />{place}</NewTabLink></p>
      <p className="about-role">{about}</p>
      <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
      {achievement && <p className="key"><strong>Key achievement:</strong> {achievement}</p>}
      {used && <p className="used"><strong>Worked with:</strong> {used}</p>}
    </div>
  );
}

// A line fills down past each job while you read
function Track() {
  const ref = useMotion((track) => {
    gsap.fromTo(track.firstChild, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: track.parentNode, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } });
  });
  return <span className="track" ref={ref}><i /></span>;
}

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <RisingHeading>Experience and education</RisingHeading>
        <div className="split">
          <h3>Experience</h3>
          <div className="roles">
            {roles.map((role) => <Role key={role.title} {...role} />)}
            <Track />
          </div>
        </div>
        <div className="split edu">
          <h3>Education</h3>
          <div className="learn">
            {education.map(({ title, school, when, ranks }) => (
              <div key={title}>
                <h4>{title}</h4>
                <p>{school}</p>
                <p className="when">{when}</p>
                <ul className="ranks">{ranks.map(({ rank, note }) => <li key={note}><Rank value={rank} />{note}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
