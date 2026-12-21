import fs from 'node:fs/promises';
import path from 'node:path';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const [, , pdfPathArg, startArg, endArg, outPathArg] = process.argv;

if (!pdfPathArg || !startArg || !endArg || !outPathArg) {
  console.error('Usage: node scripts/extract-pdf-pages.mjs <pdfPath> <startPdfPage> <endPdfPage> <outTxtPath>');
  process.exit(1);
}

const startPage = Number(startArg);
const endPage = Number(endArg);

if (!Number.isInteger(startPage) || !Number.isInteger(endPage) || startPage < 1 || endPage < startPage) {
  console.error('Invalid page range');
  process.exit(1);
}

const data = new Uint8Array(await fs.readFile(pdfPathArg));
const doc = await getDocument({ data, verbosity: 0 }).promise;
const totalPages = doc.numPages;

const lines = [
  `# Extracted PDF pages ${startPage}..${Math.min(endPage, totalPages)} of ${totalPages}`,
  `# Source: ${path.basename(pdfPathArg)}`,
  '',
];

for (let p = startPage; p <= Math.min(endPage, totalPages); p++) {
  const page = await doc.getPage(p);
  const content = await page.getTextContent();
  lines.push(`===== PDF PAGE ${p} =====`);

  // Group items roughly by line using Y coordinate
  const rows = [];
  for (const item of content.items) {
    if (!('str' in item)) continue;
    const str = item.str;
    if (!str.trim()) continue;
    const y = Math.round(item.transform[5] * 2) / 2;
    const x = item.transform[4];
    let row = rows.find((r) => Math.abs(r.y - y) <= 3);
    if (!row) {
      row = { y, items: [] };
      rows.push(row);
    }
    row.items.push({ x, str });
  }

  rows.sort((a, b) => b.y - a.y);
  for (const row of rows) {
    row.items.sort((a, b) => a.x - b.x);
    lines.push(row.items.map((i) => i.str).join(' '));
  }
  lines.push('');
}

await fs.mkdir(path.dirname(outPathArg), { recursive: true });
await fs.writeFile(outPathArg, lines.join('\n'), 'utf8');
console.log(`Extracted PDF pages ${startPage}-${Math.min(endPage, totalPages)} (total ${totalPages}) -> ${outPathArg}`);
