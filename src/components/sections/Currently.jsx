import { motion } from 'framer-motion';
import { BookOpen, Hammer, BookMarked, Compass, Briefcase } from 'lucide-react';
import { CURRENTLY } from '@data/currently.js';
import Section from '@components/ui/Section.jsx';
import { staggerContainer, fadeUp } from '@animations/variants.js';

const ICON_MAP = {
  BookOpen,
  Hammer,
  BookMarked,
  Compass,
  Briefcase,
};

const ITEMS = [
  { key: 'learning', ...CURRENTLY.learning, icon: ICON_MAP[CURRENTLY.learning.icon] || BookOpen },
  { key: 'building', ...CURRENTLY.building, icon: ICON_MAP[CURRENTLY.building.icon] || Hammer },
  { key: 'reading', ...CURRENTLY.reading, icon: ICON_MAP[CURRENTLY.reading.icon] || BookMarked },
  { key: 'exploring', ...CURRENTLY.exploring, icon: ICON_MAP[CURRENTLY.exploring.icon] || Compass },
  { key: 'looking', ...CURRENTLY.looking, icon: ICON_MAP[CURRENTLY.looking.icon] || Briefcase },
];

export default function Currently() {
  return (
    <Section
      id="currently"
      eyebrow="Now"
      title="What I'm doing lately"
      subtitle="A snapshot of what's taking up most of my time right now."
    >
      <motion.div
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      >
        {ITEMS.map((it) => {
          const Icon = it.icon;
          return (
            <motion.article
              key={it.key}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-lg border border-border bg-bg-card p-5 transition-colors hover:border-text-subtle"
            >
              <div className="mb-4 grid h-9 w-9 place-items-center rounded-md bg-accent/10 text-accent transition-transform group-hover:scale-105">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-text-muted">
                {it.key}
              </h3>
              <p className="mt-1.5 font-display text-base font-semibold text-text">
                {it.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{it.detail}</p>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
