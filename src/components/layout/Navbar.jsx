import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/site';
import { drawerVariants, EASE } from '../../lib/motion';
import { Stagger, StaggerItem } from '../ui/Stagger';
import ThemeToggle from '../ui/ThemeToggle';

export default function Navbar({ darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    let frame = null;
    const onScroll = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
        frame = null;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const linkClass = ({ isActive }) =>
    `focus-ring relative rounded-md py-1 transition-colors ${
      isActive ? 'text-primary' : 'text-muted hover:text-primary'
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? 'glass-strong border-b surface-border' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-4 flex justify-between items-center gap-4">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="focus-ring rounded-lg text-lg sm:text-2xl font-bold font-mono tracking-tight gradient-text whitespace-nowrap"
        >
          &lt;Ganpat /&gt;
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          <div className="flex items-center gap-6 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: reduced ? 0 : 0.32, ease: EASE }}
                        className="absolute left-0 right-0 -bottom-1.5 h-0.5 rounded-full accent-gradient"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
          <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />
        </div>

        <button
          type="button"
          className="focus-ring lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm glass-subtle text-ink"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? 'close' : 'menu'}
              className="inline-flex"
              initial={{ opacity: 0, rotate: reduced ? 0 : -90, scale: reduced ? 1 : 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: reduced ? 0 : 90, scale: reduced ? 1 : 0.8 }}
              transition={{ duration: reduced ? 0 : 0.18, ease: EASE }}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            {...drawerVariants(reduced)}
            className="lg:hidden px-5 sm:px-6 pb-6 border-t surface-border glass-strong overflow-hidden"
          >
            <Stagger animateOnView={false} stagger={0.04} className="flex flex-col gap-1 pt-4">
              {NAV_ITEMS.map((item) => (
                <StaggerItem key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `focus-ring flex rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive ? 'bg-primary/10 text-primary' : 'text-ink hover:text-primary'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </StaggerItem>
              ))}
              <StaggerItem>
                <div className="flex items-center gap-3 pt-3 mt-2 border-t surface-border">
                  <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="focus-ring text-sm font-medium text-muted hover:text-primary transition-colors"
                  >
                    {darkMode ? 'Light Mode' : 'Dark Mode'}
                  </button>
                </div>
              </StaggerItem>
            </Stagger>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
