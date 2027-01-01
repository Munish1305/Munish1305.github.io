import BlockEditorArt from '../components/art/BlockEditorArt.jsx';
import CurveArt from '../components/art/CurveArt.jsx';
import FilterArt from '../components/art/FilterArt.jsx';
import PortalArt from '../components/art/PortalArt.jsx';
import ShopArt from '../components/art/ShopArt.jsx';
import RisingHeading from '../components/RisingHeading.jsx';
import { projects } from '../data/home.js';

const ART = { editor: BlockEditorArt, filter: FilterArt, portal: PortalArt, curve: CurveArt, shop: ShopArt };

export default function Work() {
  return (
    <section id="work" className="tint">
      <div className="wrap">
        <div className="head">
          <RisingHeading>My work</RisingHeading>
          <p className="sub">Work delivered as part of the 7Span team. Client names are withheld for confidentiality.</p>
        </div>
        <div className="cards">
          {projects.map(({ art, title, text, tags }, i) => {
            const Art = ART[art];
            return (
              <article className={i ? 'card' : 'card wide'} key={title}>
                <div className="art" aria-hidden="true"><Art /></div>
                <div className="txt">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <p className="tags">{tags}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
