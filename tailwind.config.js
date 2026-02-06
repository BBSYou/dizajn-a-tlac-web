/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'amber-gold': '#ffbe0b',
        'blaze-orange': '#fb5607',
        'neon-pink': '#ff006e',
        'blue-violet': '#8338ec',
        'azure-blue': '#3a86ff',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        'tighter-massive': '-0.05em',
      },
    },
  },
  plugins: [],
}
