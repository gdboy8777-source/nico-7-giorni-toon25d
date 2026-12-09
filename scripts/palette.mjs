// Mean colour of stills, same crop as analyze-video.sh (removes 6.5 % letterbox bars). Needs ffmpeg on PATH or ffmpeg-static.
//   node scripts/palette.mjs out/stills/*.png
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
const ff = spawnSync('ffmpeg', ['-version']).status === 0 ? 'ffmpeg' : 'node_modules/ffmpeg-static/ffmpeg';
const hsv = ([r, g, b]) => {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  return {v: mx, s: mx === 0 ? 0 : (mx - mn) / mx};
};
for (const f of process.argv.slice(2)) {
  if (!fs.existsSync(f)) continue;
  const o = spawnSync(ff, ['-v', 'error', '-i', f, '-vf', 'crop=iw:ih*0.87:0:ih*0.065,scale=1:1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']).stdout;
  const c = [...o.slice(0, 3)], h = hsv(c);
  console.log(`${f}  rgb(${c.join(',')})  V ${h.v.toFixed(3)}  S ${h.s.toFixed(3)}`);
}
console.log('\nTarget (reference film mean): rgb(86,80,95)  V 0.38 (p10 .24 / p90 .53)  S 0.21 (p10 .10 / p90 .35)');
