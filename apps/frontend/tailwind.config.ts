import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b1020',
        paper: '#f4efe6',
        sand: '#ddd0b8',
        accent: '#d97706',
        accentSoft: '#f3b56b',
      },
      boxShadow: {
        panel: '0 24px 80px -36px rgba(11, 16, 32, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
