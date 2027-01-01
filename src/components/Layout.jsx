import { usePageMotion } from '../motion/usePageMotion.js';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import { OnHome } from './Links.jsx';

export default function Layout({ home = false, children }) {
  usePageMotion();
  return (
    <OnHome value={home}>
      <Header />
      {home ? <main id="main">{children}</main> : <main id="main" className="sub-page"><div className="wrap">{children}</div></main>}
      <Footer />
      <i className="progress" />
    </OnHome>
  );
}
