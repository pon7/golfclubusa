/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        racing: {
          DEFAULT: '#0A2F1D',
          50: '#E8EFE9',
          100: '#C7D7CA',
          200: '#9DB9A6',
          300: '#6E9178',
          400: '#3F6B4D',
          500: '#1E4A30',
          600: '#0A2F1D',
          700: '#082518',
          800: '#061B12',
          900: '#04110B',
        },
        cream: {
          DEFAULT: '#F4F1EA',
          50: '#FBFAF7',
          100: '#F4F1EA',
          200: '#EAE5D8',
          300: '#DDD6C3',
          400: '#CCC2A8',
        },
        brass: {
          DEFAULT: '#C5A880',
          50: '#F5EFE3',
          100: '#E8DCC4',
          200: '#D9C7A2',
          300: '#C5A880',
          400: '#B08F5F',
          500: '#947246',
          600: '#735535',
        },
        charcoal: {
          DEFAULT: '#121212',
          50: '#E8E8E8',
          100: '#C4C4C4',
          200: '#9A9A9A',
          300: '#6F6F6F',
          400: '#4A4A4A',
          500: '#2E2E2E',
          600: '#121212',
          700: '#0C0C0C',
          800: '#080808',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.06em',
        ultra: '0.4em',
      },
      maxWidth: {
        editorial: '1600px',
      },
    },
  },
  plugins: [],
};
