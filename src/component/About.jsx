import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { STATS } from '../data';

function CountUp({ to, suffix = '' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVal(to);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.unobserve(el);
        const start = performance.now();
        const dur = 1600;
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(
            Number.isInteger(to)
              ? Math.round(to * eased)
              : Number((to * eased).toFixed(1))
          );
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return <b ref={ref}>{val.toLocaleString('en-IN')}{suffix}</b>;
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about-grid">
          <Reveal className="about-media">
            <div className="about-outline" />
            <div className="about-frame">
              <img
                className="parallax"
                data-parallax="0.12"
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=80"
                alt="Rana Motors workshop"
              />
            </div>
            <div className="about-badge">
              <b>15+</b>
              <small>Years of<br />Trust</small>
            </div>
          </Reveal>

          <div className="about-text">
            <Reveal as="span" className="label">Welcome to Rana Motors</Reveal>
            <Reveal as="h2" className="sec-title" delay={0.08}>
              Noida's most trusted<br /><em>car workshop</em>
            </Reveal>
            <Reveal as="p" delay={0.16}>
              Since 2010, Rana Motors has been the go-to workshop for thousands of
              car owners in Noida Sector 31 and beyond. Whether it's a routine
              service, an engine overhaul, or an emergency repair — we treat every
              car like our own.
            </Reveal>
            <Reveal as="p" delay={0.22}>
              Our team of certified mechanics uses genuine parts, advanced
              diagnostic tools and honest pricing. No unnecessary upsells. No hidden
              charges. Just quality work that lasts.
            </Reveal>

            <Reveal as="ul" className="about-list" delay={0.28}>
              <li>Certified Multi-Brand Mechanics</li>
              <li>Free Doorstep Pickup &amp; Drop</li>
              <li>Genuine OEM Spare Parts</li>
              <li>Service Warranty on Every Job</li>
            </Reveal>

            <Reveal className="stats" delay={0.34}>
              {STATS.map((s) => (
                <div key={s.label}>
                  <CountUp to={s.to} suffix={s.suffix} />
                  <small>{s.label}</small>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}