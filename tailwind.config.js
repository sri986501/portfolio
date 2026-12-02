/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dev-bg': 'var(--dev-bg)',
        'dev-surface': 'var(--dev-surface)',
        'dev-border': 'var(--dev-border)',
        'dev-accent': 'var(--dev-accent)',
        'dev-accent-glow': 'var(--dev-accent-glow)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-accent': '0 0 20px -5px var(--dev-accent-glow)',
        'glow-purple': '0 0 20px -5px rgba(168, 85, 247, 0.4)',
        'glow-emerald': '0 0 20px -5px rgba(16, 185, 129, 0.4)',
      }
    },
  },
  plugins: [],
};
