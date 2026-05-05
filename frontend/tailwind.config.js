/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bakery: {
          light: '#ffffff',
          primary: '#5c1e06', 
          pink: '#fae5eb',
          accent: '#FCD7B6',
          text: '#1a1a1a',
          navbg: '#ffffff'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
