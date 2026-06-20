/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'violet-brand': 'var(--violet-500)',
        'violet-light': 'var(--violet-400)',
        'violet-subtle': 'var(--violet-100)',
        'rose-brand': 'var(--rose-400)',
        'rose-subtle': 'var(--rose-100)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '14px',
        'btn': '10px',
        'pill': '20px',
        'tag': '8px',
      },
      spacing: {
        'screen-x': '20px',
        'nav': '64px',
        'header': '56px',
      },
      fontSize: {
        'floor': ['13px', '1.4'],
        'body': ['16px', '1.6'],
        'small': ['13px', '1.4'],
        'label': ['11px', { lineHeight: '1', letterSpacing: '0.08em', fontWeight: '500' }],
      }
    },
  },
  plugins: [],
}
