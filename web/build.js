/*
 * Genera la versión web (Vercel) a partir de apps-script/Index.html, sin dependencias.
 *   - Reemplaza la etiqueta de plantilla de Apps Script (<?!= manifestUrl ?>) por /manifest.webmanifest
 *   - Inserta la dirección del servidor (variable de entorno API_URL = URL /exec de Apps Script)
 *   - Escribe dist/index.html y dist/manifest.webmanifest
 * Uso local:   API_URL="https://script.google.com/macros/s/XXXX/exec" node web/build.js
 * En Vercel:   Settings → Environment Variables → API_URL
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'apps-script', 'Index.html');
const OUT = path.join(ROOT, 'dist');
const API_URL = (process.env.API_URL || '').trim();
const SITE_NAME = (process.env.SITE_NAME || 'Inmobiliaria').trim();

function fail(msg) { console.error('\n✗ ' + msg + '\n'); process.exit(1); }

if (!API_URL) fail('Falta la variable API_URL (la URL /exec de tu implementación de Apps Script). En Vercel: Settings → Environment Variables → API_URL.');
if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(API_URL)) fail('API_URL no parece una URL de Apps Script válida. Debe ser como https://script.google.com/macros/s/XXXX/exec (la de «Implementar», no la que termina en /dev).');
if (!fs.existsSync(SRC)) fail('No se encontró ' + SRC);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
let html = fs.readFileSync(SRC, 'utf8');

if (!html.includes('<?!= manifestUrl ?>')) fail('Index.html cambió: no se encontró la etiqueta del manifiesto. Revise web/build.js.');
html = html.replace('<?!= manifestUrl ?>', '/manifest.webmanifest');
const leftover = html.match(/<\?[\s\S]*?\?>/);
if (leftover) fail('Index.html tiene etiquetas de plantilla de Apps Script que la versión web no puede procesar: ' + leftover[0]);

html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="api-url" content="' + esc(API_URL) + '">\n<meta name="apple-mobile-web-app-capable" content="yes">');

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), html);

const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><rect width='512' height='512' rx='96' fill='#1f3a5f'/><path d='M96 280 256 140l160 140v120H96z' fill='#fff'/><rect x='224' y='300' width='64' height='100' fill='#1f3a5f'/></svg>";
fs.writeFileSync(path.join(OUT, 'icon.svg'), svg);
fs.writeFileSync(path.join(OUT, 'manifest.webmanifest'), JSON.stringify({
  name: SITE_NAME, short_name: SITE_NAME.slice(0, 12), start_url: '/', scope: '/', display: 'standalone',
  background_color: '#f4f6f9', theme_color: '#1f3a5f', lang: 'es',
  icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }]
}, null, 2));

console.log('✓ Versión web generada en dist/ (servidor: ' + API_URL.replace(/(macros\/s\/.{6}).*(\/exec)/, '$1…$2') + ')');
