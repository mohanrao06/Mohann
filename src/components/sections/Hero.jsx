import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, Download, Mail, Sparkles } from 'lucide-react';
import { profile, TYPED_ROLES } from '@data/profile.js';
import { useTypewriter } from '@hooks/useTypewriter.js';
import { useScrollTo } from '@hooks/useScrollTo.js';
import Button from '@components/ui/Button.jsx';

export default function Hero() {
  const { text } = useTypewriter(TYPED_ROLES, { typeSpeed: 75, deleteSpeed: 45, holdTime: 1500 });
  const scrollTo = useScrollTo();

  // Subtle mouse parallax for the floating blobs
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const blob1X = useTransform(sx, (v) => v * 20);
  const blob1Y = useTransform(sy, (v) => v * 20);
  const blob2X = useTransform(sx, (v) => v * -30);
  const blob2Y = useTransform(sy, (v) => v * -30);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mx.set(x);
      my.set(y);
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-20"
      aria-label="Hero"
    >
      {/* Dotted background */}
      <div
        className="absolute inset-0 -z-10 bg-dot-grid opacity-60"
        aria-hidden="true"
      />
      {/* Soft accent gradient */}
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-gradient-to-b from-accent/5 via-transparent to-transparent"
        aria-hidden="true"
      />
      {/* Floating blobs that follow the mouse */}
      <motion.div
        aria-hidden="true"
        className="absolute -right-32 top-1/4 -z-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        style={{ x: blob1X, y: blob1Y }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -left-32 bottom-1/4 -z-10 h-72 w-72 rounded-full bg-accent/5 blur-3xl"
        style={{ x: blob2X, y: blob2Y }}
      />

      <div className="container-x grid grid-cols-1 items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-md border border-border bg-bg-card px-3 py-1.5 text-xs text-text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{profile.status}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl font-semibold tracking-tight text-text sm:text-6xl md:text-7xl text-balance"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-br from-text to-text-muted bg-clip-text text-transparent">
              {profile.name.split(' ').slice(0, 2).join(' ')}.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 flex h-9 items-center text-xl text-text-muted md:text-2xl"
          >
            <span className="font-display text-text">A </span>
            <span className="ml-2 font-display text-accent">{text}</span>
            <span className="ml-0.5 inline-block h-6 w-0.5 -translate-y-0.5 animate-cursor-blink bg-accent" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base text-text-muted md:text-lg"
          >
            {profile.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button
              variant="primary"
              size="lg"
              icon={ArrowDown}
              iconRight={undefined}
              onClick={() => scrollTo('projects')}
            >
              View Projects
            </Button>
            <Button
              variant="secondary"
              size="lg"
              icon={Download}
              onClick={() => {
                const a = document.createElement('a');
                a.href = profile.resumeUrl;
                a.download = 'Gedala-Mohan-Rao-Resume.pdf';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
              }}
            >
              Download Resume
            </Button>
            <Button
              variant="ghost"
              size="lg"
              icon={Mail}
              onClick={() => scrollTo('contact')}
            >
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex items-center gap-6 text-xs text-text-muted"
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> {profile.location}
            </span>
            <span className="hidden h-3 w-px bg-border md:inline" />
            <span>Open to SDE / Full Stack roles</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-sm md:col-span-5"
        >
          <div className="animated-border aspect-square w-full overflow-hidden">
            <div className="relative h-full w-full">
              <img
                src={profile.avatar}
                alt={`${profile.name} — profile illustration`}
                className="h-full w-full object-cover"
                loading="eager"
                onError={(e) => {
                  // graceful fallback to initials
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement.classList.add(
                    'grid',
                    'place-items-center',
                    'bg-gradient-to-br',
                    'from-bg-card',
                    'to-bg-subtle'
                  );
                  const span = document.createElement('span');
                  span.className =
                    'font-display text-7xl font-semibold text-text-muted select-none';
                  span.textContent = profile.initials;
                  e.currentTarget.parentElement.appendChild(span);
                }}
              />
            </div>
          </div>
          <div
            className="absolute -bottom-3 -right-3 rounded-md border border-border bg-bg-card px-3 py-2 text-xs font-medium text-text shadow-soft"
            aria-hidden="true"
          >
            <span className="text-accent">●</span> Available 2026
          </div>
        </motion.div>
      </div>

      <button
        onClick={() => scrollTo('about')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-text-muted transition-colors hover:text-text md:flex"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <span className="h-8 w-px animate-pulse bg-text-muted" />
      </button>
    </section>
  );
}
