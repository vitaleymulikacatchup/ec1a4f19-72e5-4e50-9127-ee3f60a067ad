/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hs-dark': '#2a2a2a',
        'hs-darker': '#1a1a1a',
        'hs-blue': '#4a90e2',
        'hs-green': '#5cb85c',
        'hs-purple': '#9b59b6',
        'hs-orange': '#f0ad4e',
        'hs-red': '#d9534f',
        'hs-yellow': '#f0ad4e',
        'hs-cyan': '#5bc0de',
        'hs-pink': '#e91e63',
        'hs-teal': '#17a2b8',
        'hs-indigo': '#6610f2',
        'hs-gray': '#6c757d'
      },
      fontFamily: {
        'sans': ['Arial', 'sans-serif']
      }
    },
  },
  plugins: [],
}