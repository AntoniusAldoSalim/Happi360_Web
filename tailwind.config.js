/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        burgundy: '#A1293B',
        golden:   '#F5A623',
        pink:     '#F4A8B6',
        orange:   '#FF7A00',
        beige:    '#F5EAE0',
        peach:    '#FAD4C0',
        salmon:   '#D4857A',
        rose:     '#BF7A8E',
      },
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
