import { useEffect, useState } from 'react';

// Returns the id of the section currently crossing the middle band of the viewport.
export const useScrollSpy = (ids, deps = []) => {
  const [active, setActive] = useState(null);
  const key = ids.join('|');

  useEffect(() => {
    const els = key.split('|').map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;
    const visible = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.set(e.target.id, e.target) : visible.delete(e.target.id)));
        // Pick the topmost section inside the band.
        const top = [...visible.values()].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
        setActive(top ? top.id : null);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ...deps]);

  return active;
};
