/**
 * Reusable Motion variants and timing tokens.
 * Every factory accepts `reduced` (from useReducedMotion) and degrades to
 * opacity-only / instantaneous transitions when reduced motion is preferred.
 * Only transform and opacity are animated to keep compositing cheap.
 */
export const EASE = [0.22, 1, 0.36, 1];
export const VIEWPORT = { once: true, amount: 0.15 };

export function fadeUp(delay = 0, reduced = false, distance = 24) {
  return {
    initial: { opacity: 0, y: reduced ? 0 : distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT,
    transition: { duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease: EASE },
  };
}

/** Parent container for staggered children (use with initial="hidden" + whileInView/animate="visible"). */
export function staggerContainer(reduced = false, stagger = 0.07) {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : stagger,
        delayChildren: reduced ? 0 : 0.04,
      },
    },
  };
}

/** Child variant paired with staggerContainer. */
export function staggerItem(reduced = false, distance = 18) {
  return {
    hidden: { opacity: 0, y: reduced ? 0 : distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.5, ease: EASE },
    },
  };
}

/** Masked word reveal for large headings. Custom value is the word index. */
export function wordReveal(reduced = false, stagger = 0.06, delay = 0) {
  return {
    hidden: { y: reduced ? '0%' : '110%', opacity: reduced ? 1 : 0 },
    visible: (index = 0) => ({
      y: '0%',
      opacity: 1,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.7, delay: delay + index * stagger, ease: EASE },
    }),
  };
}

/** Subtle cross-route fade. */
export function pageTransition(reduced = false) {
  return {
    initial: { opacity: 0, y: reduced ? 0 : 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduced ? 0 : -6 },
    transition: { duration: reduced ? 0 : 0.26, ease: EASE },
  };
}

/** Mobile navigation drawer entrance/exit. */
export function drawerVariants(reduced = false) {
  return {
    initial: { opacity: 0, y: reduced ? 0 : -10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduced ? 0 : -10 },
    transition: { duration: reduced ? 0 : 0.22, ease: EASE },
  };
}

/** Shared button hover/tap feedback. */
export function buttonMotion(reduced = false) {
  return {
    whileHover: reduced ? undefined : { y: -2 },
    whileTap: reduced ? undefined : { scale: 0.98 },
    transition: { duration: reduced ? 0 : 0.22, ease: EASE },
  };
}

/**
 * Hover zoom for project imagery. Includes all parent states so the image
 * always returns to scale 1 when hover ends or a filter animation completes.
 */
export function imageZoomVariants(reduced = false) {
  const hover = reduced ? 1 : 1.06;
  return {
    hidden: { scale: 1 },
    visible: { scale: 1 },
    exit: { scale: 1 },
    rest: { scale: 1 },
    hover: { scale: hover },
  };
}

/** Project card entrance/exit + hover lift variants. */
export function projectCardVariants(reduced = false) {
  return {
    hidden: { opacity: 0, y: reduced ? 0 : 20, scale: reduced ? 1 : 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: reduced ? 0 : 0.5, ease: EASE },
    },
    exit: {
      opacity: 0,
      scale: reduced ? 1 : 0.97,
      transition: { duration: reduced ? 0 : 0.2, ease: EASE },
    },
    hover: { y: reduced ? 0 : -4, transition: { duration: reduced ? 0 : 0.3, ease: EASE } },
  };
}
