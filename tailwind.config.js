/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        medical: '#0B63C4',
        skyaccent: '#1283E0',
        paper: '#F8FAFC',
      },
      fontFamily: {
        display: ['Alexandria', 'sans-serif'],
        sans: ['"Readex Pro"', '"Readex Pro"', 'system-ui', 'sans-serif'],
        arabic: ['"Readex Pro"', '"Readex Pro"', 'system-ui', 'sans-serif'],
        serif: ['"Alexandria"', '"Readex Pro"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
