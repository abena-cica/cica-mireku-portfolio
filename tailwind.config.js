/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Adding some initial colors based on standard dark mode aesthetics
        // We can refine these later to match the exact reference
        'dark-bg': '#0a0a0a',
        'card-bg': '#171717',
        primary: '#3b82f6', // blue-500
        'text-primary': '#ededed',
        'text-secondary': '#a1a1aa',
      },
    },
  },
  plugins: [],
}
