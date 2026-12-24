import { motion, useReducedMotion } from 'motion/react';
import { filters } from '../../data/portfolio';

export default function ProjectFilter({ activeFilter, onChange }) {
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-wrap gap-3 mb-10" role="group" aria-label="Filter projects by type">
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            aria-pressed={isActive}
            className={`focus-ring relative rounded-full px-6 py-2 text-sm font-medium transition-colors ${
              isActive ? 'text-white dark:text-slate-950' : 'glass text-muted hover:text-accent'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="active-filter-pill"
                transition={{ duration: reduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-accent-2"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{filter}</span>
          </button>
        );
      })}
    </div>
  );
}
