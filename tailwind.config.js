/** @type {import('tailwindcss').Config} */
const { fontFamily } = require("tailwindcss/defaultTheme");
module.exports = {
  content: ["./views/**/*.{ejs,html,js}"],
  theme: {
    extend: {
      colors: {
        'default-color': '#14532d',
        paper: {
          bg: '#f7f4ee',
          card: '#fdfbf7',
          raised: '#efe9df',
        },
        ink: {
          primary: '#1f1b16',
          secondary: '#5e554a',
          muted: '#7b7266',
        }
      },
      fontFamily: {
        sans: ["Inter", ...fontFamily.sans],
        instrument: ["Instrument Serif", ...fontFamily.serif],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", ...fontFamily.mono],
      },
      transitionTimingFunction: {
        'unslop': 'cubic-bezier(0.22, 1, 0.36, 1)',
      }
    }
  },
  plugins: [],
}

