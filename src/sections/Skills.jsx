import Chips from '../components/Chips.jsx';
import { NewTabLink } from '../components/Links.jsx';
import RisingHeading from '../components/RisingHeading.jsx';
import { certificates, certificatesUrl, newerSkills, skills } from '../data/home.js';

const Notes = ({ items }) => <ul>{items.map(({ title, note }) => <li key={title}><strong>{title}</strong>{note}</li>)}</ul>;

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="split">
          <RisingHeading>Skills and learning</RisingHeading>
          <dl className="rows">
            {skills.map(({ label, ...chips }) => <div key={label}><dt>{label}</dt><dd><Chips {...chips} /></dd></div>)}
          </dl>
        </div>
        <div className="split learned">
          <h3>What I’ve learned</h3>
          <div className="learn">
            <div>
              <h4>Certificates and courses</h4>
              <Notes items={certificates} />
              <p className="see"><NewTabLink href={certificatesUrl} quiet>View my certificates on LinkedIn</NewTabLink></p>
            </div>
            <div>
              <h4>Newer skills</h4>
              <Notes items={newerSkills} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
