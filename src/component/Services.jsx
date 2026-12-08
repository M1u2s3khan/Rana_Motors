import Reveal from './Reveal';
import { SERVICES } from '../data';

const ICONS = {
  wrench: <svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-.7-.7-2.1 2.3-2.3Z" /></svg>,
  engine: <svg viewBox="0 0 24 24"><path d="M3 12h2V8h4V6h6v2h4v4h2v4h-2v2H9l-2-2H3v-4Z" /><circle cx="12" cy="12" r="1.5" /></svg>,
  brake: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></svg>,
  snow: <svg viewBox="0 0 24 24"><path d="M12 2v20M4 6l16 12M20 6L4 18" /><path d="m9 4 3 2 3-2M9 20l3-2 3 2M3 9l3 1-1 3M21 15l-3-1 1-3M3 15l3-1-1-3M21 9l-3 1 1 3" /></svg>,
  wheel: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="M12 3v5M12 16v5M3 12h5M16 12h5" /></svg>,
  spray: <svg viewBox="0 0 24 24"><path d="M9 8h6v13H9zM11 8V4h2v4M15 6l4-2M15 10l4 2M15 14l4-2M15 18l4 2" /></svg>,
  battery: <svg viewBox="0 0 24 24"><rect x="3" y="8" width="16" height="10" rx="1" /><path d="M7 8V6h3v2M13 8V6h3v2M21 12v2" /><path d="M11 11v4M9 13h4" /></svg>,
  drop: <svg viewBox="0 0 24 24"><path d="M12 3c-4 5-7 8-7 12a7 7 0 0 0 14 0c0-4-3-7-7-12Z" /></svg>,
  spring: <svg viewBox="0 0 24 24"><path d="M8 3h8M8 21h8M8 6c2-2 6-2 8 0s-6 2-6 4 6 2 6 4-6 2-6 4 6 2 6 4H8" /></svg>,
};

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="head-row">
          <div>
            <Reveal as="span" className="label">What We Do</Reveal>
            <Reveal as="h2" className="sec-title" delay={0.08}>
              Complete car<br /><em>care &amp; repair</em>
            </Reveal>
          </div>
          <Reveal as="p" className="sec-sub" delay={0.14}>
            From a quick oil change to a full engine overhaul — we handle everything
            under one roof. Genuine parts. Certified mechanics. Honest pricing.
          </Reveal>
        </div>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <Reveal as="article" className="service-card" key={s.id} delay={(i % 3) * 0.08}>
              <span className="svc-num">0{i + 1}</span>
              <div className="svc-ico">{ICONS[s.icon]}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="svc-meta">
                <span className="svc-price">
                  {s.price} <small>onwards</small>
                </span>
                <a href="#booking" className="svc-link">
                  Book
                  <svg width="14" height="10" viewBox="0 0 15 10" fill="none">
                    <path d="M0 5h13M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}