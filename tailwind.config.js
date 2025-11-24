/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          400: '#1B9AAA',
          500: '#1B9AAA',
          600: '#157A87',
        }
      }
    },
  },
  plugins: [],
}
