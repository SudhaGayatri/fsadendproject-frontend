/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'handloom-saffron': '#FF6B35',
        'handloom-gold': '#D4A017',
        'handloom-teal': '#2D6A4F',
        'handloom-cream': '#FFF8E7',
        'handloom-brown': '#8B4513',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
