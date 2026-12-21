import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const SIZES = [16, 24, 32, 48, 64, 128, 256];

function buildIcoFromPngs(entries) {
  const count = entries.length;
  const headerSize = 6 + count * 16;
  let offset = headerSize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = ICO
  header.writeUInt16LE(count, 4);

  entries.forEach((entry, idx) => {
    const pos = 6 + idx * 16;
    header.writeUInt8(entry.size === 256 ? 0 : entry.size, pos);
    header.writeUInt8(entry.size === 256 ? 0 : entry.size, pos + 1);
    header.writeUInt8(0, pos + 2); // palette
    header.writeUInt8(0, pos + 3); // reserved
    header.writeUInt16LE(1, pos + 4); // planes
    header.writeUInt16LE(32, pos + 6); // bpp
    header.writeUInt32LE(entry.png.length, pos + 8);
    header.writeUInt32LE(offset, pos + 12);
    offset += entry.png.length;
  });

  return Buffer.concat([header, ...entries.map((e) => e.png)]);
}

const svgPath = path.resolve('public/emblem.svg');
const svg = await fs.readFile(svgPath, 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage();

const pngEntries = [];
for (const size of SIZES) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`
    <!doctype html>
    <html>
      <body style="margin:0;padding:0;background:transparent;overflow:hidden;">
        <div style="width:${size}px;height:${size}px;">${svg.replace('viewBox="0 0 64 64"', `width="${size}" height="${size}" viewBox="0 0 64 64"`)}</div>
      </body>
    </html>
  `);
  const png = await page.screenshot({ omitBackground: true });
  pngEntries.push({ size, png });
}

await browser.close();

await fs.mkdir('build', { recursive: true });
await fs.writeFile('build/icon.png', pngEntries[pngEntries.length - 1].png);
await fs.writeFile('build/icon.ico', buildIcoFromPngs(pngEntries));
console.log('Generated build/icon.png and multi-resolution build/icon.ico');
