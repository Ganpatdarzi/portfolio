/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        /* Core palette (mapped to src/styles/tokens.css) */
        canvas: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        elevated: 'rgb(var(--surface-elev) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        'muted-strong': 'rgb(var(--muted-strong) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-2': 'rgb(var(--accent-2) / <alpha-value>)',

        /* Design-system semantic aliases */
        primary: 'rgb(var(--accent) / <alpha-value>)',
        secondary: 'rgb(var(--accent-2) / <alpha-value>)',
        'text-primary': 'rgb(var(--ink) / <alpha-value>)',
        'text-secondary': 'rgb(var(--muted) / <alpha-value>)',
        'border-subtle': 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-sm': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.025em' }],
        'display-md': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        'display-lg': ['4rem', { lineHeight: '1.05', letterSpacing: '-0.035em' }],
      },
      spacing: {
        'section': '7rem',
        'card': '1.75rem',
      },
      borderRadius: {
        sm: '0.75rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        glass: '0 24px 64px -32px rgb(0 0 0 / 0.75), inset 0 1px 0 rgb(255 255 255 / 0.05)',
        panel: '0 20px 60px -30px rgb(0 0 0 / 0.7)',
        'glow-primary': '0 0 36px -14px rgb(var(--accent) / 0.38)',
        'glow-secondary': '0 0 36px -14px rgb(var(--accent-2) / 0.32)',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.45' },
          '70%, 100%': { transform: 'scale(1.7)', opacity: '0' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 3s cubic-bezier(0.2, 0.8, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
};
