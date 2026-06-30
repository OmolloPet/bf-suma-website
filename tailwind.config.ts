import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        teal: '#00B4CC',
        purple: '#6B21A8',
        crimson: '#C0392B',
        orange: '#E67E22',
        green: '#27AE60',
        gold: '#F1C40F',
        dark: '#0D0D1A',
        surface: '#111827',
        light: '#F8FAFC',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        accent: ['var(--font-montserrat)', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #00B4CC 0%, #6B21A8 100%)',
        'brand-gradient-full': 'linear-gradient(135deg, #00B4CC 0%, #6B21A8 50%, #C0392B 100%)',
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-15px) rotate(3deg)' },
        },
        'pulse-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(37,211,102,0.5)' },
          '50%': { boxShadow: '0 0 0 12px rgba(37,211,102,0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
