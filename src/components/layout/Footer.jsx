import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { profile, SOCIALS } from '@data/profile.js';

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  leetcode: () => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a1.653 1.653 0 0 0 0 2.296l3.854 4.126 5.406 5.788a1.374 1.374 0 0 0 1.922 0l5.406-5.788 3.854-4.126a1.653 1.653 0 0 0 0-2.296L19.844 6.226l-5.406-5.788A1.374 1.374 0 0 0 13.483 0zm-2.866 12.81a1.5 1.5 0 1 1-.002 3.001 1.5 1.5 0 0 1 .002-3.001z" />
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1.5">
          <p className="font-display text-sm font-semibold text-text">{profile.name}</p>
          <p className="flex items-center gap-1.5 text-xs text-text-muted">
            Built with care · <Heart className="h-3 w-3 text-rose-400" /> using React + Tailwind
          </p>
        </div>

        <div className="flex items-center gap-2">
          {SOCIALS.map((s) => {
            const Icon = ICONS[s.id] || (s.id === 'email' ? Mail : null);
            return (
              <motion.a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-subtle hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {Icon ? <Icon /> : <span className="text-xs">{s.label[0]}</span>}
              </motion.a>
            );
          })}
        </div>
      </div>

      <div className="border-t border-border-subtle">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 sm:flex-row">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-text-subtle">
            “Simplicity is the soul of efficiency.” — Austin Freeman
          </p>
        </div>
      </div>
    </footer>
  );
}
