/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        color1: "#06B6D4",
        color2: "#581C87",
        color3: "#DB2777",
        color4: "#3e1174",
        colorIcon:"#0AC6F5",
      },
    },
    fontFamily: {
      Gwendolyn: ["Gwendolyn", "sans-serif"],
      noto: ["Noto Sans", "sans-serif"],
      poppins: ["Poppins", "sans-seri"],
    },
  },

  plugins: [require("tailwind-scrollbar")],
};
