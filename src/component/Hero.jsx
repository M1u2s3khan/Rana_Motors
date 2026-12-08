import { useEffect, useRef, useState } from 'react';
import { SLIDES } from '../data';

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    if (SLIDES.length <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const content = contentRef.current;
        if (content && window.scrollY < window.innerHeight) {
          content.style.transform = `translate3d(0, ${window.scrollY * 0.28}px, 0)`;
          content.style.opacity = String(
            Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.85))
          );
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-slides">
        {SLIDES.map((src, i) => (
          <div
            key={src}
            className={`slide ${i === idx ? 'active' : ''}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>
      <div className="hero-overlay" />
      <div className="hero-grain" />

      <div className="hero-content" ref={contentRef}>
        <div className="hero-eyebrow anim" style={{ '--dl': '.15s' }}>
          Noida · Sector 31 · Since 2010
        </div>
        <h1 className="anim" style={{ '--dl': '.3s' }}>
          Your Car.<br /><span>Our Obsession.</span>
        </h1>
        <p className="hero-sub anim" style={{ '--dl': '.5s' }}>
          Noida Sector 31's trusted multi-brand car workshop. Certified mechanics,
          genuine parts, and honest pricing — for every make and model.
        </p>
        <div className="hero-cta anim" style={{ '--dl': '.68s' }}>
          <a href="#booking" className="btn btn-fill"><span>Book a Service</span></a>
          <a href="#services" className="btn btn-ghost"><span>Our Services</span></a>
        </div>
      </div>

      <div className="hero-strip">
        <div><b>15+</b><small>Years Experience</small></div>
        <div><b>5000+</b><small>Cars Serviced</small></div>
        <div><b>4.9★</b><small>Google Rating</small></div>
        <div><b>100%</b><small>Genuine Parts</small></div>
      </div>
    </section>
  );
}