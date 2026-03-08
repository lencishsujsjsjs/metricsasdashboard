/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          900: '#0B192C',
          700: '#1A365D',
          500: '#2B6CB0',
        },
        secondary: {
          600: '#DD6B20',
          500: '#ED8936',
        },
        accent: {
          100: '#EBF8FF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
