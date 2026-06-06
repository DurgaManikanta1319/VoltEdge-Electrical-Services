/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        electric: {
          blue: '#00e5ff',
          yellow: '#ffcc00',
          orange: '#ff6600',
          dark: '#0a0a0c',
          darker: '#040405',
          grey: '#1a1a1f',
          lightgrey: '#2c2c35',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-blue': '0 0 15px rgba(0, 229, 255, 0.4), 0 0 3px rgba(0, 229, 255, 0.2)',
        'neon-orange': '0 0 15px rgba(255, 102, 0, 0.4), 0 0 3px rgba(255, 102, 0, 0.2)',
        'neon-yellow': '0 0 15px rgba(255, 204, 0, 0.4), 0 0 3px rgba(255, 204, 0, 0.2)',
        'neon-glow': '0 0 25px rgba(0, 229, 255, 0.6)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      }
    },
  },
  plugins: [],
}
