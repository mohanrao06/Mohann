import { useMemo, useState } from 'react';
import { PROJECTS, PROJECT_CATEGORIES } from '@data/projects.js';
import ProjectCard from '@components/ui/ProjectCard.jsx';
import Section from '@components/ui/Section.jsx';
import { cn } from '@utils/cn.js';

export default function Projects() {
  const [category, setCategory] = useState('All');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      if (category === 'All') return true;

      if (category === 'Frontend' || category === 'Backend') {
        return p.category === category || p.category === 'Full Stack';
      }

      return p.category === category;
    });
  }, [category]);

  const visibleProjects =
    category === 'All' && !showAllProjects ? filtered.slice(0, 6) : filtered;

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      subtitle="A handful of projects that show how I think about products, code, and craft."
    >
      <div className="mb-8 flex flex-wrap gap-1.5">
        {PROJECT_CATEGORIES.map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => {
              setCategory(c);
              setShowAllProjects(false);
            }}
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

      {visibleProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((p) => (
            <div key={p.id} className="animate-fade-up">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-md border border-dashed border-border bg-bg-card p-10 text-center text-sm text-text-muted">
          No projects match your filters. Try clearing the search.
        </p>
      )}

      {category === 'All' && filtered.length > 6 && !showAllProjects && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllProjects(true)}
            className={cn(
              'rounded-md border border-border bg-bg-card px-5 py-2 text-sm font-medium text-text-muted transition-colors',
              'hover:border-text-subtle hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
            )}
          >
            Show More
          </button>
        </div>
      )}
    </Section>
  );
}
