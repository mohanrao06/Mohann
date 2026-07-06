# Gedala Mohan Rao — Portfolio

> A premium, production-ready personal portfolio for a Computer Science student.
> Built with **React + Vite + Tailwind + Framer Motion** — designed to feel like a polished SaaS product.

![Status](https://img.shields.io/badge/status-ready-success)
![Stack](https://img.shields.io/badge/stack-React%2018%20%2B%20Vite%205-blue)

---

## ✨ Highlights

- **Senior-level architecture** — clean folder structure, custom hooks, context, services, data layer
- **Premium design system** — single accent color, semantic tokens, light + dark mode
- **Motion** — Framer Motion reveals, scroll progress, cursor effects, command palette (⌘K)
- **Accessible** — keyboard navigation, focus rings, ARIA labels, reduced-motion support
- **Performant** — code splitting, lazy sections, manual vendor chunks, memoization where needed
- **API-ready** — GitHub & LeetCode stats service layer (mock by default, flip with env)
- **EmailJS** — working contact form out of the box (just add credentials)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Create your local env file
cp .env.example .env.local

# 3. Run the dev server
npm run dev
```

Then open <http://localhost:5173>.

### Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

### Lint & format

```bash
npm run lint         # ESLint
npm run lint:fix     # auto-fix
npm run format       # Prettier (writes)
npm run format:check # Prettier (CI check)
```

---

## 🔧 Configuration

All credentials live in `.env.local` (see `.env.example`):

| Variable                       | Purpose                            | Default        |
| ------------------------------ | ---------------------------------- | -------------- |
| `VITE_USE_LIVE_API`            | `true` to fetch live GitHub/LeeTC. | `false`        |
| `VITE_GITHUB_USERNAME`         | Your GitHub handle.                | empty (mock)   |
| `VITE_LEETCODE_USERNAME`       | Your LeetCode handle.              | empty (mock)   |
| `VITE_EMAILJS_SERVICE_ID`      | EmailJS service ID                 | placeholder    |
| `VITE_EMAILJS_TEMPLATE_ID`     | EmailJS template ID                | placeholder    |
| `VITE_EMAILJS_PUBLIC_KEY`      | EmailJS public key                 | placeholder    |

> **Mock data is intentional.** Every project, certification, experience entry, and stat
> is clearly marked as a placeholder so you can swap in your real information later.

---

## 📁 Folder Structure

```
src/
├── assets/         # Static images, illustrations
├── components/     # Reusable UI primitives (Button, Card, Badge, etc.)
│   ├── layout/     # Navbar, Footer, CommandPalette, etc.
│   ├── sections/   # Hero, About, Skills, Projects, ...
│   └── ui/         # Tiny primitives
├── contexts/       # ThemeContext, CommandPaletteContext
├── hooks/          # useTheme, useScrollProgress, useTypewriter, useActiveSection
├── data/           # All placeholder data in one place — easy to edit
├── services/       # github, leetcode, email — pluggable API layer
├── animations/     # Framer Motion variants and presets
├── constants/      # App-wide constants (nav links, socials, etc.)
├── utils/          # cn(), formatters, helpers
├── styles/         # global.css with design tokens
├── pages/          # (Future) routed pages
├── App.jsx
└── main.jsx
```

---

## 🎨 Design System

| Token            | Light          | Dark         |
| ---------------- | -------------- | ------------ |
| `bg`             | `#FAFAFA`      | `#09090B`    |
| `bg-card`        | `#FFFFFF`      | `#18181B`    |
| `text`           | `#111827`      | `#FAFAFA`    |
| `accent`         | `#2563EB`      | `#60A5FA`    |

**Typography**

- Display: Space Grotesk (500/600/700)
- Body: Inter (400/500/600/700)
- Mono: JetBrains Mono (for code/numerics)

**Spacing** — strict 8px scale.
**Radii** — 8 / 12 / 16 / 20.
**One accent color** — used sparingly for focus, links, and active states only.

---

## ♿ Accessibility

- Skip-to-content link
- Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`)
- Focus rings visible on all interactive elements
- `prefers-reduced-motion` honored
- WCAG AA color contrast in both themes
- Keyboard: `Tab` to navigate, `⌘K` / `Ctrl+K` to open command palette, `Esc` to close

---

## 🧠 What To Replace First

When you're ready to ship this for real, edit these files in order:

1. `src/data/profile.js` — name, tagline, bio, socials, education
2. `src/data/projects.js` — your real projects
3. `src/data/skills.js` — your real skills
4. `src/data/experience.js` — your real experience
5. `src/data/journey.js` — your real timeline
6. `src/data/achievements.js` — your real achievements
7. `public/Resume.pdf` — your real resume
8. `public/favicon.svg` — your real favicon
9. `.env.local` — your real EmailJS / GitHub / LeetCode creds

That's it. Every component reads from the `data/` and `services/` layers, so you never need to touch component code.

---

## 📄 License

MIT — feel free to use this as a starting point for your own portfolio.
# Mohann
