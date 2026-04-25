import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace']
      },
      colors: {
        background: '#FFF8EE',
        surface: '#FFFFFF',
        panel: '#FFF2DE',
        border: '#F2D8B4',
        'border-bright': '#EFBB80',
        primary: '#E67E22',
        accent: '#CC5A12',
        gold: '#F0A93A',
        muted: '#8B6C4E',
        danger: '#CC4B37'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(230,126,34,0.38), 0 10px 28px rgba(230,126,34,0.25)',
        'glow-sm': '0 0 0 1px rgba(230,126,34,0.22), 0 6px 18px rgba(230,126,34,0.16)',
        card: '0 1px 2px rgba(124,74,28,0.08), 0 10px 28px rgba(207,153,102,0.18)',
        'card-hover': '0 0 0 1px rgba(230,126,34,0.2), 0 18px 34px rgba(214,145,82,0.25), 0 2px 6px rgba(124,74,28,0.12)',
        'inset-top': 'inset 0 1px 0 rgba(255,255,255,0.8)',
        inner: 'inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(161,112,58,0.12)'
      },
      backgroundImage: {
        'grid-fade': 'linear-gradient(to right, rgba(230,126,34,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,126,34,0.08) 1px, transparent 1px)',
        'hero-glow': 'radial-gradient(ellipse at 20% -8%, rgba(230,126,34,0.22) 0%, transparent 52%), radial-gradient(ellipse at 82% 10%, rgba(255,183,102,0.2) 0%, transparent 42%)'
      },
      animation: {
        'fade-up': 'fadeUp 0.45s ease-out both',
        'fade-in': 'fadeIn 0.35s ease-out both',
        'slide-right': 'slideRight 0.3s ease-out both',
        'progress-bar': 'progressBar 1.8s ease-in-out infinite'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        progressBar: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(400%)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
