import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Command, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import HashLink from './HashLink.jsx';
import { profile } from '../data/site.js';
import { openPalette, paletteHint } from '../lib/palette.js';
import { useScrollSpy } from '../lib/useScrollSpy.js';

const items = [
  { label: 'Work', id: 'work' },
  { label: 'Experience', id: 'experience' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const onHome = location.pathname === '/';
  const active = useScrollSpy(onHome ? items.map((i) => i.id) : [], [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating.
  const [menuKey, setMenuKey] = useState(location.key);
  if (menuKey !== location.key) {
    setMenuKey(location.key);
    setOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-bg/80 shadow-[0_1px_0_rgb(var(--ink)/0.02),0_8px_24px_-18px_rgb(var(--ink)/0.25)] backdrop-blur-md dark:shadow-none'
          : 'border-b border-transparent'
      }`}
    >
      <div className="page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-baseline gap-2" aria-label="S Balaji Rao, home">
          <span className="font-serif text-2xl italic leading-none">Balaji Rao</span>
          <span className="hidden font-mono text-[11px] text-muted sm:inline">/ software engineer</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {items.map((it) => {
            const isActive = onHome && active === it.id;
            return (
              <HashLink
                key={it.id}
                to={`/#${it.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  isActive ? 'bg-ink/[0.06] text-ink dark:bg-ink/10' : 'text-muted hover:text-ink'
                }`}
              >
                {it.label}
              </HashLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command menu"
            className="hidden h-9 items-center gap-2 rounded-full border border-line bg-surface/60 pl-3 pr-2 text-xs text-muted transition-colors hover:border-ink hover:text-ink lg:inline-flex"
          >
            <Command size={13} /> Quick jump
            <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px]">{paletteHint}</kbd>
          </button>
          <ThemeToggle />
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary hidden !py-2 sm:inline-flex">
            Resume <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="page border-t border-line pb-6 pt-2 md:hidden" aria-label="Mobile">
          {items.map((it) => (
            <HashLink key={it.id} to={`/#${it.id}`} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-4 font-serif text-2xl">
              {it.label}
            </HashLink>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary">
              Download resume <ArrowUpRight size={14} />
            </a>
            <button type="button" onClick={() => { setOpen(false); openPalette(); }} className="btn-ghost">
              <Command size={14} /> Quick jump
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Nav;
