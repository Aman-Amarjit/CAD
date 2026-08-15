/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cad: {
          dark: '#0e1117',
          surface: '#161b22',
          panel: '#1f242d',
          border: '#2d333b',
          accent: '#00e5ff',
          blue: '#2f80ed',
          gold: '#e2b93b',
          green: '#27ae60',
          red: '#eb5757',
          purple: '#9b51e0',
          text: '#e6edf3',
          muted: '#8b949e',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Roboto Mono', 'monospace'],
        sans: ['Inter', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
