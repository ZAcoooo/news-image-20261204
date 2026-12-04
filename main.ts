import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const pngSignature = Buffer.from('89504e470d0a1a0a', 'hex');
const minimumHeaderBytes = 33; // PNG signature and complete IHDR chunk, including its CRC.
const maxImageBytes = 1024 * 1024;
const artwork = readFileSync(new URL('entry.png', import.meta.url));

if (artwork.length > maxImageBytes) {
    throw new Error(`entry.png exceeds the 1 MiB limit (${artwork.length} bytes)`);
}
if (artwork.length < minimumHeaderBytes) {
    throw new Error('entry.png is too short for a complete PNG header');
}
if (!artwork.subarray(0, pngSignature.length).equals(pngSignature)) {
    throw new Error('entry.png has an invalid PNG signature');
}
if (artwork.readUInt32BE(8) !== 13 || artwork.toString('latin1', 12, 16) !== 'IHDR') {
    throw new Error('entry.png must begin with a 13-byte IHDR chunk');
}

const width = artwork.readUInt32BE(16);
const height = artwork.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
    throw new Error(`entry.png must be 1024 × 1024 pixels (found ${width} × ${height})`);
}

const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(destination, { recursive: true });
writeFileSync(resolve(destination, 'entry.png'), artwork);
