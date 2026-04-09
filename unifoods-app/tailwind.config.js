/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Primary: Deep Vermillion Red ── */
        brand: {
          50:  '#FFF1EE',
          100: '#FFE0D9',
          200: '#FFC2B4',
          300: '#FF9880',
          400: '#FF6347',
          DEFAULT: '#D4380D',  /* rich vermillion — professional & appetizing */
          600: '#B72E09',
          dark: '#9A2507',
        },
        /* ── Accent: Premium Amber Gold ── */
        gold: {
          light: '#FEF3C7',
          DEFAULT: '#F59E0B',
          dark: '#D97706',
        },
        /* ── Neutrals: Warm Charcoal Scale ── */
        ink: {
          50:  '#FAFAF8',   /* page background */
          100: '#F4F3F0',   /* subtle section bg */
          200: '#E8E6E1',   /* borders */
          300: '#D1CEC8',   /* dividers */
          400: '#9C9790',   /* placeholder text */
          500: '#6B6560',   /* secondary text */
          600: '#4A4540',   /* body text */
          700: '#2E2A26',  /* dark text */
          800: '#1A1714',   /* headings */
          900: '#0F0D0B',   /* near black */
        },
        /* ── Status Colors ── */
        veg: '#00875A',
        nonveg: '#C0392B',
        success: '#059669',
        surface: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(15,13,11,0.06), 0 4px 16px rgba(15,13,11,0.08)',
        'card-hover': '0 4px 6px rgba(15,13,11,0.04), 0 16px 40px rgba(15,13,11,0.12)',
        'brand': '0 4px 20px rgba(212,56,13,0.28)',
        'brand-lg': '0 8px 32px rgba(212,56,13,0.35)',
        'nav': '0 1px 0 rgba(15,13,11,0.06), 0 4px 24px rgba(15,13,11,0.06)',
      },
      backgroundImage: {
        'hero-overlay': 'linear-gradient(135deg, rgba(15,13,11,0.85) 0%, rgba(212,56,13,0.65) 60%, rgba(144,36,7,0.80) 100%)',
        'brand-gradient': 'linear-gradient(135deg, #D4380D 0%, #FF6347 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
        'dark-gradient': 'linear-gradient(135deg, #1A1714 0%, #2E2A26 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'shimmer': 'shimmer 1.8s infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.85)' },
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
