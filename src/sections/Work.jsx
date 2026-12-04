import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Architecture from '../components/Architecture.jsx';
import { projects, otherWork } from '../data/projects.js';

const ProjectRow = ({ p, i }) => (
  <Reveal as="article" className="group relative isolate grid gap-8 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16">
    <div aria-hidden className="card pointer-events-none absolute -inset-x-4 inset-y-3 -z-10 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:-inset-x-8" />
    <div className="md:col-span-7">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
        <span className="eyebrow">{p.kicker}</span>
        {p.badge && (
          <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">{p.badge}</span>
        )}
      </div>
      <h3 className="mt-4">
        <Link to={`/work/${p.slug}`} className="display inline-flex items-baseline gap-3 text-4xl md:text-5xl">
          <span className="link-g">{p.name}</span>
          <ArrowRight size={22} className="-translate-x-2 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
        </Link>
      </h3>
      <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-muted">{p.oneLiner}</p>
      <div className="mt-6 hidden max-w-2xl sm:block">
        <Architecture nodes={p.architecture} compact />
      </div>
      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {p.stack.map((t) => (
          <li key={t} className="chip">{t}</li>
        ))}
      </ul>
    </div>

    <div className="flex flex-col justify-between gap-8 md:col-span-5">
      <dl className="divide-y divide-line border-y border-line">
        {p.metrics.map((m) => (
          <div key={m.label} className="flex items-baseline justify-between gap-6 py-4">
            <dt className="text-[13px] leading-snug text-muted">{m.label}</dt>
            <dd className="shrink-0 font-serif text-3xl">{m.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <Link to={`/work/${p.slug}`} className="btn-primary">
          Read case study <ArrowRight size={14} />
        </Link>
        {p.links.live && (
          <a href={p.links.live} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1">
            Live <ArrowUpRight size={13} />
          </a>
        )}
        <a href={p.links.code} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1">
          Code <ArrowUpRight size={13} />
        </a>
      </div>
    </div>
  </Reveal>
);

const Work = () => (
  <section id="work" className="page scroll-mt-20 py-20 md:py-28">
    <SectionHead index="01" label="Selected work" title="Five projects, each with a hard problem at its core.">
      Every project below has a written case study: what broke, what I chose and why, and how I proved the fix. The
      numbers come from my own tests and logs.
    </SectionHead>

    <div className="border-b border-line">
      {projects.map((p, i) => (
        <ProjectRow key={p.slug} p={p} i={i} />
      ))}
    </div>

    <Reveal className="mt-16 grid gap-6 md:grid-cols-12">
      <p className="eyebrow md:col-span-3 md:pt-1">Also built</p>
      <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 md:col-span-9">
        {otherWork.map((w) => (
          <li key={w.name} className="flex flex-col bg-surface p-6 transition-colors hover:bg-bg">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-2xl">{w.name}</h3>
              <span className="font-mono text-[11px] text-muted">{w.stack}</span>
            </div>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{w.note}</p>
            <div className="mt-4 flex gap-5 text-sm">
              <a href={w.live} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1">
                Live <ArrowUpRight size={13} />
              </a>
              <a href={w.code} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1">
                Code <ArrowUpRight size={13} />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
);

export default Work;
