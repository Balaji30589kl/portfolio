import { Fragment } from 'react';

// A small, honest system diagram built from each project's documented architecture.
const Architecture = ({ nodes, compact = false }) => (
  <ol className={`flex flex-col gap-2 sm:flex-row sm:items-stretch ${compact ? 'sm:gap-1.5' : 'sm:gap-2'}`} aria-label="System architecture">
    {nodes.map((n, i) => (
      <Fragment key={n.label}>
        <li className={`card flex-1 rounded-lg ${compact ? 'px-3 py-2.5' : 'px-4 py-3.5'}`}>
          <p className={`font-medium ${compact ? 'text-[13px]' : 'text-sm'}`}>{n.label}</p>
          <p className="mt-0.5 font-mono text-[11px] leading-snug text-muted">{n.sub}</p>
        </li>
        {i < nodes.length - 1 && (
          <li aria-hidden className="flex items-center justify-center font-mono text-xs text-muted">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </li>
        )}
      </Fragment>
    ))}
  </ol>
);

export default Architecture;
