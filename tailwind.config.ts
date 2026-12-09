import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'warm-ivory': '#FFFDFB',
        charcoal: {
          950: '#161311', // Deep Architectural Espresso-Charcoal
          900: '#211C18', // Rich Timber Espresso
          850: '#2B241E', // Elevated Joinery Umber
          800: '#38302A', // Subhead & Table Header Umber
          750: '#423931',
          700: '#483F37', // Lead Paragraph Umber
          600: '#5A4E42',
          500: '#6C5D4F',
          400: '#7A7067',
          300: '#DFD5C6',
          200: '#F3ECE1',
        },
        ivory: {
          50: '#FFFFFF',  // Pure Crisp Architectural White
          100: '#FAF7F2', // Primary Warm Parchment / Alabaster Ground
          200: '#F3ECE1', // Secondary Warm Architectural Sand Surface
          300: '#E8DFD1', // Crisp Hairline Card & Grid Border
          400: '#D8CBBB',
          500: '#8A7E73',
        },
        bronze: {
          50: '#FAF6EF',
          100: '#F5EFE6',
          200: '#EBE0CE',
          300: '#D8C29D',
          400: '#C5A880', // Signature AfriSMME Hub Champagne Bronze
          500: '#9E7D4E', // Architectural Brass / Hardwood Gold
          600: '#8A6532', // Deep Burnished Bronze
          700: '#705123',
          800: '#543C18',
          900: '#38270F',
        },
        timber: {
          900: '#2C1D12',
          700: '#5C3D28',
          500: '#8B5E3C',
          300: '#C49A76',
        },
      },
      fontSize: {
        '2xs': ['0.75rem', { lineHeight: '1.15rem', letterSpacing: '0.03em' }],
        xs: ['0.8125rem', { lineHeight: '1.3rem' }],
        sm: ['0.9375rem', { lineHeight: '1.5rem' }],
        base: ['1rem', { lineHeight: '1.65rem' }],
        lg: ['1.125rem', { lineHeight: '1.7rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '1.95rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.6rem' }],
        'display-1': ['clamp(2.25rem, 1.6rem + 2.5vw, 3.85rem)', { lineHeight: '1.06', letterSpacing: '-0.02em' }],
        'display-2': ['clamp(1.85rem, 1.4rem + 1.8vw, 3.05rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'display-3': ['clamp(1.5rem, 1.25rem + 1vw, 2.15rem)', { lineHeight: '1.18', letterSpacing: '-0.01em' }],
        'display-4': ['clamp(1.25rem, 1.15rem + 0.4vw, 1.5rem)', { lineHeight: '1.3' }],
        lead: ['clamp(1.0625rem, 1rem + 0.3vw, 1.22rem)', { lineHeight: '1.65' }],
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        normal: '0',
        wide: '0.04em',
        wider: '0.08em',
        widest: '0.15em',
        cinematic: '0.22em',
      },
      boxShadow: {
        'subtle-dark': '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
        'elevated-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.6)',
        'bronze-glow': '0 0 28px -5px rgba(197, 168, 128, 0.28)',
        'architectural': '0 10px 30px -10px rgba(33, 28, 24, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
