/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: { primary: '#0A0A0A', secondary: '#121212', card: '#1F1F1F', elevated: '#2A2A2A' },
        gold: { DEFAULT: '#D4AF37', light: '#E8CC6A' },
        green: { cta: '#22C55E', dark: '#16A34A', light: '#4ADE80' },
        danger: '#EF4444',
        warning: '#F59E0B',
        info: '#3B82F6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
