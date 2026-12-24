import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { buttonMotion } from '../../lib/motion';

const MotionButton = motion.button;
const MotionAnchor = motion.a;
const MotionLink = motion.create(Link);

const VARIANTS = {
  primary:
    'bg-primary text-white border border-secondary/25 shadow-glow-primary hover:brightness-110',
  secondary: 'glass-panel text-ink hover-glow',
  outline:
    'border border-primary/40 text-ink hover:border-secondary/60 hover:bg-primary/5',
  ghost: 'text-muted hover:text-ink hover:bg-surface/70',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm rounded-sm',
  md: 'px-6 py-3 text-sm rounded-md',
  lg: 'px-8 py-3.5 text-base rounded-md',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  as: Component = 'button',
  className = '',
  children,
  ...props
}) {
  const reduced = useReducedMotion();
  const interactive = !loading && !props.disabled;
  const shared = {
    className: `focus-ring inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`,
    ...(interactive ? buttonMotion(reduced) : {}),
    ...props,
  };
  const content = (
    <>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </>
  );

  if (Component === Link) return <MotionLink {...shared}>{content}</MotionLink>;
  if (Component === 'a') return <MotionAnchor {...shared}>{content}</MotionAnchor>;
  return <MotionButton type="button" {...shared}>{content}</MotionButton>;
}
