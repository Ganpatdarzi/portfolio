import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { EASE, staggerItem } from '../../lib/motion';
import GlassPanel from './GlassPanel';

export default function SkillCard({ skill, name, level, className = '' }) {
  const label = skill?.name ?? name;
  const value = skill?.level ?? level ?? 0;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const progress = Math.max(0, Math.min(100, value)) / 100;

  const variants = {
    ...staggerItem(reduced, 14),
    hover: {
      y: reduced ? 0 : -3,
      transition: { duration: reduced ? 0 : 0.25, ease: EASE },
    },
  };

  return (
    <motion.div ref={ref} variants={variants} whileHover="hover" className={className}>
      <GlassPanel className="group relative p-6 overflow-hidden">
        <motion.div
          className="absolute inset-x-0 top-0 h-px accent-gradient origin-left"
          variants={{
            hidden: { scaleX: 0 },
            visible: { scaleX: 0 },
            hover: { scaleX: reduced ? 0 : 1 },
          }}
          transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
          aria-hidden="true"
        />

        <div className="flex justify-between items-center mb-3 text-sm font-medium">
          <span className="text-ink">{label}</span>
          <span className="font-mono text-secondary transition-opacity duration-200 group-hover:opacity-100 opacity-80">
            {value}%
          </span>
        </div>
        <div className="h-2.5 rounded-full overflow-hidden bg-line/70">
          <motion.div
            className="h-full w-full origin-left rounded-full accent-gradient"
            initial={{ scaleX: reduced ? progress : 0 }}
            animate={{ scaleX: inView || reduced ? progress : 0 }}
            transition={{ duration: reduced ? 0 : 0.95, ease: EASE }}
          />
        </div>
      </GlassPanel>
    </motion.div>
  );
}
