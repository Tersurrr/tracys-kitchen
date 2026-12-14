import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette: warm paper, deep ink, pepper red, leaf green (from the logo), plantain yellow.
        snow: '#FFFFFF',
        cream: {
          DEFAULT: '#FBF6EE',
          dark: '#F3EADB',
          deep: '#E9DCC6',
        },
        ink: {
          DEFAULT: '#221A15',
          soft: '#4A3F37',
          muted: '#6E6157',
        },
        pepper: {
          DEFAULT: '#B5381E',
          light: '#D04E31',
          dark: '#8E2A15',
        },
        leaf: {
          DEFAULT: '#2F5E3A',
          light: '#E3EDDF',
          dark: '#1F4128',
        },
        plantain: {
          DEFAULT: '#F2B53B',
          light: '#FCEBC4',
        },
        // Legacy accent name used by checkout/detail/admin screens, now mapped to the brand red.
        gold: {
          DEFAULT: '#B5381E',
          light: '#D04E31',
          dark: '#8E2A15',
        },
        charcoal: {
          DEFAULT: '#221A15',
          light: '#2C231D',
          soft: '#362B24',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C2401F 0%, #A3321A 100%)',
      },
      boxShadow: {
        'gold-soft': '0 8px 20px -12px rgba(142, 42, 21, 0.55)',
        card: '0 1px 2px rgba(34, 26, 21, 0.06), 0 12px 32px -18px rgba(34, 26, 21, 0.28)',
        lift: '0 2px 4px rgba(34, 26, 21, 0.06), 0 22px 44px -22px rgba(34, 26, 21, 0.4)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
      },
    },
  },
  plugins: [],
};

export default config;
