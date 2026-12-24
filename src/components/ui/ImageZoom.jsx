import { motion, useReducedMotion } from 'motion/react';
import { EASE, imageZoomVariants } from '../../lib/motion';

/** Hover-zoom image; respond to a parent's `whileHover="hover"` state. */
export default function ImageZoom({ className = '', alt = '', ...props }) {
  const reduced = useReducedMotion();

  return (
    <motion.img
      alt={alt}
      variants={imageZoomVariants(reduced)}
      transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
      className={className}
      {...props}
    />
  );
}
