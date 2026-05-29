/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './src/renderer/index.html',
    './src/renderer/src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#f7f8f3',
        surface: '#ffffff',
        'surface-soft': '#f1f4ec',
        'text-main': '#1f2f2b',
        'text-muted': '#5f6c66',
        border: '#d8ded2',
        'border-dark': '#1f2f2b',
        primary: '#1f3a34',
        'primary-hover': '#172c27',
        accent: '#b7ee9b',
        'accent-soft': '#e7f7dc',
        danger: '#d94b4b',
        warning: '#e0a738',
        success: '#3f9b56',
      },
      borderRadius: {
        DEFAULT: '0.5rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
