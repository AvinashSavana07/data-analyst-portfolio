/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080F16',
        midnight: '#0D1620',
        steel: {
          DEFAULT: '#5693AF',
          dark: '#437E99',
          glow: '#3D839E',
        },
        olive: '#8B9A6F',
        sand: '#C5BCA2',
        textPrimary: '#F1F5F9',
        textSecondary: '#94A7B5',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Nunito"', 'system-ui', 'sans-serif'],
        display: ['"Nunito"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        pixar: '0 20px 50px -12px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
        steelGlow: '0 0 34px rgba(86, 147, 175, 0.34)',
      },
    },
  },
  plugins: [],
};
