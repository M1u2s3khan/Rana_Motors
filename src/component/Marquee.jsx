import { MARQUEE_ITEMS } from '../data';

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {MARQUEE_ITEMS.map((t) => <span key={t}>{t}</span>)}
      </div>
      <div className="marquee-track" aria-hidden="true">
        {MARQUEE_ITEMS.map((t) => <span key={`dup-${t}`}>{t}</span>)}
      </div>
    </div>
  );
}