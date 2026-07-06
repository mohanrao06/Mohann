import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Github, Linkedin, Twitter, CheckCircle2, AlertCircle } from 'lucide-react';
import { profile, SOCIALS } from '@data/profile.js';
import { sendContactEmail } from '@services/email.js';
import Section from '@components/ui/Section.jsx';
import Input from '@components/ui/Input.jsx';
import Button from '@components/ui/Button.jsx';
import { validateForm } from '@utils/validation.js';
import { cn } from '@utils/cn.js';

const SCHEMA = {
  name: [(v) => (v && v.trim() ? null : 'Name is required')],
  email: [(v) => (v && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'Valid email is required')],
  message: [(v) => (v && v.trim().length >= 10 ? null : 'Message must be at least 10 characters')],
};

const ICONS = { github: Github, linkedin: Linkedin, twitter: Twitter };

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [serverError, setServerError] = useState(null);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: null }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validateForm(values, SCHEMA);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStatus('sending');
    setServerError(null);
    try {
      await sendContactEmail(values);
      setStatus('sent');
      setValues({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setServerError(err.message);
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something"
      subtitle="Have an opportunity, an idea, or just want to say hi? I'd love to hear from you."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          onSubmit={onSubmit}
          noValidate
          className="space-y-4 lg:col-span-7"
          aria-label="Contact form"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              name="name"
              label="Your name"
              value={values.name}
              onChange={onChange}
              error={errors.name}
              autoComplete="name"
            />
            <Input
              type="email"
              name="email"
              label="Email"
              value={values.email}
              onChange={onChange}
              error={errors.email}
              autoComplete="email"
            />
          </div>

          <Input
            name="message"
            label="Message"
            multiline
            value={values.message}
            onChange={onChange}
            error={errors.message}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-text-muted">
              I usually reply within a couple of days.
            </p>
            <Button
              type="submit"
              variant="primary"
              size="md"
              icon={status === 'sending' ? null : Send}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </Button>
          </div>

          {status === 'sent' && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600 dark:text-emerald-400"
            >
              <CheckCircle2 className="h-4 w-4" /> Thanks — your message is on its way.
            </div>
          )}
          {status === 'error' && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-md border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-600 dark:text-rose-400"
            >
              <AlertCircle className="h-4 w-4" />
              <span>
                Could not send: {serverError || 'unknown error'}. You can also email me directly at{' '}
                <a className="underline" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                .
              </span>
            </div>
          )}
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-4 lg:col-span-5"
        >
          <div className="rounded-lg border border-border bg-bg-card p-6">
            <h3 className="font-display text-base font-semibold text-text">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-accent/10 text-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-text-muted">Email</p>
                  <a
                    className="font-medium text-text transition-colors hover:text-accent"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-accent/10 text-accent">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-text-muted">Based in</p>
                  <p className="font-medium text-text">{profile.location}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-bg-card p-6">
            <h3 className="font-display text-base font-semibold text-text">Find me online</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIALS.map((s) => {
                const Icon = ICONS[s.id];
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex items-center gap-2 rounded-md border border-border bg-bg-subtle px-3 py-2 text-sm font-medium text-text-muted',
                      'transition-colors hover:border-text-subtle hover:text-text'
                    )}
                  >
                    {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                    {s.label}
                  </a>
                );
              })}
            </div>
          </div>
        </motion.aside>
      </div>
    </Section>
  );
}
