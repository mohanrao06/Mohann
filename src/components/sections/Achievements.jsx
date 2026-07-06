import { motion } from 'framer-motion';
import { Trophy, Award, Code2, BadgeCheck, GitBranch, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS } from '@data/achievements.js';
import Section from '@components/ui/Section.jsx';
import { staggerContainer, fadeUp } from '@animations/variants.js';

const ICONS = { Trophy, Award, Code2, BadgeCheck, GitBranch, GraduationCap };

export default function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title="Wins, certifications, and milestones"
      subtitle="A few of the moments I'm proud of along the way."
    >
      <motion.div
        variants={staggerContainer(0.06, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {ACHIEVEMENTS.map((a) => {
          const Icon = ICONS[a.icon] || Award;
          return (
            <motion.article
              key={a.id}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="group flex h-full flex-col rounded-lg border border-border bg-bg-card p-5 transition-colors hover:border-text-subtle"
            >
              <div className="mb-4 flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-accent/10 text-accent transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-text-subtle">
                  {a.date}
                </span>
              </div>
              <h3 className="font-display text-base font-semibold leading-snug text-text">
                {a.title}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-text-muted">
                {a.issuer}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{a.description}</p>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
