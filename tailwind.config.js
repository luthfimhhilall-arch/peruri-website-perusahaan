/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './resources/views/**/*.blade.php',
    './resources/js/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'peruri-navy':   { DEFAULT: '#0A1F3F', light: '#0F2B54', dark: '#06142B' },
        'peruri-gold':   { DEFAULT: '#C8963E', light: '#D4A853', dark: '#B8862E' },
        'peruri-green':  { DEFAULT: '#1B5E3F', light: '#2E7D52' },
        'peruri-gray':   { DEFAULT: '#F5F5F5', mid: '#9CA3AF', dark: '#4B5563' },
        'peruri-white':  '#FAFAFA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
