import { defineConfig } from 'vite';

// JSX classique (React.createElement) : le même code source sert au build
// standard et au build « artifact » où React est chargé depuis un CDN.
export default defineConfig({
  base: './',
  esbuild: { jsx: 'transform', jsxFactory: 'React.createElement', jsxFragment: 'React.Fragment' },
});
