import Reveal from './Reveal';
import { GALLERY } from '../data';

export default function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="head-row">
          <div>
            <Reveal as="span" className="label">Inside Rana Motors</Reveal>
            <Reveal as="h2" className="sec-title" delay={0.08}>
              Where the <em>work happens</em>
            </Reveal>
          </div>
        </div>

        <Reveal className="gal-grid">
          {GALLERY.map((g, i) => (
            <figure className="g-item" key={i}>
              <img src={g.src} alt={g.cap} />
              <figcaption className="g-cap">{g.cap}</figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}