/** @type {import('tailwindcss').Config} */
module.exports = {
 content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {

      colors:{
        "dark_bg":"#141c2e",
        "dark_gray": "#1e2b48",
        "dark-blue":"#007afd"
      }
    },
  },
  plugins: [],
}

