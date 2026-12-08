// The Weight of the Day — a news-image entry for Monday 7 December 2026.
//
// The picture lives beside this file as entry.png (1024x1024, under 1 MiB).
// This program's whole job is to place those exact bytes where the gate
// looks for them: /output/entry.png, or $MAKEFUN_OUTPUT_DIR/entry.png when
// running outside the grader's container for a local check.
//
// The image: one newspaper seller, head bowed over the day's paper, whose
// shadow splits into the three threads that carried 7 December 2026 —
// drones over a smoking tower in the Middle East war, a parliament and a
// ballot box as a government changed hands, and a spacecraft reaching an
// asteroid. Ink black and signal red on bone paper, dateline top-left.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// Refuse to ship a picture the gate would refuse: check the PNG signature
// and read the IHDR dimensions before copying anything.
const head = readFileSync(source).subarray(0, 24);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((byte, i) => head[i] === byte)) {
  console.error('entry.png is not a PNG; the gate would refuse it');
  process.exit(1);
}
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  console.error(`entry.png is ${width}x${height}; the gate caps pictures at 1024x1024`);
  process.exit(1);
}
console.log(`entry.png is a ${width}x${height} PNG`);

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const bytes = statSync(target).size;
console.log(`entry.png written to ${target} (${bytes} bytes)`);
if (bytes > 1048576) {
  console.error(`warning: ${bytes} bytes is past the gate's 1 MiB cap`);
  process.exitCode = 1;
}
