const SIZES = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-container',
};

export default function Container({ size = 'lg', as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component
      className={`w-full mx-auto px-5 sm:px-6 lg:px-8 ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
