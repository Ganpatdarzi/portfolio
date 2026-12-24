import { motion, useReducedMotion } from 'motion/react';
import { fadeUp } from '../../lib/motion';
import Container from '../design-system/Container';

export default function PageHeader({ eyebrow, title, description, actions }) {
  const reduced = useReducedMotion();

  return (
    <div className="relative z-10 pt-32 sm:pt-40 pb-12 sm:pb-16">
      <Container size="lg">
        <motion.div {...fadeUp(0, reduced)}>
          {eyebrow && (
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-secondary">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-display-md font-bold text-ink">
            <span className="font-mono text-primary mr-3" aria-hidden="true">#</span>
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
              {description}
            </p>
          )}
          <div className="h-1 w-20 mt-8 rounded-full accent-gradient" />
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </motion.div>
      </Container>
    </div>
  );
}
