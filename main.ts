// The Comment Above the Code — make.fun entry (Node 22+, standard library only).
//
// The entry itself is a single line: the comment a developer left above
// fragile production code. This program's only job is to write that line
// to the output directory, where the gate reads it as /output/entry.txt.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  '// Wrong since 2019, and the entire business now depends on it being wrong in exactly this way. Fix it and you own the outage.';

if (LINE.length > 200 || LINE.includes('\n')) {
  throw new Error('entry must be a single line under 200 characters');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');

console.log(`entry.txt written (${LINE.length} characters)`);
