/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1B5E20', light: '#2E7D32', dark: '#003300', soft: '#E8F5E9' },
        gold: { DEFAULT: '#C9A84C', light: '#F0C040', dark: '#A07820' },
      },
      fontFamily: {
        bangla: ['Noto Serif Bengali', 'SolaimanLipi', 'serif'],
      }
    }
  },
  plugins: []
}
