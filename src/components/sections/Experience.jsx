import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Rocket, MapPin } from 'lucide-react';
import { EXPERIENCE } from '@data/experience.js';
import Section from '@components/ui/Section.jsx';
import { staggerContainer, fadeUp } from '@animations/variants.js';
import { cn } from '@utils/cn.js';

const TYPE_BADGE = {
  Training: { icon: GraduationCap, tone: 'text-amber-500' },
  Internship: { icon: Briefcase, tone: 'text-accent' },
  Future: { icon: Rocket, tone: 'text-emerald-500' },
};

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked"
      subtitle="Training, internships, and what I'm looking for next."
    >
      <motion.ol
        variants={staggerContainer(0.1, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative ml-3 border-l border-border pl-8 sm:ml-6 sm:pl-10"
      >
        {EXPERIENCE.map((item) => {
          const meta = TYPE_BADGE[item.type] || TYPE_BADGE.Training;
          const Icon = meta.icon;
          return (
            <motion.li
              key={item.id}
              variants={fadeUp}
              className={cn('relative mb-10 last:mb-0', item.looking && 'opacity-90')}
            >
              <span
                className={cn(
                  'absolute -left-[2.65rem] grid h-9 w-9 place-items-center rounded-full border border-border bg-bg-card sm:-left-[3.4rem]',
                  meta.tone
                )}
                aria-hidden="true"
              >
                <Icon className="h-4 w-4" />
              </span>

              <div className="rounded-lg border border-border bg-bg-card p-6 transition-colors hover:border-text-subtle">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-text">
                    {item.role}{' '}
                    <span className="font-normal text-text-muted">· {item.company}</span>
                  </h3>
                  <span className="text-xs font-medium uppercase tracking-wider text-text-muted">
                    {item.type}
                  </span>
                </div>

                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted">
                  <span>{item.period}</span>
                  <span className="h-3 w-px bg-border" />
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3 w-3" /> {item.location}
                  </span>
                </p>

                <p className="mt-4 text-sm leading-relaxed text-text-muted">{item.summary}</p>

                {item.bullets?.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-text-muted">
                    {item.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.tech?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-border bg-bg-subtle px-2 py-0.5 text-xs text-text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.li>
          );
        })}
      </motion.ol>
    </Section>
  );
}
