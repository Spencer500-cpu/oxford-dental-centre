/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#123f43',
        teal: '#1d7775',
        mint: '#eaf3ef',
        cream: '#faf8f3',
        ink: '#1c3030'
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif']
      },
      boxShadow: { soft: '0 18px 55px rgba(18, 63, 67, .10)' }
    }
  },
  plugins: []
}