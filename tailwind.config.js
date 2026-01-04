/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'darkest-gray': 'rgb(5, 5, 5)',
        'very-dark-gray': 'rgb(10, 10, 11)',
        'dark-gray-1': 'rgb(15, 15, 16)',
        'dark-gray-2': 'rgb(15, 15, 16)',
        'almost-black': 'rgb(18, 18, 18)',
        'dark-gray-3': 'rgb(20, 20, 21)',
        'dark-gray-4': 'rgb(25, 25, 26)',
        'border-color': 'rgb(32, 32, 33)',
        'dark-gray-6': 'rgb(40, 40, 42)',
        'dark-gray-7': 'rgb(45, 45, 47)',
        'light-gray-1': 'rgb(117, 117, 117)',
        'light-gray-2': 'rgb(153, 153, 153)',
        'light-gray-3': 'rgb(204, 204, 204)',
        'very-light-gray': 'rgb(230, 230, 230)',
      },
      fontFamily: {
        'space-grotesk': ['Space Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

