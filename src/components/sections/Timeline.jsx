import { motion } from 'framer-motion';
import {
  Sparkles,
  GraduationCap,
  Layers,
  Code2,
  Brain,
  Briefcase,
  Rocket,
  Target,
} from 'lucide-react';
import { JOURNEY } from '@data/journey.js';
import Section from '@components/ui/Section.jsx';
import { staggerContainer, fadeUp } from '@animations/variants.js';

const ICONS = { Sparkles, GraduationCap, Layers, Code2, Brain, Briefcase, Rocket, Target };

export default function Timeline() {
  return (
    <Section
      id="timeline"
      eyebrow="Timeline"
      title="How I got here"
      subtitle="A short version of the path — from the first line of code to where I am now."
    >
      <motion.ol
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative ml-3 border-l border-border pl-8 sm:ml-6 sm:pl-10"
      >
        {JOURNEY.map((item, idx) => {
          const Icon = ICONS[item.icon] || Sparkles;
          const isLast = idx === JOURNEY.length - 1;
          return (
            <motion.li
              key={item.title}
              variants={fadeUp}
              className="relative mb-10 last:mb-0"
            >
              <span
                className="absolute -left-[2.65rem] grid h-9 w-9 place-items-center rounded-full border border-border bg-bg-card text-accent sm:-left-[3.4rem]"
                aria-hidden="true"
              >
                <Icon className="h-4 w-4" />
              </span>

              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  {item.year}
                </span>
                {!isLast && (
                  <span className="hidden h-px w-8 bg-border sm:inline-block" aria-hidden="true" />
                )}
                <h3 className="font-display text-base font-semibold text-text">{item.title}</h3>
              </div>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-text-muted">
                {item.description}
              </p>
            </motion.li>
          );
        })}
      </motion.ol>
    </Section>
  );
}
