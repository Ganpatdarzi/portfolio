import { useOutlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import { pageTransition } from '../../lib/motion';
import { useTheme } from '../../hooks/useTheme';
import AmbientBackground from './AmbientBackground';
import Footer from './Footer';
import Navbar from './Navbar';
import ScrollProgress from './ScrollProgress';

export default function Layout() {
  const { darkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const outlet = useOutlet();
  const reduced = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink transition-colors duration-500 flex flex-col">
        <AmbientBackground />
        <ScrollProgress />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-sm focus:glass-strong focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary"
        >
          Skip to content
        </a>

        <Navbar darkMode={darkMode} onToggleTheme={toggleTheme} />

        <main id="main" className="flex-1">
          <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
            <motion.div key={location.pathname} {...pageTransition(reduced)} className="relative">
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
