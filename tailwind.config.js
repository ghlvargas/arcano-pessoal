/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tarot: {
          base: "#F7F5F0",
          panel: "#FFFFFF",
          text: "#1C1C1E",
          light: "#6E6E73",
          dark: "#141415"
        },
        gold: {
          400: "#E6C77A",
          500: "#DCA740",
          600: "#B8860B"
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        montserrat: ['"Montserrat"', 'sans-serif'],
      },
      animation: {
        'bg-pan': 'bg-pan 20s ease infinite',
      },
      keyframes: {
        'bg-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      }
    },
  },
  plugins: [],
}
