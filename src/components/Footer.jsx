import { menu, profiles, site } from '../data/site.js';
import Icon from './Icon.jsx';
import { NewTabLink, SectionLink } from './Links.jsx';
import RisingHeading from './RisingHeading.jsx';

export default function Footer() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <RisingHeading>Have a WordPress or automation project, or a role in mind?</RisingHeading>
        <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
        <p className="cta">
          <a className="btn" href={site.resume} download><Icon name="doc" />Download resume</a>
        </p>
        <div className="foot-cols">
          <nav aria-label="Footer">
            <h3>Pages</h3>
            <ul>{menu.map(({ id, label }) => <li key={id}><SectionLink to={id}>{label}</SectionLink></li>)}</ul>
          </nav>
          <div>
            <h3>Elsewhere</h3>
            <ul>
              {profiles.map(({ icon, label, href }) => (
                <li key={icon}><NewTabLink href={href}><Icon name={icon} />{label}</NewTabLink></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Based in</h3>
            <p>{site.place}</p>
          </div>
        </div>
        <p className="foot">© 2027 {site.name}</p>
      </div>
    </footer>
  );
}
