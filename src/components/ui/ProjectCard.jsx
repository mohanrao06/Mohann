import { Github, ExternalLink, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@utils/cn.js';
import Badge from '@components/ui/Badge.jsx';

const linkCls =
  'inline-flex items-center gap-1.5 text-xs font-medium text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded';

/**
 * Reusable project card. Image, title, description, tech stack, and three
 * call-to-action links (GitHub, Live, Case Study). All optional except title.
 */
export default function ProjectCard({ project, className }) {
  const { title, shortDescription, description, image, tech, github, live, caseStudy } = project;
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-bg-card',
        'transition-colors hover:border-text-subtle',
        className
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-bg-subtle">
        <img
          src={image}
          alt={`${title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-card/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="font-display text-lg font-semibold text-text">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
            {shortDescription || description}
          </p>
        </div>

        {tech?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tech.slice(0, 5).map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
            {tech.length > 5 && <Badge>+{tech.length - 5}</Badge>}
          </div>
        )}

        <div className="mt-auto flex items-center gap-4 border-t border-border-subtle pt-4">
          {github && (
            <a className={linkCls} href={github} target="_blank" rel="noopener noreferrer">
              <Github className="h-3.5 w-3.5" /> Code
            </a>
          )}
          {live && (
            <a className={linkCls} href={live} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-3.5 w-3.5" /> Live
            </a>
          )}
          {caseStudy && caseStudy !== '#' && (
            <a className={linkCls} href={caseStudy}>
              <BookOpen className="h-3.5 w-3.5" /> Case Study
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
