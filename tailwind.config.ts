import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        kenSky: "#C3EBFA",
        kenSkyLight: "#EDF9FD",
        kenPurple: "#CFCEFF",
        kenPurpleLight: "#F1F0FF",
        kenYellow: "#FAE27C",
        kenYellowLight: "#FEFCE8",
      },
    },
  },
  plugins: [],
};
export default config;
