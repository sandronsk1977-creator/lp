/* Configuração visual compartilhada (carregada depois do CDN do Tailwind) */
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a'
        },
        ink: {
          900: '#0b1220',
          800: '#111b2e',
          700: '#1f2b44'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 18px 50px -20px rgba(15, 23, 42, 0.28)',
        lift: '0 28px 60px -18px rgba(15, 23, 42, 0.38)'
      }
    }
  }
};
