/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        terracotta: {
          DEFAULT: '#B83A2D',
          dark: '#9A2F24',
          deep: '#7C261D',
          light: '#D95F50',
          50: '#FBEEEC',
          100: '#F6DCD8',
        },
        cream: {
          DEFAULT: '#FAF7F2',
          dark: '#F1EAE0',
          deeper: '#E9DFD0',
        },
        espresso: {
          DEFAULT: '#231F20',
          light: '#4A4445',
          soft: '#736B6C',
        },
        gold: {
          DEFAULT: '#C69C6D',
          light: '#D9B98F',
          dark: '#A87F4F',
          50: '#F7EFE3',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(35, 31, 32, 0.06), 0 12px 32px rgba(35, 31, 32, 0.08)',
        lifted: '0 4px 12px rgba(35, 31, 32, 0.1), 0 20px 48px rgba(35, 31, 32, 0.14)',
      },
    },
  },
  plugins: [],
};
