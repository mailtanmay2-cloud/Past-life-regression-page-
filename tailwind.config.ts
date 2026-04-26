import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sacred-deep': '#2D1B69',      // Deep Violet - navbar, footer, backgrounds
        'sacred-royal': '#6B46C1',     // Royal Purple - primary buttons, accents
        'sacred-lavender': '#9F7AEA',  // Lavender - secondary elements, icons
        'sacred-gold': '#D4A017',      // Sacred Gold - CTA buttons, highlights
        'sacred-petal': '#F5F0FF',     // Petal White - page background, cards
        'sacred-night': '#1A0D3D',     // Night - body text, headings
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.7s ease-out',
        'glow': 'glow 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 160, 23, 0.5)' },
          '50%': { boxShadow: '0 0 30px rgba(212, 160, 23, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
