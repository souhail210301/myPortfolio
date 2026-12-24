/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        night: 'var(--bg-night)',
        surface: 'var(--bg-surface)',
        sunset: 'var(--sunset)',
        dusk: 'var(--dusk)',
        sand: 'var(--sand)',
        'sand-muted': 'var(--sand-muted)',
        primary: {
          DEFAULT: 'var(--sunset)',
          400: 'var(--sunset)',
          500: 'var(--sunset)',
          600: 'var(--sunset)',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
      },
      boxShadow: {
        glow: 'var(--shadow-glow)',
      },
      maxWidth: {
        content: '1100px',
      },
      screens: {
        bp: '700px',
      },
    },
  },
  plugins: [],
}
