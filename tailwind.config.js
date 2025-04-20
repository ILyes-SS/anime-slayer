// filepath: /home/ilyes/react-projects/anime-slayer/tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        text: "#adafb1", // Light text color for contrast
        background: "#182128", // Dark background color
        primary: "#152f3e", // Deep blue-gray primary color
        secondary: "#252d38", // Darker grayish secondary color
        accent: "#29313c", // Slightly lighter grayish-blue accent
        highlight: "#262e39", // Another deep shade for highlights
      },
      fontFamily: {
        heading: "Bebas",
        body: "Poppins",
      },
      screens: {
        lt400: { max: "399px" },
      },
    },
  },
  plugins: [],
};
