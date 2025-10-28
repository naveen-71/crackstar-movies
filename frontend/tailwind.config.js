/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      backgroundImage: {
        "movie-bg": "url('https://images.unsplash.com/photo-1505685296765-3a2736de412f')"
      },
      colors: {
        primary: "#ff004c",
      }
    },
  },
  plugins: [],
}
