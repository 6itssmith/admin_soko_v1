/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          primary:   'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          card:      'var(--bg-card)',
          elevated:  'var(--bg-elevated)',
        },
        gold: {
          DEFAULT: '#D4A017',
          light:   '#E8C766',
          dark:    '#A8820E',
          ring:    '#B8902A',
        },
        green: { cta: '#22C55E', dark: '#16A34A', light: '#4ADE80' },
        danger:  '#EF4444',
        warning: '#F59E0B',
        info:    '#3B82F6',
        border:  'var(--border)',
        surface: 'var(--surface)',
      },
      fontFamily: {
        sans:    ['Nunito', 'system-ui', 'sans-serif'],
        heading: ['Nunito', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      screens: {
        xs: '400px',
      },
    },
  },
  plugins: [],
}
