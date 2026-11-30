/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          50: '#F8F7F2',
          100: '#DAD7CD',
          200: '#C8CEB8',
          300: '#A3B18A',
          400: '#819A72',
          500: '#588157',
          600: '#496C48',
          700: '#344E41',
          800: '#2A3F35',
          900: '#1D2C25',
        },
        sage: {
          dark: '#344E41',
          primary: '#588157',
          secondary: '#A3B18A',
          beige: '#DAD7CD',
          cream: '#F8F7F2',
        },
      }
    },
  },
  plugins: [],
}
