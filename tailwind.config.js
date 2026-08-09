/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          forest: '#1F3D2E',   // primary - deep forest green
          forestDark: '#152A20',
          charcoal: '#2A2A26', // secondary
          ivory: '#FAF5EA',    // background - warm ivory/cream
          gold: '#C79A46',     // accent - soft gold
          goldDark: '#AD8236',
          surface: '#FFFFFF',  // surface
          text: '#211F1C',     // dark charcoal text
          muted: '#8C8577',    // warm gray
          border: '#E7DFCF',   // hairline border on ivory/surface
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.18em',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        soft: '0 2px 8px 0 rgba(31, 61, 46, 0.06), 0 1px 2px 0 rgba(31, 61, 46, 0.04)',
        card: '0 4px 16px 0 rgba(31, 61, 46, 0.08)',
        lifted: '0 12px 32px 0 rgba(31, 61, 46, 0.14)',
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
}
