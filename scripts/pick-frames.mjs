// node scripts/pick-frames.mjs episodes/it-nico7.json <every> [fps]  -> space-separated frame numbers (middle of every Nth beat, 0-based)
import fs from 'node:fs';
const sb = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const every = +(process.argv[3] || 4), fps = +(process.argv[4] || 30);
const out = []; sb.beats.forEach((b, i) => { if (i % every === 0 || b.videoFrame || b.framing === 'insert' && i % 2 === 0) out.push(Math.round(((b.start + b.end) / 2 - sb.beats[0].start) * fps)); });
console.log([...new Set(out)].sort((a, b) => a - b).join(' '));
