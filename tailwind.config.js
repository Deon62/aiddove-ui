/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,html}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F766E',
        secondary: '#5EEAD4',
        background: '#F8FAFC',
        text: '#1F2933',
        success: '#16A34A',
        error: '#DC2626',
      },
    },
  },
  plugins: [],
};
