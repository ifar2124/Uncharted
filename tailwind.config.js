/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair:  ['Playfair Display', 'serif'],
        condensed: ['Barlow Condensed', 'sans-serif'],
        barlow:    ['Barlow', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
