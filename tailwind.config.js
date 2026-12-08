/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        serif: ['Instrument Serif', 'serif'],
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        void: '#060608',
        surface: '#0d0e12',
        panel: '#13151b',
        line: '#1f222c',
        ink: '#f4f1ea',
        muted: '#8e92a0',
        signal: '#ff4d00',
        mint: '#00e5a3',
        amber: '#e2b714',
      },
    },
  },
  plugins: [],
};
