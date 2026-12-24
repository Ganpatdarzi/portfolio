export default function GlassPanel({
  as: Component = 'div',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={`glass-panel ${interactive ? 'hover-glow' : ''} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
