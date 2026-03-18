import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EAF2FF',
          100: '#D6E5FF',
          200: '#ADC9FF',
          300: '#85AEFF',
          400: '#5C92FF',
          500: '#2C6BFF',
          600: '#1F56D6',
          700: '#1843A8',
          800: '#12327C',
          900: '#0B1F4C',
        },
      },
      boxShadow: {
        card: '0 10px 22px rgba(16,24,40,0.08)',
      },
      borderRadius: {
        xl: '16px',
        '2xl': '20px',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config

