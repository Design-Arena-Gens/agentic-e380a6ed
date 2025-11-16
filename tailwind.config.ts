import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-family, "Inter")', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: {
          light: '#5ee7df',
          DEFAULT: '#3a7bd5',
          dark: '#2a5298'
        }
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 55%, #fad0c4 100%)',
        'gradient-calm': 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
        'gradient-night': 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)'
      }
    }
  },
  plugins: []
};

export default config;
