// Erzeugt src/icons/icon-192.png und icon-512.png aus der Spielgrafik (einmalig ausführen, braucht Playwright)
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const b = await chromium.launch(); const p = await b.newPage();
await p.goto('file://' + path.resolve('dist/artifact/index.html'));
await p.waitForFunction(() => typeof charFrame === 'function');
for (const size of [192, 512]) {
  const url = await p.evaluate(size => {
    const N = 32, { c, g } = mkCanvas(N, N);
    g.fillStyle = '#1f5fa8'; g.fillRect(0, 0, N, N);
    g.fillStyle = '#fbf3e2';
    for (let i = 0; i < N; i += 4) { g.fillRect(i + 1, 1, 2, 1); g.fillRect(i + 1, N - 2, 2, 1); g.fillRect(1, i + 1, 1, 2); g.fillRect(N - 2, i + 1, 1, 2); }
    disc(g, 16, 16, 11, '#f2c23c'); disc(g, 16, 16, 10, '#f6d264');
    const sp = PLAYER_LOOKS[3] || PLAYER_LOOKS[0];
    g.drawImage(charFrame(sp, 0, 0), 0, 0, 16, 18, 8, 7, 16, 18);
    const o = document.createElement('canvas'); o.width = o.height = size;
    const og = o.getContext('2d'); og.imageSmoothingEnabled = false; og.drawImage(c, 0, 0, size, size);
    return o.toDataURL('image/png');
  }, size);
  fs.writeFileSync(`src/icons/icon-${size}.png`, Buffer.from(url.split(',')[1], 'base64'));
  console.log('icon', size);
}
await b.close();
