/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F5F6F8',
          dim: '#ECEEF2',
        },
        ink: {
          DEFAULT: '#12141C',
          soft: '#3A3D4A',
          faint: '#6B6E7C',
        },
        void: {
          DEFAULT: '#0B0D12',
          raised: '#12151D',
          line: '#1F232E',
        },
        mist: {
          DEFAULT: '#E7E9EE',
          soft: '#A6A9B6',
        },
        focus: {
          50: '#EEF0FF',
          200: '#C3C7FF',
          400: '#7B7FFA',
          500: '#5B5FEF',
          600: '#4548C9',
          700: '#34378F',
        },
        ember: {
          400: '#FFA366',
          500: '#FF8A4C',
          600: '#E86F30',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'ember-fade': 'linear-gradient(135deg, #5B5FEF 0%, #7B7FFA 45%, #FF8A4C 100%)',
        'grid-light': 'linear-gradient(to right, #E2E4EA 1px, transparent 1px), linear-gradient(to bottom, #E2E4EA 1px, transparent 1px)',
        'grid-dark': 'linear-gradient(to right, #1B1E28 1px, transparent 1px), linear-gradient(to bottom, #1B1E28 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(91,95,239,0.15), 0 20px 60px -20px rgba(91,95,239,0.45)',
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { opacity: 0.35 },
          '50%': { opacity: 0.8 },
        },
        drift: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
          '100%': { transform: 'translateY(0px)' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 3.2s ease-in-out infinite',
        drift: 'drift 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
