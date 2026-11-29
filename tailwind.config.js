/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          darkest: '#140F32',
          navy: '#1A143E',
          deep: '#211A4D',
          purple: '#29205F',
          violet: '#322775',
          accent: '#20D49A',
          gold: '#D97706',
          lavender: '#F5F4FA',
          border: '#E3E1EC',
          muted: '#8A82B8',
          subtle: '#D1CDE7',
          gray: '#5F5F6B'
        }
      },
      fontFamily: {
        heading: ['Poppins', 'Manrope', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
