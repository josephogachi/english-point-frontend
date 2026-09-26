import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Extracted directly from the English Point logo provided
        brand: {
          orange: '#F28522', // The primary cursive logo color
          dark: '#050505',   // A rich, luxurious true black
        }
      },
      fontFamily: {
        // We will use standard sans for UI, but leave room for a serif/script for headings if needed later
        sans: ['var(--font-inter)'],
      }
    },
  },
  plugins: [],
};
export default config;