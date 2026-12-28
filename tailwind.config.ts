import type { Config } from 'tailwindcss';

/**
 * Shirley Yamin · שירלי ימין · design tokens
 * Pure white #FFFFFF canvas + logo teal-aqua #17A2A8 only.
 * No gold, no champagne, no beige, no obsidian, no forest green.
 */
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        charcoal: '#1C1917',
        slate: '#525860',
        teal: {
          DEFAULT: '#17A2A8',
          soft: '#4EC3C8',
          ice: '#F0F9FA',
          mist: '#D9F0F2',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Times New Roman', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        latin: ['var(--font-latin)', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      fontSize: {
        'hero-h1': ['clamp(3rem, 5.6vw, 6rem)', { lineHeight: '1.0', letterSpacing: '-0.03em', fontWeight: '400' }],
        'section-h2': ['clamp(2.1rem, 4.2vw, 3.6rem)', { lineHeight: '1.06', letterSpacing: '-0.03em', fontWeight: '400' }],
        'card-h3': ['clamp(1.3rem, 2.2vw, 1.6rem)', { lineHeight: '1.15', letterSpacing: '-0.015em', fontWeight: '500' }],
        'body': ['1rem', { lineHeight: '1.8', fontWeight: '400' }],
        'lead': ['clamp(1.05rem, 1.5vw, 1.2rem)', { lineHeight: '1.85', fontWeight: '300' }],
        'eyebrow': ['0.72rem', { lineHeight: '1.0', letterSpacing: '0.22em', fontWeight: '500' }],
        'button': ['0.9375rem', { lineHeight: '1.0', fontWeight: '500' }],
      },
      spacing: {
        gutter: 'clamp(20px, 5vw, 72px)',
        'sect-y': 'clamp(76px, 9vw, 132px)',
        'header-h': '80px',
      },
      borderRadius: {
        'r-sm': '10px',
        'r-md': '14px',
        'r-lg': '20px',
        'r-xl': '28px',
        'r-full': '999px',
      },
      boxShadow: {
        'sh-xs': '0 1px 2px rgba(23, 162, 168, 0.05), 0 4px 10px rgba(23, 162, 168, 0.04)',
        'sh-sm': '0 2px 8px rgba(23, 162, 168, 0.06), 0 12px 28px rgba(23, 162, 168, 0.06)',
        'sh-md': '0 6px 16px rgba(23, 162, 168, 0.07), 0 24px 48px rgba(23, 162, 168, 0.08)',
        'sh-lg': '0 10px 24px rgba(23, 162, 168, 0.08), 0 40px 80px rgba(23, 162, 168, 0.1)',
        'sh-teal': '0 10px 30px rgba(23, 162, 168, 0.24)',
        'sh-teal-hover': '0 16px 40px rgba(23, 162, 168, 0.32)',
      },
      transitionDuration: {
        't-press': '100ms',
        't-hover': '200ms',
        't-base': '300ms',
        't-slow': '500ms',
        't-modal': '350ms',
        't-drawer': '480ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'ease-in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
        'ease-drawer': 'cubic-bezier(0.32, 0.72, 0, 1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ease-magnetic': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      backdropBlur: {
        'glass': 'saturate(160%) blur(20px)',
        'glass-strong': 'saturate(180%) blur(32px)',
      },
      zIndex: {
        'z-header': '900',
        'z-drawer': '1200',
        'z-cart': '1400',
        'z-modal': '1500',
        'z-toast': '2000',
        'z-float': '800',
      },
    },
  },
  plugins: [],
};

export default config;
