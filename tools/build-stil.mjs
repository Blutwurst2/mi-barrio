// Baut die Stilprobe: dist/stilprobe/index.html (eine Datei)
import fs from 'fs';
const parts = ['src/js/core.js', 'src/js/font.js', 'proto/stil-base.js', 'proto/stil-ground.js', 'proto/stil-objects.js', 'proto/stil-props.js', 'proto/stil-people1.js', 'proto/stil-people2.js', 'proto/stil-main.js'];
const js = parts.filter(f => fs.existsSync(f)).map(f => `// ---- ${f} ----\n` + fs.readFileSync(f, 'utf8').replace(/^'use strict';\n/, '')).join('\n');
const tpl = fs.readFileSync('proto/stilprobe.html', 'utf8');
const font = w => fs.readFileSync(`src/fonts/pixelify-sans-latin-${w}-normal.woff2`).toString('base64');
const fonts = [400, 700].map(w => `@font-face{font-family:'Pixelify Sans';src:url(data:font/woff2;base64,${font(w)}) format('woff2');font-weight:${w};font-display:block}`).join('\n');
const out = tpl.replace('/*FONTS*/', fonts).replace('<!--SCRIPTS-->', `<script>\n'use strict';\n${js.replace(/<\/script/gi, '<\\/script')}\n</script>`);
fs.mkdirSync('dist/stilprobe', { recursive: true });
fs.writeFileSync('dist/stilprobe/index.html', out);
console.log('dist/stilprobe/index.html', (out.length / 1024).toFixed(1) + ' KB');
