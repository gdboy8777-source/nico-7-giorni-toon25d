// Usage: node scripts/stills.mjs 175 400 ... [--scale=0.5] [--comp=Showcase]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const args = process.argv.slice(2);
const frames = args.filter((a) => /^\d+$/.test(a)).map(Number);
const scale = Number((args.find((a) => a.startsWith('--scale=')) || '--scale=0.5').split('=')[1]);
const comp = (args.find((a) => a.startsWith('--comp=')) || '--comp=Showcase').split('=')[1];
const out = path.resolve('out/stills');
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: comp, chromiumOptions: {gl: 'swangle'}});
for (const frame of frames) {
  await renderStill({composition, serveUrl, frame, scale, output: path.join(out, `f${String(frame).padStart(4, '0')}.png`), chromiumOptions: {gl: 'swangle'}});
  console.log('rendered', frame);
}
