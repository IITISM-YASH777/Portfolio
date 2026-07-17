/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#000000',
        ink: '#0A0A0C',
        panel: '#101014',
        edge: '#1C1C22',
        neon: {
          emerald: '#00E5A0',
          aqua: '#66D9FF',
        },
        mist: '#9CA0AB',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
        marquee: 'marquee 30s linear infinite',
        'glow-line': 'glowLine 3s ease-in-out infinite',
        scrollDot: 'scrollDot 2s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glowLine: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
        scrollDot: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '70%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '0' },
        },
      },
      boxShadow: {
        'neon-emerald': '0 0 20px rgba(0, 229, 160, 0.25)',
        'neon-aqua': '0 0 20px rgba(102, 217, 255, 0.25)',
      },
      letterSpacing: {
        mega: '0.35em',
      },
    },
  },
  plugins: [],
};
