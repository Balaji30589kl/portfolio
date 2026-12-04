import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Copy, FileText, Hash, Moon, Search } from 'lucide-react';
import { projects } from '../data/projects.js';
import { profile } from '../data/site.js';
import { toggleTheme } from '../lib/theme.js';
import { copyText } from '../lib/toast.js';

const scrollToSection = (navigate, id) => {
  navigate(`/#${id}`);
  // Also scroll directly, in case the URL already had this hash.
  setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
};

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const restoreRef = useRef(null);
  const navigate = useNavigate();

  const commands = useMemo(
    () => [
      ...projects.map((p) => ({
        group: 'Case studies',
        label: p.name,
        hint: p.kicker,
        icon: ArrowRight,
        keywords: p.stack.join(' '),
        run: () => navigate(`/work/${p.slug}`),
      })),
      ...['work', 'experience', 'about', 'contact'].map((id) => ({
        group: 'Sections',
        label: id[0].toUpperCase() + id.slice(1),
        icon: Hash,
        run: () => scrollToSection(navigate, id),
      })),
      { group: 'Actions', label: 'Copy email address', hint: profile.email, icon: Copy, run: () => copyText(profile.email, 'Email copied') },
      { group: 'Actions', label: 'Open resume (PDF)', icon: FileText, run: () => window.open(profile.resume, '_blank', 'noopener') },
      { group: 'Actions', label: 'Toggle light / dark theme', icon: Moon, keywords: 'dark light mode', run: toggleTheme },
      { group: 'Links', label: 'GitHub', icon: ArrowUpRight, run: () => window.open(profile.links.github, '_blank', 'noopener') },
      { group: 'Links', label: 'LinkedIn', icon: ArrowUpRight, run: () => window.open(profile.links.linkedin, '_blank', 'noopener') },
      { group: 'Links', label: 'LeetCode', icon: ArrowUpRight, run: () => window.open(profile.links.leetcode, '_blank', 'noopener') },
    ],
    [navigate],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.hint ?? ''} ${c.group} ${c.keywords ?? ''}`.toLowerCase().includes(q));
  }, [commands, query]);

  // Global shortcut and external "open" events.
  useEffect(() => {
    const show = () => {
      restoreRef.current = document.activeElement;
      setQuery('');
      setIndex(0);
      setOpen(true);
    };
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => {
          if (!v) { restoreRef.current = document.activeElement; setQuery(''); setIndex(0); }
          return !v;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('app:palette', show);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('app:palette', show);
    };
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
    if (restoreRef.current instanceof HTMLElement) restoreRef.current.focus();
    return undefined;
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  const run = (cmd) => {
    setOpen(false);
    // Run after the dialog closes so focus restore and scrolling don't fight.
    setTimeout(() => cmd.run(), 0);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => (results.length ? (i + 1) % results.length : 0)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0)); }
    else if (e.key === 'Enter' && results[index]) { e.preventDefault(); run(results[index]); }
    else if (e.key === 'Tab') e.preventDefault(); // keep focus inside the dialog
  };

  const Overlay = motion.div;
  const Panel = motion.div;
  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <Overlay
          className="fixed inset-0 z-[80] flex items-start justify-center bg-ink/25 px-4 pt-[12vh] backdrop-blur-[2px] dark:bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <Panel
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} className="shrink-0 text-muted" />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
                placeholder="Jump to a project, section or action…"
                className="h-14 w-full bg-transparent text-[15px] text-ink placeholder:text-muted/80 focus:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[index] ? `palette-opt-${index}` : undefined}
                aria-autocomplete="list"
              />
              <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">Esc</kbd>
            </div>
            <ul id="palette-list" ref={listRef} role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matches for “{query}”.</li>}
              {results.map((c, i) => {
                const Icon = c.icon;
                const header = c.group !== lastGroup;
                lastGroup = c.group;
                return (
                  <li key={`${c.group}-${c.label}`} role="presentation">
                    {header && <p className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted first:pt-1">{c.group}</p>}
                    <div
                      id={`palette-opt-${i}`}
                      role="option"
                      aria-selected={i === index}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(c)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${i === index ? 'bg-bg text-ink' : 'text-ink/90'}`}
                    >
                      <Icon size={15} className={i === index ? 'text-accent' : 'text-muted'} />
                      <span className="flex-1">{c.label}</span>
                      {c.hint && <span className="truncate pl-4 text-xs text-muted">{c.hint}</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-muted">
              <span>↑↓ navigate</span><span>↵ open</span><span>esc close</span>
            </div>
          </Panel>
        </Overlay>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
