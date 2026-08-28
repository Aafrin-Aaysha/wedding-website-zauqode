/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#0D0B09',
        ivory: '#F5EFE5',
        gold: '#C49A52',
        terracotta: '#A8663D',
        wedding: '#7C332A',
        rose: '#D8B79A',
        jasmine: '#FFF9F0',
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
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      },
      animation: {
        fadeUp: 'fadeUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) both',
        fadeIn: 'fadeIn 1.2s ease-out both',
        marquee: 'marquee 25s linear infinite',
      },
    },
  },
  plugins: [],
};
