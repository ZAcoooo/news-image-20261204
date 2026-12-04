import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const artwork = readFileSync(new URL('entry.png', import.meta.url));

mkdirSync(destination, { recursive: true });
writeFileSync(resolve(destination, 'entry.png'), artwork);
