import { motion, useReducedMotion } from 'motion/react';
import { staggerContainer, staggerItem, VIEWPORT } from '../../lib/motion';

const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
};

/**
 * Reusable stagger container. Pass `animateOnView={false}` for content that
 * should enter on mount (e.g. mobile drawer) rather than on scroll.
 */
export function Stagger({
  as = 'div',
  stagger = 0.07,
  animateOnView = true,
  className = '',
  children,
  ...props
}) {
  const reduced = useReducedMotion();
  const MotionTag = MOTION_TAGS[as] || motion.div;

  return (
    <MotionTag
      className={className}
      variants={staggerContainer(reduced, stagger)}
      initial="hidden"
      {...(animateOnView ? { whileInView: 'visible', viewport: VIEWPORT } : { animate: 'visible' })}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

/** Reusable stagger child. Use on motion components that inherit parent variants. */
export function StaggerItem({ reduced: reducedOverride, distance = 18, className = '', children, ...props }) {
  const prefersReduced = useReducedMotion();
  const reduced = reducedOverride ?? prefersReduced;

  return (
    <motion.div className={className} variants={staggerItem(reduced, distance)} {...props}>
      {children}
    </motion.div>
  );
}
