/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        encre: 'rgb(var(--encre) / <alpha-value>)',
        charbon: 'rgb(var(--charbon) / <alpha-value>)',
        porcelaine: 'rgb(var(--porcelaine) / <alpha-value>)',
        lin: 'rgb(var(--lin) / <alpha-value>)',
        laiton: 'rgb(var(--laiton) / <alpha-value>)',
        fumee: 'rgb(var(--fumee) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Bodoni Moda"', '"Didot"', 'Georgia', 'serif'],
        sans: ['Jost', '"Futura"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      maxWidth: { page: '84rem' },
    },
  },
  plugins: [],
};
