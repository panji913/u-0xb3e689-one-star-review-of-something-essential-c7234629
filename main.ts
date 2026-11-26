import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One-Star Review of Something Essential: a deadpan one-star review of sleep,
// the everyday essential that charges eight hours a night and never issues
// a receipt. The turn lands in the last sentence: the reviewer wakes up tired
// and the fault is somehow theirs.
// The line is fixed text: no input, no clock, no network, no random.
// The trailing newline is part of the file on purpose: the gate counts it,
// and the entry stays one line either way.
const LINE =
  "One star. Sleep takes eight hours every night and returns nothing I can show for it. I wake up tired and somehow that is my fault.";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), LINE + '\n', 'utf8');
