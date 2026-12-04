import { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Reveal from '../components/Reveal.jsx';
import { profile } from '../data/site.js';
import { copyText } from '../lib/toast.js';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const formEnabled = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const field =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] focus:border-ink focus:outline-none focus:ring-4 focus:ring-accent/10';

const ContactForm = () => {
  const ref = useRef(null);
  const [state, setState] = useState({ status: 'idle', message: '' });

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = ref.current;
    if (!form || state.status === 'sending') return;
    const data = new FormData(form);
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!String(data.get('name') || '').trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      setState({ status: 'error', message: 'Please add your name, a valid email and a message of at least 10 characters.' });
      return;
    }
    setState({ status: 'sending', message: '' });
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
      form.reset();
      setState({ status: 'sent', message: 'Thanks, your message is on its way. I’ll reply by email.' });
    } catch {
      setState({ status: 'error', message: `That didn’t send. Please email me directly at ${profile.email}.` });
    }
  };

  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" className={field} required />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} required />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">Subject</span>
        <input name="subject" type="text" placeholder="Role or topic" className={field} />
      </label>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea name="message" rows={4} placeholder="What would you like to talk about?" className={`${field} resize-y`} required />
      </label>
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" disabled={state.status === 'sending'} className="btn-primary disabled:opacity-60">
          {state.status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {state.message && (
          <p role="status" aria-live="polite" className={`text-sm ${state.status === 'error' ? 'text-accent' : 'text-muted'}`}>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
};

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (await copyText(profile.email, 'Email copied')) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const links = [
    ['LinkedIn', profile.links.linkedin],
    ['GitHub', profile.links.github],
    ['LeetCode', profile.links.leetcode],
    ['Resume (PDF)', profile.resume],
  ];

  return (
    <section id="contact" className="page scroll-mt-20 py-20 md:py-32">
      <Reveal>
        <p className="eyebrow"><span className="text-accent">06</span> — Contact</p>
        <h2 className="display mt-6 text-5xl md:text-8xl">
          Hiring for an SDE role? <em className="text-muted">Let’s talk.</em>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-14 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <p className="text-muted">The fastest way to reach me is email. I reply within a day or two.</p>
          <div className="mt-4 flex items-center gap-3">
            <a href={`mailto:${profile.email}`} className="link-u font-serif text-2xl sm:text-3xl">{profile.email}</a>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy email address"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
          <p className="mt-3 text-sm text-muted">
            or call <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="link-u text-ink">{profile.phone}</a>
          </p>
          <ul className="mt-10 border-b border-line">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between border-t border-line py-4">
                  <span>{label}</span>
                  <ArrowUpRight size={16} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {formEnabled && (
          <Reveal delay={0.06} className="md:col-span-6 md:col-start-7">
            <p className="eyebrow mb-4">Or leave a note</p>
            <ContactForm />
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default Contact;
