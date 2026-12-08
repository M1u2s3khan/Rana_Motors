import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 6500);
    return () => clearInterval(t);
  }, []);

  const pick = (i) => setIdx((i + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="section testimonials">
      <div className="container">
        <div className="tst-wrap">
          <Reveal as="span" className="label">Happy Customers</Reveal>

          <Reveal className="tst-slider" delay={0.1}>
            {TESTIMONIALS.map((t, i) => (
              <blockquote key={t.name} className={`tst ${i === idx ? 'active' : ''}`}>
                <div className="tst-stars">★★★★★</div>
                <p>“{t.quote}”</p>
                <cite>
                  <b>{t.name}</b>
                  {t.loc}
                </cite>
              </blockquote>
            ))}
          </Reveal>

          <div className="tst-dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={i === idx ? 'on' : ''}
                aria-label={`Slide ${i + 1}`}
                onClick={() => pick(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}