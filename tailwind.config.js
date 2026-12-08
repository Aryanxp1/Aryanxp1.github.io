/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Instrument Serif', 'serif'],
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        void: '#070709',
        surface: '#0D0E12',
        panel: '#121318',
        line: 'rgba(255, 255, 255, 0.08)',
        ink: '#F5F2EB',
        muted: '#A1A1AA',
        champagne: '#E5C07B',
        glacier: '#7DD3FC',
        emerald: '#34D399',
      },
    },
  },
  plugins: [],
};
