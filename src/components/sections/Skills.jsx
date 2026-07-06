import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown } from 'lucide-react';
import { SKILL_CATEGORIES } from '@data/skills.js';
import Section from '@components/ui/Section.jsx';
import { staggerContainer, fadeUp } from '@animations/variants.js';
import { cn } from '@utils/cn.js';

// Number of cards to show initially. "Load more" reveals this many more per click.
const PAGE_SIZE = 20;

// Filter chips are generated from category titles. "All" is the default.
// ✅ Add/remove categories in @data/skills.js and the chips update automatically.
const ALL_CATEGORIES = ['All', ...SKILL_CATEGORIES.map((c) => c.title)];

export default function Skills() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Flatten SKILL_CATEGORIES → individual skill cards. Each card carries a
  // reference to its parent category title so the filter and the badge both work.
  const allSkills = useMemo(() => {
    return SKILL_CATEGORIES.flatMap((cat) =>
      cat.skills.map((s) => ({
        ...s,
        id: `${cat.id}-${s.name}`,
        category: cat.title,
      }))
    );
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allSkills.filter((s) => {
      const matchesCategory = category === 'All' || s.category === category;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [allSkills, category, query]);

  // Whenever the filter or search changes, reset the "Load more" counter so
  // users see the first page of the new result set.
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [category, query]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const remaining = filtered.length - visibleCount;

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools and technologies"
      subtitle="A map of the languages, frameworks, and tools I reach for most often."
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {ALL_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                category === c
                  ? 'bg-text text-bg'
                  : 'border border-border bg-bg-card text-text-muted hover:border-text-subtle hover:text-text'
              )}
              aria-pressed={category === c}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills…"
            className="w-full rounded-md border border-border bg-bg-card py-2 pl-9 pr-3 text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent sm:w-64"
            aria-label="Search skills"
          />
        </div>
      </div>

      {/* Counter line — small, but it tells users how much they're seeing. */}
      {filtered.length > 0 && (
        <p className="mb-4 text-xs text-text-muted">
          Showing{' '}
          <span className="font-medium text-text">{visible.length}</span> of{' '}
          <span className="font-medium text-text">{filtered.length}</span>
          {category !== 'All' && (
            <>
              {' '}in <span className="font-medium text-text">{category}</span>
            </>
          )}
        </p>
      )}

      {filtered.length > 0 ? (
        <>
          <motion.div
            layout
            variants={staggerContainer(0.04, 0.05)}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((s) => (
                <motion.div
                  key={s.id}
                  layout
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col gap-2 rounded-lg border border-border bg-bg-card p-4 transition-colors hover:border-text-subtle"
                >
                  <h3 className="font-display text-sm font-semibold text-text">{s.name}</h3>
                  <span className="inline-flex w-fit items-center rounded-md border border-border-subtle bg-bg-subtle px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-text-muted">
                    {s.category}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {hasMore && (
            <div className="mt-8 flex flex-col items-center gap-2">
              <button
                onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                className={cn(
                  'group inline-flex items-center gap-2 rounded-md border border-border bg-bg-card px-5 py-2.5 text-sm font-medium text-text',
                  'transition-all duration-200',
                  'hover:border-text-subtle hover:bg-bg-subtle',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'
                )}
                aria-label={`Load ${Math.min(PAGE_SIZE, remaining)} more skills`}
              >
                Load more
                <span className="text-xs tabular-nums text-text-muted">
                  ({remaining})
                </span>
                <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </button>
              <p className="text-[11px] text-text-subtle">
                {PAGE_SIZE} more per click
              </p>
            </div>
          )}
        </>
      ) : (
        <p className="rounded-md border border-dashed border-border bg-bg-card p-10 text-center text-sm text-text-muted">
          No skills match your filters. Try clearing the search.
        </p>
      )}
    </Section>
  );
}
