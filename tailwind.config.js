/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Surfaces — black/white palette derived from soko-logo.jpeg
        bg: {
          primary:   '#0A0A0A', // app background
          secondary: '#121212', // sidebars, top bar
          card:      '#171717', // cards, modals
          elevated:  '#222222', // inputs, chips
        },
        // Brand gold — extracted from logo (dominant non-monochrome: ~#D0A030)
        gold: {
          DEFAULT: '#D4A017', // primary brand gold
          light:   '#E8C766', // hover / highlights
          dark:    '#A8820E', // pressed / borders
          ring:    '#B8902A', // for focus rings on dark
        },
        green: {
          cta:   '#22C55E',
          dark:  '#16A34A',
          light: '#4ADE80',
        },
        danger:  '#EF4444',
        warning: '#F59E0B',
        info:    '#3B82F6',
      },
      fontFamily: {
        // Primary brand font
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        heading: ['Nunito', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
