/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Aura Theme Colors
        'aura-bg': '#151520',
        'aura-surface': '#1a1a2e',
        'aura-card': '#16213e',
        'aura-border': '#0f3460',
        'aura-text': '#e8e8e8',
        'aura-text-secondary': '#a8a8b3',
        'aura-accent': '#00d4ff',
        'aura-purple': '#7c3aed',
        'aura-pink': '#ec4899',
        'aura-cyan': '#06b6d4',
        'aura-green': '#10b981',
        'aura-orange': '#f97316',
        'aura-red': '#ef4444',
        'aura-yellow': '#eab308',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(0, 212, 255, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        neonPulse: {
          '0%, 100%': { 
            boxShadow: '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor',
            textShadow: '0 0 5px currentColor, 0 0 10px currentColor'
          },
          '50%': { 
            boxShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
            textShadow: '0 0 10px currentColor, 0 0 20px currentColor'
          },
        },
      },
      backgroundImage: {
        'aura-gradient': 'linear-gradient(135deg, #151520 0%, #1a1a2e 50%, #16213e 100%)',
        'neon-gradient': 'linear-gradient(135deg, #00d4ff 0%, #7c3aed 50%, #ec4899 100%)',
      },
      boxShadow: {
        'neon-cyan': '0 0 8px rgba(0, 212, 255, 0.4), 0 0 16px rgba(0, 212, 255, 0.2)',
        'neon-purple': '0 0 8px rgba(124, 58, 237, 0.4), 0 0 16px rgba(124, 58, 237, 0.2)',
        'neon-pink': '0 0 8px rgba(236, 72, 153, 0.4), 0 0 16px rgba(236, 72, 153, 0.2)',
        'card-glow': '0 4px 12px rgba(0, 212, 255, 0.08), 0 0 24px rgba(0, 212, 255, 0.04)',
      },
    },
  },
  plugins: [],
}
