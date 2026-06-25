export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ink: '#0F172A',
        slateDeep: '#1E293B',
        bayn: '#2563EB',
        gold: '#D4A017',
        blue: '#3b82f6',
        muted: '#a0a0b0',
        primary: '#0a0a0f',
        secondary: '#12121a',
        card: '#1a1a24',
        cardHover: '#22222e',
      },
      boxShadow: {
        glow: '0 24px 80px rgba(37, 99, 235, 0.12)',
        soft: '0 12px 32px rgba(15, 23, 42, 0.08)',
        premium: '0 20px 64px rgba(37, 99, 235, 0.15)',
        hover: '0 32px 96px rgba(37, 99, 235, 0.18)',
        'glow-dark': '0 24px 80px rgba(37, 99, 235, 0.25)',
      },
      backdropBlur: {
        xs: '2px',
        md: '12px',
        lg: '24px',
        xl: '32px',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(37, 99, 235, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(37, 99, 235, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1200px 0' },
          '100%': { backgroundPosition: '1200px 0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 0.5 },
          '50%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
