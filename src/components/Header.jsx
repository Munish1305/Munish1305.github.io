import Icon from './Icon.jsx';
import { HashLink, SectionLink } from './Links.jsx';
import Menu from './Menu.jsx';

export default function Header() {
  return (
    <>
      <HashLink className="skip" to="main">Skip to content</HashLink>
      <header className="top">
        <div className="pill">
          <SectionLink className="brand" to="home">
            <span aria-hidden="true">MP</span>
            <span className="vh">Munish Prajapati, home</span>
          </SectionLink>
          <Menu aria-label="Main" />
        </div>
        <div className="acts">
          <HashLink className="talk" to="contact">
            <span>Contact me</span>
            <span className="round"><Icon name="ne" /></span>
          </HashLink>
        </div>
      </header>
      <Menu className="dock" aria-label="Sections" />
    </>
  );
}
