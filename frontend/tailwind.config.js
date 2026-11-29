/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2c7a7b', // Dark teal from image
        secondary: '#68d391', // Light green
        background: '#f7fafc', // Off white
      }
    },
  },
  plugins: [],
}