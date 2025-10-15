/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0EA5E9",   // Light blue
        secondary: "#38BDF8", // Bright blue
        accent: "#14B8A6",    // Teal
        background: "#F0F9FF" // Soft background
      },
    },
  },
  plugins: [],
}
