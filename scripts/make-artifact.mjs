// Transforme le build mono-fichier en page publiable comme Artifact claude.ai :
// pas de <html>/<head>/<body> (ajoutés à la publication), React chargé depuis cdnjs.
import { readFileSync, writeFileSync, cpSync, mkdirSync } from 'node:fs';

const html = readFileSync('dist-artifact/index.html', 'utf8');
const styles = [...html.matchAll(/<style[^>]*>[\s\S]*?<\/style>/g)].map((m) => m[0]).join('\n');
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');

const out = `<title>Rayane Watches</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="Rayane Watches — prototype de boutique en ligne">
${styles}
<div id="root"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script>
${scripts.replace(/<\/script/gi, '<\\/script')}
</script>
`;
mkdirSync('dist-artifact/site', { recursive: true });
writeFileSync('dist-artifact/site/index.html', out);
cpSync('public/img', 'dist-artifact/site/img', { recursive: true });
console.log('artifact page:', (out.length / 1024).toFixed(0), 'KB');
