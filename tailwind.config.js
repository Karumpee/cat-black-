/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        olive: { deep: '#3C3A2B', DEFAULT: '#5C5A42', light: '#7A7860', muted: '#9E9C82' },
        gold: { DEFAULT: '#B8A97E', light: '#D4C9A8', dark: '#8E7F56', pale: '#F0EBE0' },
        warm: { DEFAULT: '#F8F6F1', dark: '#EFECE4' },
        ink: '#2C2B24',
        sage: '#A8A690',
      },
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
