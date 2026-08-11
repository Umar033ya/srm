/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          400: '#6d7cf7',
          500: '#3f5df0',
          600: '#3352e6',
          700: '#2743c9',
          900: '#0b0f19',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(30, 41, 90, 0.15)',
        card: '0 4px 20px -4px rgba(20, 30, 60, 0.08)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
