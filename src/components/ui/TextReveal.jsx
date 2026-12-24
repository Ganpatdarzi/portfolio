import { motion, useReducedMotion } from 'motion/react';
import { wordReveal } from '../../lib/motion';

/**
 * Masked word-by-word reveal for hero headings.
 * Words stay inside inline-block overflow masks so no layout shift occurs,
 * and an sr-only copy keeps the full text available to screen readers.
 */
export default function TextReveal({
  text,
  as: Component = 'span',
  className = '',
  stagger = 0.06,
  delay = 0,
}) {
  const reduced = useReducedMotion();
  const variants = wordReveal(reduced, stagger, delay);
  const words = String(text).split(' ');

  return (
    <Component className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
            <motion.span
              className="inline-block"
              custom={index}
              variants={variants}
              initial="hidden"
              animate="visible"
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? '\u00A0' : null}
          </span>
        ))}
      </span>
    </Component>
  );
}
