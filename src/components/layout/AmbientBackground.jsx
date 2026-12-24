import { motion, useReducedMotion } from 'motion/react';

function FloatingAccents({ reduced }) {
  const float = (distance, duration, delay) =>
    reduced
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' },
        };

  return (
    <>
      <motion.span
        className="absolute left-[8%] top-[24%] h-3 w-3 border border-primary/30"
        style={{ rotate: 45 }}
        {...float(8, 14, 0)}
      />
      <motion.span
        className="absolute right-[9%] top-[62%] font-mono text-lg leading-none text-secondary/25 select-none"
        {...float(6, 16, -5)}
      >
        +
      </motion.span>
      <motion.span
        className="absolute left-[16%] bottom-[14%] h-1.5 w-1.5 rounded-full bg-secondary/30"
        {...float(7, 18, -9)}
      />
    </>
  );
}

export default function AmbientBackground() {
  const reduced = useReducedMotion();

  const orbMotion = (x, y, duration, delay) =>
    reduced
      ? {}
      : {
          animate: { x: [0, x, 0], y: [0, y, 0], scale: [1, 1.05, 1] },
          transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' },
        };

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 animated-grid" />

      <div className="absolute -top-48 left-1/2 -translate-x-1/2">
        <motion.div
          className="h-[520px] w-[760px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgb(var(--accent) / 0.12), transparent 68%)' }}
          {...orbMotion(26, -18, 24, 0)}
        />
      </div>

      <div className="absolute top-[42%] -right-40">
        <motion.div
          className="h-[400px] w-[400px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgb(var(--accent-2) / 0.09), transparent 70%)' }}
          {...orbMotion(-22, 16, 28, -8)}
        />
      </div>

      <FloatingAccents reduced={reduced} />
    </div>
  );
}
