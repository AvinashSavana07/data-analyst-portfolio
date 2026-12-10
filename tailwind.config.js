/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#091016',
        steel: {
          DEFAULT: '#5895B0',
          dark: '#407D96',
          glow: '#3B6B82',
        },
        olive: '#8D9B71',
        sand: '#C7BEA5',
        textPrimary: '#F1F5F9',
        textSecondary: '#94A7B5',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        steel: '0 0 36px rgba(88, 149, 176, 0.28)',
      },
    },
  },
  plugins: [],
};
