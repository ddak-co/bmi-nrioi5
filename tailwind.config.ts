import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        underweight: '#3b82f6',
        normal: '#10b981',
        overweight: '#f59e0b',
        obese: '#ef4444',
      },
    },
  },
  plugins: [],
};

export default config;
