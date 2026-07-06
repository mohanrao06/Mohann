import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_LINKS, SCROLL_THRESHOLDS } from '@constants/index.js';
import { useActiveSection } from '@hooks/useActiveSection.js';
import { useScrollTo } from '@hooks/useScrollTo.js';
import { useThemeContext } from '@contexts/ThemeContext.jsx';
import { useCommandPalette } from '@contexts/CommandPaletteContext.jsx';
import { useMediaQuery } from '@hooks/useMediaQuery.js';
import { cn } from '@utils/cn.js';
import { profile } from '@data/profile.js';
import SectionLink from '@components/ui/SectionLink.jsx';

export default function Navbar() {
  const { theme, toggle } = useThemeContext();
  const { open: openPalette } = useCommandPalette();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollTo = useScrollTo(80);

  const sectionIds = NAV_LINKS.map((l) => l.to);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLDS.shrinkNav);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-border-subtle bg-bg/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <nav
        aria-label="Primary"
        className="container-x flex h-16 items-center justify-between"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="group flex items-center gap-2"
          aria-label={`${profile.name} — Home`}
        >
          <span className="grid h-8 w-8 place-items-center rounded-md border border-border bg-bg-card font-display text-sm font-semibold text-text">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-medium text-text sm:block">
            {profile.shortName}
          </span>
        </a>

        {isDesktop ? (
          <div className="flex items-center gap-6">
            {NAV_LINKS.slice(0, 6).map((l) => (
              <SectionLink
                key={l.to}
                id={l.to}
                label={l.label}
                active={active === l.to}
                onClick={scrollTo}
              />
            ))}
          </div>
        ) : null}

        <div className="flex items-center gap-1">
          <button
            onClick={openPalette}
            className={cn(
              'inline-flex h-9 items-center gap-2 rounded-md border border-border bg-bg-card px-2.5 text-xs text-text-muted',
              'transition-colors hover:border-text-subtle hover:text-text',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
            )}
            aria-label="Open command palette"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-border bg-bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-text-muted md:inline">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={toggle}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-subtle hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {!isDesktop && (
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-subtle hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && !isDesktop && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-bg/95 backdrop-blur-md"
          >
            <div className="container-x flex flex-col gap-1 py-3">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.to}
                  href={`#${l.to}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    scrollTo(l.to);
                  }}
                  className={cn(
                    'rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                    active === l.to
                      ? 'bg-bg-subtle text-text'
                      : 'text-text-muted hover:bg-bg-subtle hover:text-text'
                  )}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
