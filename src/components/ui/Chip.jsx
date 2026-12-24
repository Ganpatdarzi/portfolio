import Badge from '../design-system/Badge';

const VARIANT_MAP = {
  tech: 'default',
  category: 'primary',
  feature: 'outline',
};

export default function Chip({ variant = 'tech', className = '', children, ...props }) {
  if (variant === 'feature') {
    return (
      <Badge
        variant="outline"
        mono={false}
        className={`w-full justify-between rounded-2xl px-5 py-3.5 text-sm ${className}`}
        {...props}
      >
        {children}
      </Badge>
    );
  }

  return (
    <Badge variant={VARIANT_MAP[variant] || 'default'} className={className} {...props}>
      {children}
    </Badge>
  );
}
