import { motion, useReducedMotion } from 'motion/react';
import { fadeUp } from '../../lib/motion';

export default function Reveal({ delay = 0, className = '', children }) {
  const reduced = useReducedMotion();
  return (
    <motion.div {...fadeUp(delay, reduced)} className={className}>
      {children}
    </motion.div>
  );
}
