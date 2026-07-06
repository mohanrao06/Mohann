/**
 * Number formatters used by stats & counters.
 * Keep these tiny — no need for a date library yet.
 */

export const formatNumber = (n) => {
  if (typeof n !== 'number' || Number.isNaN(n)) return '0';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M+`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K+`;
  return `${n}+`;
};

export const formatCompact = (n) => {
  if (typeof n !== 'number' || Number.isNaN(n)) return '0';
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
};

export const formatPercent = (n, digits = 1) => {
  if (typeof n !== 'number' || Number.isNaN(n)) return '0%';
  return `${n.toFixed(digits)}%`;
};
