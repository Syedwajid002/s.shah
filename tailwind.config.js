/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#111111',
          red: '#DC2626',
          lightRed: '#EF4444',
          soft: '#F8FAFC',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 24px 70px rgba(17, 17, 17, 0.16)',
      },
    },
  },
  plugins: [],
}
