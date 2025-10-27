/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          bg: '#0B0B0B',
          secondary: '#1A1A1A',
          accent: '#16A34A',
          accentLight: '#4ADE80',
          accentHover: '#22C55E',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#B3B3B3',
        },
        error: '#F87171',
        doctor: '#14B8A6',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(22, 163, 74, 0.3)',
        'glow-lg': '0 0 30px rgba(22, 163, 74, 0.5)',
      },
    },
  },
  plugins: [],
}
