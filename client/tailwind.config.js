/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#18211f",
        fern: "#24695c",
        coral: "#d95d39",
        gold: "#d9a441",
        mist: "#f5f7f4"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(24, 33, 31, 0.08)"
      }
    }
  },
  plugins: []
};
