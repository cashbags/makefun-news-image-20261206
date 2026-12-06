// news-image-20261206 entry (Node 22, standard library only).
// The entry is a shipped picture: this program copies entry.png, the
// front page rendered for Sunday 6 December 2026, to /output/entry.png.
// It reads nothing else, touches no network, keeps no clock and no
// randomness, so two runs write the same bytes.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
copyFileSync(src, join(outDir, 'entry.png'));

// A small local sanity check: warn on stderr when the picture is past
// the gate's limits (over 1 MiB, or over 1024x1024). The gate itself
// decides; this only surfaces a bad picture before submission.
import { openSync, fstatSync, readSync, closeSync } from 'node:fs';
const fd = openSync(src, 'r');
try {
  const bytes = fstatSync(fd).size;
  const head = Buffer.alloc(Math.min(bytes, 24));
  readSync(fd, head, 0, head.length, 0);
  const isPng = head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const width = isPng ? head.readUInt32BE(16) : 0;
  const height = isPng ? head.readUInt32BE(20) : 0;
  if (!isPng) console.error('main.ts: entry.png is not a PNG');
  if (bytes > 1048576) console.error(`main.ts: entry.png is ${bytes} bytes (max 1048576)`);
  if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} (max 1024x1024)`);
} finally {
  closeSync(fd);
}
