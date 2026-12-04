import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import Architecture from '../components/Architecture.jsx';
import NotFound from './NotFound.jsx';
import { getProject, projects } from '../data/projects.js';
import { useScrollSpy } from '../lib/useScrollSpy.js';

const SECTIONS = [
  ['problem', 'Problem'],
  ['architecture', 'Architecture'],
  ['scope', 'Scope'],
  ['decisions', 'Decisions'],
  ['verification', 'Verification'],
  ['next', 'Next'],
];

const readingMinutes = (p) => {
  const text = [p.oneLiner, p.problem, ...p.built, ...p.verification, ...p.decisions.flatMap((d) => [d.title, d.problem, d.solution])].join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
};

const SectionBar = ({ slug }) => {
  const active = useScrollSpy(SECTIONS.map(([id]) => id), [slug]);
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 border-b border-line bg-bg/85 backdrop-blur-md">
      <ul className="page flex gap-1 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SECTIONS.map(([id, label]) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              onClick={(e) => go(e, id)}
              aria-current={active === id ? 'location' : undefined}
              className={`block rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                active === id ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

const Block = ({ id, label, title, children }) => (
  <Reveal as="section" id={id} className="scroll-mt-32 grid gap-6 border-t border-line py-14 md:grid-cols-12 md:gap-10 md:py-20">
    <div className="md:col-span-4">
      <p className="eyebrow">{label}</p>
      {title && <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">{title}</h2>}
    </div>
    <div className="md:col-span-8">{children}</div>
  </Reveal>
);

const Dash = ({ items }) => (
  <ul className="space-y-3">
    {items.map((it) => (
      <li key={it} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-accent">
        {it}
      </li>
    ))}
  </ul>
);

const CaseStudy = () => {
  const { slug } = useParams();
  const p = getProject(slug);

  useEffect(() => {
    if (p) document.title = `${p.name} · Case study · S Balaji Rao`;
  }, [p]);

  if (!p) return <NotFound />;

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article>
      <header className="page pb-14 pt-10 md:pb-20 md:pt-14">
        <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
          <ArrowLeft size={14} /> All work
        </Link>

        <Reveal className="mt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-accent">{String(idx + 1).padStart(2, '0')}</span>
            <span className="eyebrow">{p.kicker}</span>
            {p.badge && <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">{p.badge}</span>}
            <span className="font-mono text-[11px] text-muted">· {readingMinutes(p)} min read</span>
          </div>
          <h1 className="display mt-5 text-6xl md:text-8xl">{p.name}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted md:text-2xl md:leading-relaxed">{p.oneLiner}</p>
        </Reveal>

        <Reveal delay={0.08} className="card mt-12 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-4">
          <div className="bg-surface p-6">
            <p className="eyebrow">Role</p>
            <p className="mt-2 text-sm leading-relaxed">{p.meta.role}</p>
          </div>
          <div className="bg-surface p-6">
            <p className="eyebrow">Platform</p>
            <p className="mt-2 text-sm leading-relaxed">{p.meta.platform}</p>
            {p.meta.patent && <p className="mt-2 text-sm leading-relaxed text-muted">{p.meta.patent}</p>}
          </div>
          <div className="bg-surface p-6">
            <p className="eyebrow">Stack</p>
            <p className="mt-2 text-sm leading-relaxed">{p.stack.join(', ')}</p>
          </div>
          <div className="flex flex-col gap-2 bg-surface p-6">
            <p className="eyebrow">Links</p>
            {p.links.live && (
              <a href={p.links.live} target="_blank" rel="noreferrer" className="link-u mt-1 inline-flex w-fit items-center gap-1 text-sm">
                Live app <ArrowUpRight size={13} />
              </a>
            )}
            <a href={p.links.code} target="_blank" rel="noreferrer" className="link-u inline-flex w-fit items-center gap-1 text-sm">
              Source on GitHub <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>
      </header>

      <div className="border-y border-line bg-surface">
        <dl className="page grid gap-px md:grid-cols-3">
          {p.metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.05} className={`py-10 md:px-8 ${i > 0 ? 'border-t border-line md:border-l md:border-t-0' : ''} ${i === 0 ? 'md:pl-0' : ''}`}>
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <span className="block font-serif text-5xl md:text-6xl">{m.value}</span>
                <span className="mt-2 block text-sm text-muted">{m.label}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>

      <SectionBar slug={p.slug} />
      <div className="page">
        <Block id="problem" label="The problem" title="Why it was hard">
          <p className="text-[17px] leading-relaxed">{p.problem}</p>
        </Block>

        <Block id="architecture" label="Architecture" title="How it fits together">
          <Architecture nodes={p.architecture} />
        </Block>

        <Block id="scope" label="What I built" title="Scope">
          <Dash items={p.built} />
        </Block>

        <Reveal as="section" id="decisions" className="scroll-mt-32 border-t border-line py-14 md:py-20">
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <p className="eyebrow">Engineering decisions</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">The hard parts</h2>
            </div>
          </div>
          <ol className="card mt-10 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-2">
            {p.decisions.map((d, i) => (
              <li key={d.title} className="flex flex-col bg-surface p-7 md:p-9">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-serif text-2xl leading-snug md:text-[1.7rem]">{d.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink">Problem · </span>
                  {d.problem}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">Solution · </span>
                  {d.solution}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Block id="verification" label="Verification" title="How I proved it">
          <Dash items={p.verification} />
        </Block>

        <Block id="next" label="What’s next" title="If I kept going">
          <ul className="flex flex-wrap gap-2">
            {p.next.map((n) => <li key={n} className="chip !px-3 !py-1.5 !text-xs">{n}</li>)}
          </ul>
        </Block>
      </div>

      <Link to={`/work/${next.slug}`} className="group block border-t border-line">
        <div className="page flex items-end justify-between gap-6 py-16 md:py-24">
          <div>
            <p className="eyebrow">Next case study</p>
            <p className="display mt-4 text-5xl md:text-7xl"><span className="link-g">{next.name}</span></p>
            <p className="mt-3 text-muted">{next.kicker}</p>
          </div>
          <ArrowRight size={36} strokeWidth={1.25} className="mb-3 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-2" />
        </div>
      </Link>
    </article>
  );
};

export default CaseStudy;
