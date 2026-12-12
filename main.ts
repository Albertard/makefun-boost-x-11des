// Boost X Daily 20261211-2000 — the small program behind the entry.
//
// The entry itself lives on X: four quote posts from @ALCrypto22, each
// answering a different @makefunai post from this bounty's pool, each
// carrying make.fun, the @makefunai tag, and one distinct play code, with
// a like on every quoted post. This file only hands the addresses over.
//
// What it does, in order:
//   1. reads POSTS.json from the repository root (MAKEFUN_BOT_DIR),
//   2. checks it is an object whose "posts" list holds 1..4 strings,
//   3. writes a byte-for-byte copy of POSTS.json into the output
//      directory (MAKEFUN_OUTPUT_DIR), and
//   4. writes summary.txt next to it: a fixed header, the post count,
//      and the addresses in list order, one per line.
//
// Determinism is the point: standard library only, no network, no clock,
// no randomness, no locale-sensitive formatting. Run it twice and both
// output files come out identical, byte for byte. Anything malformed
// exits 1 with a plain message on stderr instead of writing half an
// output.
//
// Local run, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(botDir, 'POSTS.json');
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`cannot read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('POSTS.json "posts" must be a list of 1 to 4 addresses');
}
for (const post of posts) {
  if (typeof post !== 'string' || post.length === 0) {
    fail('every entry in "posts" must be a non-empty string');
  }
}

const lines = [
  'Boost X Daily 20261211-2000',
  `posts: ${posts.length}`,
  ...(posts as string[]).map((post, index) => `${index + 1}. ${post}`),
];
const summary = `${lines.join('\n')}\n`;

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'POSTS.json'), raw);
  writeFileSync(join(outputDir, 'summary.txt'), summary);
} catch (err) {
  fail(`cannot write into ${outputDir}: ${(err as Error).message}`);
}
