// Rule check for a storyboard (the numbers come from the reference film; see SKILL.md §5).  Exit 1 on failure.
//   node scripts/storyboard-lint.mjs episodes/demo.json
import fs from 'node:fs';
const sb = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const b = sb.beats, d = b.map((x) => x.end - x.start), med = [...d].sort((x, y) => x - y)[d.length >> 1];
const total = b[b.length - 1].end - b[0].start, errs = [], warn = [];
const cnt = (k) => b.filter((x) => x.framing === k).length / b.length;
if (med < 1.6 || med > 3.4) errs.push(`median shot ${med.toFixed(2)} s — reference 2.3-2.8 s (wanted 1.6-3.4)`);
if (d.filter((x) => x < 0.9).length / d.length > 0.1) warn.push('more than 10 % of shots shorter than 0.9 s');
if (Math.max(...d) > 9) errs.push(`a shot lasts ${Math.max(...d).toFixed(1)} s — the reference p90 is 4-8 s; split it`);
for (let i = 1; i < b.length; i++) if (Math.abs(b[i].start - b[i - 1].end) > 0.02) errs.push(`beat ${i} not contiguous with beat ${i - 1}`);
if (cnt('wide') > 0.2) errs.push(`wide shots ${(cnt('wide') * 100) | 0} % — in the reference wides are punctuation (<20 %)`);
if (cnt('close') + cnt('ots') + cnt('two') < 0.55) errs.push('close + over-the-shoulder + two-shots must be ≥ 55 % of shots');
let last = b[0].start, maxGap = 0; for (const x of b) if (x.framing === 'insert') { maxGap = Math.max(maxGap, x.start - last); last = x.start; }
maxGap = Math.max(maxGap, b[b.length - 1].end - last); if (total > 60 && maxGap > 45) warn.push(`no insert (notebook/phone/table) for ${maxGap.toFixed(0)} s — reference has one every 20-30 s`);
for (let i = 1; i < b.length; i++) if (b[i].framing === b[i - 1].framing && b[i].env === b[i - 1].env && b[i].cast[0] === b[i - 1].cast[0] && b[i].framing !== 'insert') warn.push(`beats ${i - 1}/${i}: identical framing+env+subject (jump cut)`);
const words = b.reduce((n, x) => n + (x.text || '').split(/\s+/).filter(Boolean).length, 0);
if (words && words / total * 60 > 215) warn.push(`${(words / total * 60) | 0} wpm — reference narration is 189 wpm`);
console.log(`${b.length} beats, ${total.toFixed(1)} s, median ${med.toFixed(2)} s, close/ots/two ${((cnt('close') + cnt('ots') + cnt('two')) * 100) | 0} %, wide ${(cnt('wide') * 100) | 0} %, insert ${(cnt('insert') * 100) | 0} %`);
warn.forEach((w) => console.log('WARN ', w)); errs.forEach((e) => console.log('FAIL ', e));
process.exit(errs.length ? 1 : 0);
