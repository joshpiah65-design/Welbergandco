/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './app.js',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#070a0f',
        panel: '#0e141f',
        accent: '#38bdf8',
      },
    },
  },
  plugins: [],
};
