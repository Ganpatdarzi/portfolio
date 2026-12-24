import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export default function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
      className="fixed top-0 left-0 right-0 z-[60] h-0.5 origin-left accent-gradient"
      aria-hidden="true"
    />
  );
}
