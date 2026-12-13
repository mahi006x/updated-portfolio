/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#FAF8F3",
          muted: "#F2EFE7",
        },
        ink: {
          DEFAULT: "#17201B",
          muted: "#4A5850",
        },
        forest: {
          DEFAULT: "#1F4D3A",
          soft: "#E6EFE9",
          hover: "#173A2C",
        },
        gold: {
          DEFAULT: "#C49A45",
        },
        night: {
          bg: "#0F1713",
          surface: "#17231C",
          text: "#EDF2EE",
          muted: "#A6B8AD",
          accent: "#7FC8A0",
        },
      },
      fontFamily: {
        serif: ['"DM Serif Display"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        container: "1140px",
      },
    },
  },
  plugins: [],
};
