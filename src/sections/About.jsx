import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';

const notes = [
  ['Validate on the server, always.', 'Hidden buttons and client checks are for comfort. StayScape and ShoppingHub re-check every action on the server.'],
  ['Check, then check again.', '“Check availability, then save” is not atomic. Concurrency has to be designed for, then tested with real simultaneous requests.'],
  ['Verify from a clean clone.', 'An over-broad .gitignore once hid my backend models; the project only worked on my machine. Now I test a fresh clone before calling it done.'],
  ['A test that cannot fail is not a test.', 'I found an auth script that printed “all passing” after failures, and fixed it to count failures and exit non-zero.'],
];

const About = () => (
  <section id="about" className="scroll-mt-20 border-t border-line bg-surface">
    <div className="page py-20 md:py-28">
      <SectionHead index="05" label="About" title="A bit about me." />
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-4">
          <figure>
            <img
              src="/portrait.jpg"
              alt="Portrait of S Balaji Rao"
              width="800"
              height="1000"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl border border-line object-cover grayscale-[15%]"
            />
            <figcaption className="mt-3 font-mono text-[11px] text-muted">Vijayawada, India</figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.06} className="md:col-span-8">
          <div className="max-w-2xl space-y-5 text-[17px] leading-relaxed">
            <p>
              I’m Balaji, originally from Odisha and now in my final year of Computer Science at KL University,
              Vijayawada. Some of my first real projects were for people around me: a landing page for a diagnostic lab
              and an ordering site for a tiffin service. I’ve kept building since.
            </p>
            <p className="text-muted">
              What I enjoy most is the work that starts after something “works”: reading my own code like an attacker,
              racing two requests at the same row, and writing the test that keeps the fix in place. That habit is why
              my case studies talk about lock ordering and refresh-token reuse rather than colour palettes.
            </p>
            <p className="text-muted">
              I practise problem solving on LeetCode (1650+) and CodeChef (1450+), led the grievance cell in my student
              council, and use AI tools like Claude Code openly as part of how I build, while owning every design
              decision and test.
            </p>
          </div>

          <p className="eyebrow mb-4 mt-12">Things I’ve learned the hard way</p>
          <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {notes.map(([t, b]) => (
              <li key={t} className="bg-surface p-5">
                <p className="font-medium">{t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
