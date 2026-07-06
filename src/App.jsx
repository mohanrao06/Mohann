import { lazy, Suspense } from 'react';
import { ThemeProvider } from '@contexts/ThemeContext.jsx';
import { CommandPaletteProvider } from '@contexts/CommandPaletteContext.jsx';
import Navbar from '@components/layout/Navbar.jsx';
import Footer from '@components/layout/Footer.jsx';
import CommandPalette from '@components/layout/CommandPalette.jsx';
import SkipToContent from '@components/layout/SkipToContent.jsx';
import ScrollProgress from '@components/ui/ScrollProgress.jsx';
import BackToTop from '@components/ui/BackToTop.jsx';
import LoadingScreen from '@components/ui/LoadingScreen.jsx';
import CursorFollower from '@components/ui/CursorFollower.jsx';
import Hero from '@components/sections/Hero.jsx';

// Lazy-load below-the-fold sections to keep the initial bundle small.
const About = lazy(() => import('@components/sections/About.jsx'));
const Currently = lazy(() => import('@components/sections/Currently.jsx'));
const Skills = lazy(() => import('@components/sections/Skills.jsx'));
const Projects = lazy(() => import('@components/sections/Projects.jsx'));
const Experience = lazy(() => import('@components/sections/Experience.jsx'));
const CodingJourney = lazy(() => import('@components/sections/CodingJourney.jsx'));
const Timeline = lazy(() => import('@components/sections/Timeline.jsx'));
const Achievements = lazy(() => import('@components/sections/Achievements.jsx'));
const Resume = lazy(() => import('@components/sections/Resume.jsx'));
const Contact = lazy(() => import('@components/sections/Contact.jsx'));

function LazyBoundary({ children }) {
  return (
    <Suspense fallback={<div className="h-32" aria-hidden="true" />}>{children}</Suspense>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CommandPaletteProvider>
        <SkipToContent />
        <LoadingScreen />
        <ScrollProgress />
        <CursorFollower />
        <Navbar />
        <CommandPalette />
        <BackToTop />

        <main id="main" className="relative">
          <Hero />
          <LazyBoundary>
            <About />
          </LazyBoundary>
          <LazyBoundary>
            <Currently />
          </LazyBoundary>
          <LazyBoundary>
            <Skills />
          </LazyBoundary>
          <LazyBoundary>
            <Projects />
          </LazyBoundary>
          <LazyBoundary>
            <Experience />
          </LazyBoundary>
          <LazyBoundary>
            <CodingJourney />
          </LazyBoundary>
          <LazyBoundary>
            <Timeline />
          </LazyBoundary>
          <LazyBoundary>
            <Achievements />
          </LazyBoundary>
          <LazyBoundary>
            <Resume />
          </LazyBoundary>
          <LazyBoundary>
            <Contact />
          </LazyBoundary>
        </main>

        <Footer />
      </CommandPaletteProvider>
    </ThemeProvider>
  );
}
