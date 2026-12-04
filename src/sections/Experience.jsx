import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { experience } from '../data/site.js';

const Experience = () => (
  <section id="experience" className="page scroll-mt-20 py-20 md:py-28">
    <SectionHead index="03" label="Experience" title="Where I’ve worked." />
    <ol className="border-b border-line">
      {experience.map((e) => (
        <Reveal as="li" key={e.role} className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10">
          <p className="font-mono text-xs text-muted md:col-span-3 md:pt-2">{e.period}</p>
          <div className="md:col-span-9">
            <h3 className="font-serif text-3xl leading-tight">{e.role}</h3>
            <p className="mt-1 text-muted">{e.org}</p>
            <ul className="mt-5 max-w-2xl space-y-3">
              {e.points.map((pt) => (
                <li key={pt} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-accent">
                  {pt}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {e.tags.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </div>
        </Reveal>
      ))}
    </ol>
  </section>
);

export default Experience;
