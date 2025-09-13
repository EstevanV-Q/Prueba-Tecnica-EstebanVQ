/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: 'hsl(0 0% 13%)', // #222222
          secondary: 'hsl(0 0% 18%)', // #2d2d2d
        },
        primary: {
          DEFAULT: 'hsl(0 100% 25%)', // #800000 - Rojo escarlata
          light: 'hsl(0 100% 35%)',
          dark: 'hsl(0 100% 15%)',
        },
        accent: {
          DEFAULT: 'hsl(45 100% 55%)', // #D4AF37 - Dorado metálico
          light: 'hsl(45 100% 65%)',
          dark: 'hsl(45 100% 45%)',
        },
        text: {
          primary: 'hsl(0 0% 100%)', // Blanco
          secondary: 'hsl(0 0% 85%)', // Gris claro
          muted: 'hsl(0 0% 70%)', // Gris medio
        },
        roulette: {
          red: 'hsl(0 100% 50%)',
          black: 'hsl(0 0% 0%)',
          green: 'hsl(120 100% 25%)',
        }
      },
      fontFamily: {
        headline: ['Playfair Display', 'serif'],
        body: ['PT Sans', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'bounce-gentle': 'bounce 2s infinite',
        'pulse-gold': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      boxShadow: {
        'casino': '0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)',
        'gold': '0 0 20px rgba(212, 175, 55, 0.3)',
        'red': '0 0 20px rgba(128, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
}
