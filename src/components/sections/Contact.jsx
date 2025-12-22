import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import emailjs from '@emailjs/browser';
import SectionHeading from '../common/SectionHeading';
import { fadeInUp, staggerContainer } from '../../utils/motion';

const Contact = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    let mounted = true;
    import('../../data/profile.json')
      .then(({ default: data }) => {
        if (mounted) setProfile(data);
      })
      .catch(() => {
        if (mounted) setProfile(null);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const socials = [
    profile?.email
      ? { label: 'Email', href: `mailto:${profile.email}`, icon: Mail }
      : null,
    profile?.links?.github
      ? { label: 'GitHub', href: profile.links.github, icon: Github }
      : null,
    profile?.links?.linkedin
      ? { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin }
      : null,
  ].filter(Boolean);

  const [status, setStatus] = useState({ type: null, message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value || value.trim().length === 0) return 'Name is required.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      case 'email':
        if (!value || value.trim().length === 0) return 'Email is required.';
        // Basic email validation pattern
        // eslint-disable-next-line no-useless-escape
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Please enter a valid email address.';
        return '';
      case 'message':
        if (!value || value.trim().length === 0) return 'Message is required.';
        if (value.trim().length < 10) return 'Message must be at least 10 characters.';
        return '';
      default:
        return '';
    }
  };

  const validateForm = (form) => {
    const nameVal = form.elements.namedItem('name')?.value || '';
    const emailVal = form.elements.namedItem('email')?.value || '';
    const messageVal = form.elements.namedItem('message')?.value || '';

    const newErrors = {
      name: validateField('name', nameVal),
      email: validateField('email', emailVal),
      message: validateField('message', messageVal),
    };
    setErrors(newErrors);

    const firstInvalid = Object.entries(newErrors).find(([, msg]) => msg);
    if (firstInvalid) {
      const [fieldName] = firstInvalid;
      const el = form.elements.namedItem(fieldName);
      if (el && typeof el.focus === 'function') {
        el.focus();
      }
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return; // prevent duplicates
    const formEl = formRef.current;
    if (!formEl) return;

    const isValid = validateForm(formEl);
    if (!isValid) return;

    setIsSubmitting(true);
    setStatus({ type: 'pending', message: 'Sending…' });
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formEl, { publicKey: PUBLIC_KEY });
      setStatus({ type: 'success', message: '✅ Message sent successfully!' });
      formEl?.reset();
      setErrors({ name: '', email: '', message: '' });
    } catch {
      setStatus({ type: 'error', message: '⚠️ Message failed to send. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 space-y-12">
      <Motion.div
        className="glass-panel grid gap-12 px-8 py-12 md:grid-cols-[1.1fr,1fr] md:px-12 md:py-16"
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something remarkable together."
            description="Open to collaborations, internships, and full‑stack opportunities."
          />
          <Motion.ul variants={fadeInUp} className="flex flex-wrap gap-4">
            {socials.map(({ label, href, icon }) => {
              const IconComponent = icon;
              return (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-accent-cyan/40 hover:text-accent-cyan dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-200"
                  >
                    <IconComponent className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:scale-110" />
                    {label}
                  </a>
                </li>
              );
            })}
          </Motion.ul>
          <Motion.p variants={fadeInUp} className="text-sm text-slate-600 dark:text-slate-400">
            Prefer a more detailed brief or proposal deck? Send a quick note — I typically respond within
            two business days.
          </Motion.p>
        </div>

        <div className="space-y-3">
          {status.type === 'success' && (
            <Motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-emerald-300/40 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-600/30 dark:bg-emerald-900/40 dark:text-emerald-200"
            >
              {status.message}
            </Motion.div>
          )}
          {status.type === 'error' && (
            <Motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-orange-300/40 bg-orange-50/70 px-4 py-3 text-sm text-orange-800 dark:border-orange-600/30 dark:bg-orange-900/40 dark:text-orange-200"
            >
              {status.message}
            </Motion.div>
          )}
        
          <Motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            variants={fadeInUp}
            className="space-y-4 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-lg dark:border-white/10 dark:bg-slate-950/60"
          >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300" htmlFor="contact-name">
              Name
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                placeholder="Your name"
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'error-name' : undefined}
                onChange={(ev) => {
                  const msg = validateField('name', ev.target.value);
                  setErrors((prev) => ({ ...prev, name: msg }));
                }}
                className="rounded-2xl border border-slate-200/80 bg-white px-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-accent-cyan/50 focus:outline-none focus:ring-2 focus:ring-accent-cyan/60 dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              {errors.name ? (
                <span id="error-name" className="text-sm text-red-500">{errors.name}</span>
              ) : null}
            </label>
            <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300" htmlFor="contact-email">
              Email
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'error-email' : undefined}
                onChange={(ev) => {
                  const msg = validateField('email', ev.target.value);
                  setErrors((prev) => ({ ...prev, email: msg }));
                }}
                className="rounded-2xl border border-slate-200/80 bg-white px-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-accent-cyan/50 focus:outline-none focus:ring-2 focus:ring-accent-cyan/60 dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              {errors.email ? (
                <span id="error-email" className="text-sm text-red-500">{errors.email}</span>
              ) : null}
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300" htmlFor="contact-subject">
            Subject
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Let’s collaborate on..."
              className="rounded-2xl border border-slate-200/80 bg-white px-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-accent-cyan/50 focus:outline-none focus:ring-2 focus:ring-accent-cyan/60 dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300" htmlFor="contact-message">
            Message
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              placeholder="Share project details, goals, or timelines."
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={errors.message ? 'error-message' : undefined}
              onChange={(ev) => {
                const msg = validateField('message', ev.target.value);
                setErrors((prev) => ({ ...prev, message: msg }));
              }}
              className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-accent-cyan/50 focus:outline-none focus:ring-2 focus:ring-accent-cyan/60 dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            {errors.message ? (
              <span id="error-message" className="text-sm text-red-500">{errors.message}</span>
            ) : null}
          </label>
          <button
            type="submit"
            disabled={isSubmitting}
            aria-disabled={isSubmitting ? 'true' : 'false'}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-pink px-7 py-3.5 text-sm font-bold text-white shadow-glow transition hover:shadow-glow-pink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
          </Motion.form>
        </div>
      </Motion.div>
    </section>
  );
};

export default Contact;

