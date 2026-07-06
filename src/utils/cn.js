/**
 * Class-name utility — combines clsx-like logic without the dependency.
 * Filters falsy values, joins with spaces, de-duplicates.
 */
export function cn(...classes) {
  const set = new Set();
  for (const c of classes) {
    if (!c) continue;
    if (typeof c === 'string') {
      c.split(/\s+/).forEach((x) => x && set.add(x));
    }
  }
  return Array.from(set).join(' ');
}
