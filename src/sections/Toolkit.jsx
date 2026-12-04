import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { skills, credentials, education } from '../data/site.js';

const Toolkit = () => (
  <section className="page py-20 md:py-28">
    <SectionHead index="04" label="Toolkit & credentials" title="What I work with, and what backs it up." />

    <div className="grid gap-16 md:grid-cols-12 md:gap-10">
      <Reveal className="md:col-span-7">
        <p className="eyebrow mb-4">Skills, as used in the projects above</p>
        <dl className="border-b border-line">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
              <dt className="text-sm text-muted">{s.group}</dt>
              <dd className="text-[15px] leading-relaxed">{s.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={0.08} className="md:col-span-5">
        <p className="eyebrow mb-4">Patent, certifications, education</p>
        <ul className="space-y-3">
          {credentials.map((c) => {
            const body = (
              <>
                <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                  {c.kind}
                  {c.href && (c.internal ? <ArrowRight size={13} /> : <ArrowUpRight size={13} />)}
                </p>
                <p className="mt-2 font-medium leading-snug">{c.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{c.detail}</p>
              </>
            );
            const cls = 'card block rounded-xl p-5 transition-[border-color,transform] duration-200';
            if (!c.href) return <li key={c.title} className={cls}>{body}</li>;
            return (
              <li key={c.title}>
                {c.internal ? (
                  <Link to={c.href} className={`${cls} hover:-translate-y-0.5 hover:border-ink`}>{body}</Link>
                ) : (
                  <a href={c.href} target="_blank" rel="noreferrer" className={`${cls} hover:-translate-y-0.5 hover:border-ink`}>{body}</a>
                )}
              </li>
            );
          })}
          <li className="rounded-xl border border-line p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">Education</p>
            <p className="mt-2 font-medium">{education.school}</p>
            <p className="mt-1.5 text-[13px] text-muted">
              {education.degree} · {education.period} · {education.score}
            </p>
          </li>
        </ul>
      </Reveal>
    </div>
  </section>
);

export default Toolkit;
