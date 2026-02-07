import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f3f9',
          100: '#d9e1ef',
          200: '#b3c3df',
          300: '#8da5cf',
          400: '#6787bf',
          500: '#4169af',
          600: '#34548c',
          700: '#273f69',
          800: '#1a2a46',
          900: '#0d1523',
          950: '#060a11',
        },
        gold: {
          50: '#fef9e7',
          100: '#fcefc3',
          200: '#f9df87',
          300: '#f6cf4b',
          400: '#f3bf0f',
          500: '#d4a50d',
          600: '#a9840a',
          700: '#7e6308',
          800: '#544205',
          900: '#2a2103',
          950: '#151001',
        },
        bronze: {
          50: '#fdf6f0',
          100: '#f9e8d9',
          200: '#f3d1b3',
          300: '#edba8d',
          400: '#e7a367',
          500: '#cd8c41',
          600: '#a47034',
          700: '#7b5427',
          800: '#52381a',
          900: '#291c0d',
          950: '#140e07',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
