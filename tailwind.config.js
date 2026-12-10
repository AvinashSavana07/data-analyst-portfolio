/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0F14',
        steel: {
          DEFAULT: '#6BA4BF',
          dark: '#538CA8',
          glow: '#4E829C',
        },
        olive: '#8B9474',
        sand: '#C5BCA8',
        textPrimary: '#F3F6F8',
        textSecondary: '#9BB0BF',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        steel: '0 0 36px rgba(107, 164, 191, 0.25)',
      },
    },
  },
  plugins: [],
};
