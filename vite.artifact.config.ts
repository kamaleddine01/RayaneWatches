import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Build d'aperçu hébergé : un seul fichier HTML, React chargé depuis cdnjs,
// images publiées à côté de la page (dossier img/).
export default defineConfig({
  base: './',
  esbuild: { jsx: 'transform', jsxFactory: 'React.createElement', jsxFragment: 'React.Fragment' },
  publicDir: false,
  plugins: [viteSingleFile()],
  build: {
    outDir: 'dist-artifact',
    emptyOutDir: true,
    rollupOptions: {
      external: ['react', 'react-dom', 'react-dom/client'],
      output: {
        format: 'iife',
        globals: { react: 'React', 'react-dom': 'ReactDOM', 'react-dom/client': 'ReactDOM' },
      },
    },
  },
});
