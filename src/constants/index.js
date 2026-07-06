/**
 * App-wide constants. Keep tiny. Anything data-shaped goes in @data.
 */

export const SITE = {
  name: 'Gedala Mohan Rao',
  shortName: 'Mohan Rao',
  role: 'Full Stack Developer & ML Engineer',
  url: import.meta.env.VITE_SITE_URL || 'https://your-domain.com',
};

export const NAV_LINKS = [
  { label: 'Home', to: 'home' },
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Experience', to: 'experience' },
  { label: 'Journey', to: 'journey' },
  { label: 'Resume', to: 'resume' },
  { label: 'Contact', to: 'contact' },
];
export const SOCIAL_LINKS = [
  { label: 'GitHub', handle: 'gedalamohanrao', url: 'https://github.com/gedalamohanrao' },
  { label: 'LinkedIn', handle: 'gedalamohanrao', url: 'https://linkedin.com/in/gedalamohanrao' },
  { label: 'LeetCode', handle: 'gedalamohanrao', url: 'https://leetcode.com/gedalamohanrao' },
  { label: 'Twitter', handle: 'gedalamohanrao', url: 'https://twitter.com/gedalamohanrao' },
  { label: 'Email', handle: 'hello@example.com', url: 'mailto:hello@example.com' },
];

export const COMMAND_PALETTE_COMMANDS = [
  { id: 'home', label: 'Go to Home', section: 'Navigation' },
  { id: 'about', label: 'Go to About', section: 'Navigation' },
  { id: 'skills', label: 'Go to Skills', section: 'Navigation' },
  { id: 'projects', label: 'Go to Projects', section: 'Navigation' },
  { id: 'experience', label: 'Go to Experience', section: 'Navigation' },
  { id: 'journey', label: 'Go to Journey', section: 'Navigation' },
  { id: 'resume', label: 'Go to Resume', section: 'Navigation' },
  { id: 'contact', label: 'Go to Contact', section: 'Navigation' },
  { id: 'theme', label: 'Toggle Theme', section: 'Actions' },
  { id: 'resume-download', label: 'Download Resume', section: 'Actions' },
  { id: 'github', label: 'Open GitHub Profile', section: 'External' },
  { id: 'linkedin', label: 'Open LinkedIn Profile', section: 'External' },
];

export const SCROLL_THRESHOLDS = {
  showBackToTop: 400,
  shrinkNav: 24,
};
