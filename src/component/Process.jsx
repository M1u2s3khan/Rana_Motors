import Reveal from './Reveal';
import { PROCESS } from '../data';

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="head-row">
          <div>
            <Reveal as="span" className="label">How It Works</Reveal>
            <Reveal as="h2" className="sec-title" delay={0.08}>
              Simple. Fast. <em>Transparent.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="sec-sub" delay={0.14}>
            Four easy steps from your first call to getting your car back on the
            road — with zero surprises along the way.
          </Reveal>
        </div>

        <div className="proc-grid">
          {PROCESS.map((p, i) => (
            <Reveal className="proc-card" key={p.num} delay={i * 0.1}>
              <div className="proc-num">{p.num}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}