/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
         fontFamily: {
        'times': ['Times New Roman', 'serif'],
        'agency': ['Agency FB', 'sans-serif'],
        'calisto': ['Calisto MT', 'serif'],
        'Roboto': ['Roboto', 'serif'],
        'DengXian': ['DengXian ', 'serif'],
        'Century': ['Century', 'serif'],
        'Yu Gothic UI': ['Yu Gothic UI', 'serif'],
        'Microsoft YaHei': ['Microsoft YaHei', 'serif'],
        'Arial Narrow': ['Arial Narrow', 'serif'],
        'Arial Narrow': ['Arial Narrow', 'serif'],
      },
      colors: {
        red: {
          500: '#ef4444',
          600: '#dc2626',
        }
      }
    },
  },
  plugins: [],
}



