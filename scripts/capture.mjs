// Render design.html to entry.png in a real Chromium, 1024x1024.
// Usage: node scripts/capture.mjs [design.html] [entry.png]
// Reads nothing from the network: the page is self-contained (inline CSS
// and inline SVG scenes), so the capture is deterministic.
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const designPath = resolve(process.argv[2] ?? 'design.html');
const outPath = resolve(process.argv[3] ?? 'entry.png');

const browser = await chromium.launch({
  executablePath: '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',
  args: ['--no-sandbox', '--force-device-scale-factor=1'],
});
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
  await page.setContent(readFileSync(designPath, 'utf8'), { waitUntil: 'load' });
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(() => {
    const el = document.querySelector('.page');
    return { scrollH: el.scrollHeight, clientH: el.clientHeight, scrollW: el.scrollWidth };
  });
  console.log('page box:', JSON.stringify(overflow));
  await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: 1024, height: 1024 } });
  console.log('wrote', outPath);
} finally {
  await browser.close();
}
