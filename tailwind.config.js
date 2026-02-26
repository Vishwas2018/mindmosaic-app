/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', '"Outfit"', 'system-ui', 'sans-serif'],
      },
      colors: {
        semantic: {
          surface: '#FAFBFE',
          card: '#FFFFFF',
          borderSubtle: '#E4E8F1',
          textPrimary: '#1A1F36',
          textSecondary: '#6B7194',
        },
        brand: {
          bg: '#FAFBFE',
          surface: '#FFFFFF',
          primary: '#4F6EF7',
          'primary-dark': '#3B54D4',
          'primary-light': '#E8EDFE',
          secondary: '#FF7A5C',
          'secondary-light': '#FFF0EC',
          accent: '#22D3A7',
          'accent-light': '#E6FAF4',
          text: '#1A1F36',
          'text-secondary': '#6B7194',
          'text-muted': '#9CA3C4',
          border: '#E4E8F1',
          'border-light': '#F0F2F8',
          purple: '#8B5CF6',
          'purple-light': '#F3F0FF',
        },
      },
      borderRadius: {
        tokenSm: '8px',
        tokenMd: '12px',
        tokenLg: '16px',
        tokenXl: '24px',
      },
      boxShadow: {
        tokenSm: '0 2px 8px rgba(26,31,54,0.06)',
        tokenMd: '0 8px 24px rgba(26,31,54,0.08)',
        tokenLg: '0 18px 40px rgba(26,31,54,0.12)',
      },
    },
  },
  plugins: [],
};
