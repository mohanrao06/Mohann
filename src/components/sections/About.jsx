import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { profile, EDUCATION } from '@data/profile.js';
import Section from '@components/ui/Section.jsx';
import { staggerContainer, fadeUp } from '@animations/variants.js';

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="A bit about me"
      subtitle="Where I come from, what I'm studying, and what I'm building toward."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="lg:col-span-7"
        >
          <motion.div variants={fadeUp} className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-base leading-relaxed text-text-muted md:text-lg">
              {profile.about}
            </p>
            <p className="mt-4 text-base leading-relaxed text-text-muted md:text-lg">
              Outside of code, you&apos;ll find me reading technical books, writing notes on
              what I learn, and trying to make the next project a little better than the last
              one. I&apos;m a strong believer in shipping small things often and learning
              out loud.
            </p>
          </motion.div>

          <motion.ul
            variants={staggerContainer(0.08, 0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {[
              { k: 'Based in', v: profile.location },
              { k: 'Focus', v: 'Full Stack · ML' },
              { k: 'Languages', v: 'EN, HI, TE' },
              { k: 'Availability', v: 'Open to roles' },
            ].map((it) => (
              <motion.li
                key={it.k}
                variants={fadeUp}
                className="flex items-center justify-between rounded-md border border-border bg-bg-card px-4 py-3 text-sm"
              >
                <span className="text-text-muted">{it.k}</span>
                <span className="font-medium text-text">{it.v}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-5"
        >
          {EDUCATION.map((e) => (
            <motion.article
              key={e.institution}
              variants={fadeUp}
              className="relative overflow-hidden rounded-lg border border-border bg-bg-card p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-accent/10 text-accent">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-text">
                    Education
                  </h3>
                  <p className="text-xs text-text-muted">{e.period}</p>
                </div>
              </div>

              <h4 className="font-display text-lg font-semibold text-text">{e.degree}</h4>
              <p className="mt-1 text-sm text-text-muted">{e.institution}</p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> {e.location}
                </span>
                <span className="h-3 w-px bg-border" />
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-subtle px-2 py-0.5 text-xs font-medium text-text">
                  {e.grade}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
