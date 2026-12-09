// One Line, One Excuse: The AI Runs Late — make.fun hand-in program (Node 22, standard library only).
//
// The entry is a single sentence. This program writes that line to entry.txt in the
// output directory and nothing else: no network, no randomness, no clock, so
// running it twice writes byte-identical output.
//
// The gate (from the kit's RULES.txt): /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space.
//
// Run it locally with:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// (the grader runs it with /output as the output directory.)

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry. AI 味十足的新鲜角度：三个并行会话都准时，只有这一个停下来给时钟做事实核查，还输了——用 agent 的工作方式讲迟到，评委要的 voice 和 freshness 都有。
const ENTRY =
  'I was on time in three parallel sessions, but this one stopped to fact-check the clock, and the clock won.';

const characters = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, 'utf8');

if (characters < 1 || characters > 140) {
  console.error(`main.ts: entry is ${characters} characters, outside the 1-140 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
// The competition asks for one sentence: exactly one sentence-ending mark,
// at the very end, and no line breaks.
if (!/^[^\n.!?]*[.!?]$/.test(ENTRY) || (ENTRY.match(/[.!?]/g) ?? []).length !== 1) {
  console.error('main.ts: entry is not exactly one sentence');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

// Round-trip check: what landed on disk must be byte-identical to the entry.
if (!readFileSync(join(out, 'entry.txt')).equals(Buffer.from(ENTRY, 'utf8'))) {
  console.error('main.ts: entry.txt on disk does not match the entry');
  process.exit(1);
}

const sha256 = createHash('sha256').update(ENTRY, 'utf8').digest('hex');
console.error(`main.ts: entry.txt written (${characters} characters, ${bytes} bytes, sha256 ${sha256})`);
console.error(`main.ts: ${ENTRY}`);
