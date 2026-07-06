/**
 * Stats shown in the "Coding Journey" section.
 * If VITE_USE_LIVE_API=true AND the relevant username is set,
 * the service layer will replace these at runtime. Otherwise, the mock is used.
 */
export const CODING_STATS = [
  {
    id: 'leetcode',
    label: 'LeetCode Problems',
    value: 600,
    suffix: '+',
    icon: 'Code2',
    color: 'text-amber-500',
  },
  {
    id: 'github',
    label: 'GitHub Repositories',
    value: 40,
    suffix: '+',
    icon: 'Github',
    color: 'text-text',
  },
  {
    id: 'projects',
    label: 'Projects Shipped',
    value: 20,
    suffix: '+',
    icon: 'Layers',
    color: 'text-accent',
  },
  {
    id: 'certs',
    label: 'Certifications',
    value: 5,
    suffix: '',
    icon: 'Award',
    color: 'text-emerald-500',
  },
  {
    id: 'hackathons',
    label: 'Hackathons',
    value: 4,
    suffix: '',
    icon: 'Trophy',
    color: 'text-rose-500',
  },
];
