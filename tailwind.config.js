import { draculaColors } from './src/theme/theme';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dracula: {
          bg: draculaColors.background,
          current: draculaColors.currentLine,
          fg: draculaColors.foreground,
          comment: draculaColors.comment,
          cyan: draculaColors.cyan,
          green: draculaColors.green,
          orange: draculaColors.orange,
          pink: draculaColors.pink,
          purple: draculaColors.purple,
          red: draculaColors.red,
          yellow: draculaColors.yellow,
        },
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
};