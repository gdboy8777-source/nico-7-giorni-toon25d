// Mean colour of stills, same crop as analyze-video.sh (removes the 6.3 % letterbox bars) + PASS/FAIL against the reference band.
//   node scripts/palette.mjs out/stills/*.png          (needs ffmpeg on PATH, or `npm i -D ffmpeg-static`)
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
const has = (c) => spawnSync(c, ['-version']).status === 0;
const ff = has('ffmpeg') ? 'ffmpeg' : fs.existsSync('node_modules/ffmpeg-static/ffmpeg') ? 'node_modules/ffmpeg-static/ffmpeg' : null;
if (!ff) { console.error('ffmpeg not found: install it or `npm i -D ffmpeg-static` (python: pip install imageio-ffmpeg, then symlink its binary as "ffmpeg" on PATH)'); process.exit(2); }
const hsv = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return {v: mx, s: mx === 0 ? 0 : (mx - mn) / mx}; };
// reference per-shot band (p10..p90 over the whole film): V .24-.53, S .10-.35 ; film mean V .38 S .21
const BAND = {v: [0.24, 0.53], s: [0.1, 0.35]};
let n = 0, sv = 0, ss = 0, bad = 0;
for (const f of process.argv.slice(2)) {
  if (!fs.existsSync(f)) continue;
  const r = spawnSync(ff, ['-v', 'error', '-i', f, '-vf', 'crop=iw:ih*0.874:0:ih*0.063,scale=1:1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);
  if (!r.stdout || r.stdout.length < 3) { console.error(`cannot decode ${f}: ${r.stderr}`); bad++; continue; }
  const c = [...r.stdout.slice(0, 3)], h = hsv(c);
  const ok = h.v >= BAND.v[0] && h.v <= BAND.v[1] && h.s >= BAND.s[0] && h.s <= BAND.s[1];
  if (!ok) bad++;
  n++; sv += h.v; ss += h.s;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${f}  rgb(${c.join(',')})  V ${h.v.toFixed(3)}  S ${h.s.toFixed(3)}`);
}
if (n) console.log(`\nmean V ${(sv / n).toFixed(3)}  S ${(ss / n).toFixed(3)}   target: film mean V 0.38 / S 0.21  (rgb 86,80,95)   band per shot V .24-.53, S .10-.35`);
process.exit(bad ? 1 : 0);
