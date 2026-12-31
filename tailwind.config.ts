import type { Config } from "tailwindcss";

const convertToRGB = (variableName: string) => `rgba(var(${variableName}))`;

const config: Config = {
  darkMode: ["class", '[data-theme*="dark"]'],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        custom: {
          primary: {
            10: convertToRGB("--color-primary-10"),
            20: convertToRGB("--color-primary-20"),
            100: convertToRGB("--color-primary-100"),
            200: convertToRGB("--color-primary-200"),
            300: convertToRGB("--color-primary-300"),
            DEFAULT: convertToRGB("--color-primary-100"),
          },
          background: {
            80: convertToRGB("--color-background-80"),
            90: convertToRGB("--color-background-90"),
            100: convertToRGB("--color-background-100"),
            DEFAULT: convertToRGB("--color-background-100"),
          },
          text: {
            100: convertToRGB("--color-text-100"),
            200: convertToRGB("--color-text-200"),
            300: convertToRGB("--color-text-300"),
            400: convertToRGB("--color-text-400"),
            DEFAULT: convertToRGB("--color-text-100"),
          },
          border: {
            100: convertToRGB("--color-border-100"),
            200: convertToRGB("--color-border-200"),
            300: convertToRGB("--color-border-300"),
            400: convertToRGB("--color-border-400"),
            DEFAULT: convertToRGB("--color-border-200"),
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
