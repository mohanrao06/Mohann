import { motion } from 'framer-motion';
import { useCountUp } from '@hooks/useCountUp.js';
import { Code2, Github, Layers, Award, Trophy } from 'lucide-react';
import { CODING_STATS } from '@data/stats.js';
import Section from '@components/ui/Section.jsx';
import { staggerContainer, fadeUp } from '@animations/variants.js';

const ICONS = { Code2, Github, Layers, Award, Trophy };

function StatCard({ stat }) {
  const Icon = ICONS[stat.icon] || Layers;
  const { value, ref } = useCountUp(stat.value, { duration: 1600 });
  const display = Math.round(value);
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-lg border border-border bg-bg-card p-5 transition-colors hover:border-text-subtle"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className={`text-2xl ${stat.color}`}>
          <Icon className="h-5 w-5" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-subtle">
          {stat.id}
        </span>
      </div>
      <div className="font-display text-3xl font-semibold tabular-nums tracking-tight text-text">
        {display}
        {stat.suffix}
      </div>
      <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
    </motion.div>
  );
}

export default function CodingJourney() {
  return (
    <Section
      id="journey"
      eyebrow="Coding Journey"
      title="By the numbers"
      subtitle="A quick look at the practice, projects, and persistence behind the work."
    >
      <motion.div
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
      >
        {CODING_STATS.map((s) => (
          <StatCard key={s.id} stat={s} />
        ))}
      </motion.div>
    </Section>
  );
}
