/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/client/index.html", "./src/client/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        court: {
          bg: "#F4EFE6",
          card: "#FBF8F3",
          raised: "#FFFDFA",
          sink: "#F0E9DF",
          line: "#EADFD1",
          lineDeep: "#DFD1C0",
          ink: "#241E19",
          inkSoft: "#4A4038",
          mute: "#7B6E63",
          orange: "#FF4500",
          orangeDeep: "#E63C00",
          orangeSoft: "#FFE7D9",
          orangeTint: "#FFF3EA",
          brown: "#B4703F",
          gold: "#E0A21C",
          yta: "#C8231B",
          nta: "#17803A",
          esh: "#7A2DA6",
          nah: "#12306B",
        },
      },
      fontFamily: {
        display: ['"Baloo 2"', '"Trebuchet MS"', "system-ui", "sans-serif"],
        sans: ["Nunito", '"Trebuchet MS"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "26px",
      },
      boxShadow: {
        card: "0 16px 30px -26px rgba(112,74,38,.55)",
        pill: "0 8px 18px -12px rgba(239,74,0,.75)",
        soft: "0 2px 6px rgba(112,74,38,.06)",
      },
      keyframes: {
        // Opacity only: no lingering transform that would rasterize text at a
        // fractional scale and make the card look soft.
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "none" },
        },
      },
      animation: {
        fade: "fade .3s ease-out both",
        rise: "rise .36s ease-out both",
      },
    },
  },
  plugins: [],
};
