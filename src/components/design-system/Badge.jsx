const VARIANTS = {
  default: 'bg-elevated/80 border surface-border text-muted',
  primary: 'bg-primary/10 border border-primary/25 text-primary',
  secondary: 'bg-secondary/10 border border-secondary/25 text-secondary',
  outline: 'bg-transparent border surface-border text-muted',
  status: 'bg-primary/10 border border-primary/25 text-ink',
};

const SIZES = {
  sm: 'text-[11px] px-2.5 py-1',
  md: 'text-xs px-3.5 py-1.5',
};

export default function Badge({
  variant = 'default',
  size = 'md',
  dot = false,
  mono = true,
  className = '',
  children,
  ...props
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${mono ? 'font-mono' : 'font-sans'} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-primary animate-pulse-ring" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
        </span>
      )}
      {children}
    </span>
  );
}
