import { useEffect } from 'react';

/**
 * Registers a global keyboard shortcut.
 * Pass an empty string to disable.
 *
 * @param {string} combo  e.g. "mod+k", "Escape", "ArrowDown"
 * @param {function} handler
 * @param {object} opts   { enabled }
 */
export function useKeyboardShortcut(combo, handler, { enabled = true } = {}) {
  useEffect(() => {
    if (!enabled || !combo) return undefined;
    const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
    const parts = combo.toLowerCase().split('+').map((p) => p.trim());

    const listener = (e) => {
      const modKey = parts.includes('mod') ? (isMac ? e.metaKey : e.ctrlKey) : true;
      const shiftKey = parts.includes('shift') ? e.shiftKey : !e.shiftKey;
      const key = parts[parts.length - 1];
      const keyMatches =
        key === 'escape'
          ? e.key === 'Escape'
          : key === 'space'
            ? e.code === 'Space'
            : e.key.toLowerCase() === key;
      if (modKey && shiftKey && keyMatches) {
        e.preventDefault();
        handler(e);
      }
    };

    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [combo, handler, enabled]);
}
