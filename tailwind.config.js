/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // important for toggling via a class
  content: [
    './src/**/*.{js,ts,jsx,tsx}', // update paths to your React app files
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
