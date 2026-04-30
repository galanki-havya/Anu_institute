/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A2A43",
          light: "#1A3A53",
          dark: "#051520",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#DDB93A",
          dark: "#A8841A",
        },
        accent: {
          green: "#4CAF50",
          red: "#D32F2F",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C9A227 0%, #DDB93A 50%, #A8841A 100%)",
        "navy-gradient": "linear-gradient(135deg, #051520 0%, #0A2A43 50%, #1A3A53 100%)",
        "hero-gradient": "linear-gradient(135deg, rgba(10,42,67,0.92) 0%, rgba(26,58,83,0.85) 50%, rgba(201,162,39,0.3) 100%)",
      },
      boxShadow: {
        gold: "0 0 20px rgba(201, 162, 39, 0.4)",
        "gold-lg": "0 0 40px rgba(201, 162, 39, 0.6)",
        glass: "0 8px 32px rgba(10, 42, 67, 0.3)",
      },
      animation: {
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(201, 162, 39, 0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(201, 162, 39, 0.8)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
