// tailwind.config.js
import { defineConfig } from 'tailwindcss'

export default defineConfig({
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // (optional – we’ll add CSS‐variable colors below if you want)
    }
  },
  plugins: [],
})
