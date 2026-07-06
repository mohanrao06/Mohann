import { useEffect, useMemo, useState } from 'react';
import { Search, ArrowRight, Sparkles, ExternalLink } from 'lucide-react';
import { COMMAND_PALETTE_COMMANDS, SOCIAL_LINKS, NAV_LINKS } from '@constants/index.js';
import { useCommandPalette } from '@contexts/CommandPaletteContext.jsx';
import { useThemeContext } from '@contexts/ThemeContext.jsx';
import { useScrollTo } from '@hooks/useScrollTo.js';
import { useKeyboardShortcut } from '@hooks/useKeyboardShortcuts.js';
import Modal from '@components/ui/Modal.jsx';
import { cn } from '@utils/cn.js';

const SECTION_ORDER = ['Navigation', 'Actions', 'External'];

export default function CommandPalette() {
  const { isOpen, close, toggle } = useCommandPalette();
  const { toggle: toggleTheme } = useThemeContext();
  const scrollTo = useScrollTo(80);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  // Cmd+K / Ctrl+K to open, Escape handled by Modal
  useKeyboardShortcut('mod+k', toggle);
  useKeyboardShortcut('escape', () => isOpen && close(), { enabled: isOpen });

  // Build the flattened list of commands with their action
  const commands = useMemo(() => {
    return COMMAND_PALETTE_COMMANDS.map((c) => {
      let action = () => {};
      if (c.section === 'Navigation') {
        action = () => {
          scrollTo(c.id);
          close();
        };
      } else if (c.id === 'theme') {
        action = () => {
          toggleTheme();
          close();
        };
      } else if (c.id === 'resume-download') {
        action = () => {
          const a = document.createElement('a');
          a.href = '/Resume.pdf';
          a.download = 'Resume.pdf';
          a.click();
          close();
        };
      } else if (c.section === 'External') {
        const social = SOCIAL_LINKS.find((s) => s.label.toLowerCase().includes(c.id));
        action = () => {
          if (social) window.open(social.url, '_blank', 'noopener,noreferrer');
          close();
        };
      }
      return { ...c, action };
    });
  }, [scrollTo, close, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.section.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Group filtered by section preserving SECTION_ORDER
  const grouped = useMemo(() => {
    const map = new Map();
    for (const c of filtered) {
      if (!map.has(c.section)) map.set(c.section, []);
      map.get(c.section).push(c);
    }
    return SECTION_ORDER.filter((s) => map.has(s)).map((s) => ({
      section: s,
      items: map.get(s),
    }));
  }, [filtered]);

  // Flat list for keyboard nav
  const flat = useMemo(() => grouped.flatMap((g) => g.items), [grouped]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(flat.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const c = flat[activeIndex];
      if (c) c.action();
    }
  };

  return (
    <Modal open={isOpen} onClose={close} title="Command Palette" className="!max-w-lg">
      <div className="p-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search…"
            className="w-full rounded-md border border-border bg-bg py-2.5 pl-9 pr-12 text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            aria-label="Search commands"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-text-muted">
            ESC
          </kbd>
        </div>

        <div className="mt-2 max-h-[60vh] overflow-y-auto p-1" role="listbox">
          {grouped.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-text-muted">No commands found.</p>
          )}
          {grouped.map((group) => (
            <div key={group.section} className="mb-2">
              <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-text-subtle">
                {group.section}
              </p>
              {group.items.map((c) => {
                const flatIndex = flat.indexOf(c);
                const isActive = flatIndex === activeIndex;
                return (
                  <button
                    key={c.id}
                    onMouseEnter={() => setActiveIndex(flatIndex)}
                    onClick={() => c.action()}
                    className={cn(
                      'flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-sm transition-colors',
                      isActive
                        ? 'bg-bg-subtle text-text'
                        : 'text-text-muted hover:bg-bg-subtle hover:text-text'
                    )}
                    role="option"
                    aria-selected={isActive}
                  >
                    <span className="flex items-center gap-2">
                      {c.section === 'Navigation' && <ArrowRight className="h-3.5 w-3.5" />}
                      {c.id === 'theme' && <Sparkles className="h-3.5 w-3.5" />}
                      {c.section === 'External' && <ExternalLink className="h-3.5 w-3.5" />}
                      {c.label}
                    </span>
                    {isActive && (
                      <kbd className="rounded border border-border bg-bg px-1.5 py-0.5 text-[10px] font-medium text-text-muted">
                        ↵
                      </kbd>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-1 flex items-center justify-between border-t border-border-subtle px-2 pt-2 text-[10px] text-text-subtle">
          <span>Navigate with ↑↓</span>
          <span>{NAV_LINKS.length} sections · {commands.length} commands</span>
        </div>
      </div>
    </Modal>
  );
}
