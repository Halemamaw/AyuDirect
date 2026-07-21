/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        civic: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          600: '#0B4EA2',
          700: '#073B7A',
        },
      },
      boxShadow: {
        shell: '0 18px 55px rgba(7, 59, 122, 0.16)',
      },
    },
  },
  plugins: [],
}
