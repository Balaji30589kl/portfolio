import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import HashLink from '../components/HashLink.jsx';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { profile, signals } from '../data/site.js';

const Hero = () => {
  const reduce = useReducedMotion();
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  });

  return (
    <section className="relative">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-x-0 -top-16 bottom-0 -z-10" />
      <div className="page pb-16 pt-14 md:pb-24 md:pt-24">
      <Motion.p {...fade(0)} className="eyebrow flex items-center gap-2.5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        {profile.status}
      </Motion.p>

      <div className="mt-8 grid gap-12 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <Motion.h1 {...fade(0.05)} className="display text-[3.4rem] sm:text-7xl lg:text-[6.4rem]">
            I build full-stack products,{' '}
            <em className="text-muted">then I try to break&nbsp;them.</em>
          </Motion.h1>
          <Motion.p {...fade(0.15)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            I’m <span className="text-ink">S Balaji Rao</span>, a final-year Computer Science student at KL University. I ship
            web apps end to end, React and Next.js on the front, Node, Express and Spring Boot on the back, and I put
            most of my effort into the parts that fail: auth, concurrency, money and tests.
          </Motion.p>
          <Motion.div {...fade(0.22)} className="mt-10 flex flex-wrap items-center gap-3">
            <HashLink to="/#work" className="btn-primary">
              See my work <ArrowDown size={14} />
            </HashLink>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
              Resume <ArrowUpRight size={14} />
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost">
              GitHub <ArrowUpRight size={14} />
            </a>
          </Motion.div>
        </div>

        <Motion.aside {...fade(0.3)} className="card rounded-2xl p-6 md:col-span-4" aria-label="Now">
          <p className="eyebrow">Right now</p>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-muted">Studying</dt>
              <dd className="mt-0.5">B.Tech CSE, final year · KL University</dd>
            </div>
            <div>
              <dt className="text-muted">Recently</dt>
              <dd className="mt-0.5">
                Filed a patent for{' '}
                <Link to="/work/studynest" className="link-u text-accent">StudyNest</Link>, an AI focus browser
              </dd>
            </div>
            <div>
              <dt className="text-muted">Last shipped</dt>
              <dd className="mt-0.5">
                <Link to="/work/fitrack" className="link-u text-accent">FiTrack</Link> v3, live with CI
              </dd>
            </div>
            <div>
              <dt className="text-muted">Looking for</dt>
              <dd className="mt-0.5">SDE roles at product companies</dd>
            </div>
          </dl>
        </Motion.aside>
      </div>

      <Motion.dl {...fade(0.38)} className="mt-20 grid grid-cols-2 gap-px border-y border-line bg-line md:grid-cols-4">
        {signals.map((s) => (
          <div key={s.label} className="bg-bg py-6 pr-4 [&:nth-child(even)]:pl-5 md:[&:not(:first-child)]:pl-6">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-serif text-3xl md:text-4xl">{s.value}</span>
              <span className="mt-1.5 block text-[13px] leading-snug text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </Motion.dl>
      </div>
    </section>
  );
};

export default Hero;
