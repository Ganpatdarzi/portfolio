import { motion, useReducedMotion } from 'motion/react';
import { fadeUp } from '../../lib/motion';

export default function SectionHeading({
  title,
  eyebrow,
  description,
  prefix = '#',
  align = 'left',
  as: Heading = 'h2',
  className = '',
}) {
  const reduced = useReducedMotion();
  const centered = align === 'center';

  return (
    <motion.div
      {...fadeUp(0, reduced)}
      className={`${centered ? 'text-center' : ''} ${className}`}
    >
      {eyebrow && (
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-secondary">
          {eyebrow}
        </p>
      )}
      <Heading className="font-display text-3xl sm:text-4xl lg:text-display-sm font-bold text-ink">
        {prefix && (
          <span className="font-mono text-primary mr-2" aria-hidden="true">
            {prefix}
          </span>
        )}
        {title}
      </Heading>
      {description && (
        <p className={`mt-4 max-w-2xl text-muted ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
      <div
        className={`h-1 w-20 mt-4 mb-10 rounded-full accent-gradient ${centered ? 'mx-auto' : ''}`}
      />
    </motion.div>
  );
}
