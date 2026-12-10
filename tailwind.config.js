/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: '#EDEFF3',
        ink: '#161A23',
        muted: '#5D6576',
        line: '#D5DAE3',
        cobalt: { DEFAULT: '#2B44E8', dark: '#1F33C4', soft: '#E4E8FD' },
        signal: '#FFD23F',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      keyframes: {
        scan: {
          '0%': { top: '0%', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
      },
      animation: {
        scan: 'scan 900ms cubic-bezier(.45,.05,.35,1) 1',
      },
    },
  },
  plugins: [],
};
