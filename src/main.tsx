import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
// Polices auto-hébergées (sous-ensemble latin, accents français inclus)
import '@fontsource/bodoni-moda/latin-400.css';
import '@fontsource/bodoni-moda/latin-400-italic.css';
import '@fontsource/bodoni-moda/latin-500.css';
import '@fontsource/jost/latin-300.css';
import '@fontsource/jost/latin-400.css';
import '@fontsource/jost/latin-500.css';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
