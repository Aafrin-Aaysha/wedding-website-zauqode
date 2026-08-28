/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FDF8F1',
        champagne: '#F4E4CC',
        wine: '#8F1D2C',
        rose: '#A9364A',
        blush: '#DFA3A8',
        antique: '#B8893C',
        softGold: '#D8B66A',
        text: '#3D2A24',
        muted: '#765F57',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(61, 42, 36, 0.08)',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 1s ease-out both',
      },
    },
  },
  plugins: [],
};
