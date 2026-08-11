/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Brand accents
        accent: {
          blue: '#8AB4FF',
          ai: '#C6A7FF',
          success: '#9BE7C4',
          warning: '#FFD89B',
          danger: '#FF9B9B',
          teal: '#8CE0E0',
          orchid: '#E0B0FF',
        },
        // Light theme text
        ink: {
          light: {
            primary: '#1C1C1E',
            secondary: '#6E6E73',
          },
          dark: {
            primary: '#F5F6FA',
            secondary: '#A1A5B5',
          },
        },
        // Sidebar panel tokens
        sidebar: {
          light: {
            surface: '#FFFFFF',
            active: '#16171D',
            inactiveIcon: '#9A9AA2',
            inactiveLabel: '#6E6E73',
          },
          dark: {
            surface: '#14151C',
            active: '#2A2C38',
            inactiveIcon: '#6C6E7C',
            inactiveLabel: '#9297AA',
          },
        },
        // App background gradient
        app: {
          lightStart: '#F6F4F1',
          lightEnd: '#EAEBF7',
          darkStart: '#0A0B10',
          darkEnd: '#11131C',
        },
      },
      borderRadius: {
        // Canonical radii used by Flutter widgets
        'bar-r': '2px',
        'cell': '6px',
        'badge-sm': '9px',
        'badge-md': '11px',
        'badge-lg': '14px',
        'btn': '16px',
        'banner': '18px',
        'chip': '20px',
        'stat': '24px',
        'glass': '28px',
        'sidebar': '32px',
      },
      boxShadow: {
        // Per-tier glass shadows (light)
        'glass-primary-light':
          '0 14px 36px -6px var(--accent-glow), 0 8px 24px rgba(0,0,0,0.08)',
        'glass-secondary-light': '0 8px 24px rgba(0,0,0,0.08)',
        'glass-subtle-light': '0 4px 12px rgba(0,0,0,0.05)',
        // Per-tier glass shadows (dark)
        'glass-primary-dark':
          '0 14px 36px -6px var(--accent-glow), 0 8px 24px rgba(0,0,0,0.45)',
        'glass-secondary-dark': '0 8px 24px rgba(0,0,0,0.4)',
        'glass-subtle-dark': '0 4px 12px rgba(0,0,0,0.25)',
        // Sidebar shadows
        'sidebar-light': '0 10px 30px rgba(0,0,0,0.06)',
        'sidebar-dark': '0 10px 30px rgba(0,0,0,0.30)',
        // AI badge glow used in dashboard AiCard
        'ai-badge': '0 3px 10px rgba(198, 167, 255, 0.5)',
      },
      backdropBlur: {
        // Flutter BackdropFilter sigma ≈ CSS px / 2; expose the four canonical values
        'primary-30': '30px',
        'secondary-22': '22px',
        'subtle-12': '12px',
      },
      transitionTimingFunction: {
        'out-cubic': 'cubic-bezier(0.33, 1, 0.68, 1)',
        'out-back': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        180: '180ms',
        220: '220ms',
        260: '260ms',
        350: '350ms',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.8s linear infinite',
      },
    },
  },
  plugins: [],
};
