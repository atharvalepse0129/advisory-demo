import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#f8f3eb",
        brass: "#b28a4a",
        moss: "#24352c",
        cloud: "#ece4d8"
      },
      boxShadow: {
        panel: "0 24px 80px rgba(17, 17, 17, 0.08)"
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(circle at top, rgba(178,138,74,0.22), transparent 38%)"
      }
    }
  },
  plugins: []
};

export default config;
