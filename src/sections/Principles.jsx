import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { principles } from '../data/site.js';

const Principles = () => (
  <section className="border-y border-line bg-surface">
    <div className="page py-20 md:py-28">
      <SectionHead index="02" label="Why hire me" title={<>What you get on <em>day one.</em></>}>
        Four habits that show up in every project above, each backed by something you can open and check.
      </SectionHead>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {principles.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05} className="bg-surface p-8 md:p-10">
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-4 font-serif text-3xl leading-tight">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Principles;
