import Reveal from './Reveal.jsx';

const SectionHead = ({ index, label, title, children }) => (
  <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
    <p className="eyebrow md:col-span-3 md:pt-3">
      <span className="text-accent">{index}</span> — {label}
    </p>
    <div className="md:col-span-9">
      <h2 className="display text-4xl md:text-6xl">{title}</h2>
      {children && <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">{children}</p>}
    </div>
  </Reveal>
);

export default SectionHead;
