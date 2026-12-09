// transcript.tsv -> episodes/<name>.json  (a first-draft storyboard, one beat per narration phrase)
//   node scripts/storyboard-from-transcript.mjs analysis/transcript.tsv episodes/mine.json [--cast=curlKid,bunGirl,longGirl]
// Heuristics only: it gets TIMING right (the hard part, see docs/AUDIT_V3.md §2) and proposes env/framing/orb/tag from keywords.
// YOU then art-direct: fix cast, faces, inserts, stamps.  Run  node scripts/storyboard-lint.mjs episodes/mine.json  before rendering.
import fs from 'node:fs';
const [, , inp, outp = 'episodes/draft.json', ...rest] = process.argv;
if (!inp) { console.error('usage: storyboard-from-transcript.mjs transcript.tsv out.json [--cast=a,b,c]'); process.exit(1); }
const cast = ((rest.find((a) => a.startsWith('--cast=')) || '--cast=curlKid,bunGirl,longGirl').split('=')[1]).split(',');
const rows = fs.readFileSync(inp, 'utf8').split('\n').filter(Boolean).map((l) => { const [s, e, ...t] = l.split('\t'); return {s: +s, e: +e, t: t.join(' ').trim()}; });
// merge fragments shorter than 1.2 s into the previous phrase (reference p10 shot = 1.4 s)
const ph = [];
for (const r of rows) { const p = ph[ph.length - 1]; if (p && r.e - r.s < 1.2 && r.e - p.s < 4.5) { p.e = r.e; p.t += ' ' + r.t; } else ph.push({...r}); }
const ENV = [[/\b(bus|stop|window|ride)\b/i, 'bus'], [/\b(hallway|locker|corridor|bell)\b/i, 'hallway'], [/\b(stage|spotlight|showcase|auditorium|circle|song|applause)\b/i, 'stage']];
const NUM = {one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11};
const grid = ['close', 'ots', 'two']; // never the same framing twice in a row // close/ots/two dominate; wide & insert are punctuation
let wideAt = 0, insAt = 0;
const beats = ph.map((p, i) => {
  const env = (ENV.find(([re]) => re.test(p.t)) || [, 'cafeteria'])[1];
  let framing = grid[i % grid.length];
  if ((/\b(study|studies|scientist|psycholog|experiment|researchers?|notebook|column|table)\b/i.test(p.t) && p.s - insAt > 20) || p.s - insAt > 30) { framing = 'insert'; insAt = p.s; }
  else if (p.s - wideAt > 25 && /\b(room|cafeteria|hallway|school|everyone|every)\b/i.test(p.t)) { framing = 'wide'; wideAt = p.s; }
  else if (/\b(light|lights|timer|timers)\b/i.test(p.t) && /\b(every|each|all|hundred|\d{3})\b/i.test(p.t)) framing = 'orbs';
  const b = {start: +p.s.toFixed(2), end: +p.e.toFixed(2), text: p.t, env, framing, cast: [cast[0], cast[1 + (i % Math.max(1, cast.length - 1))] ?? cast[0]]};
  const m = p.t.match(/\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven) (second|seconds|minutes?)\b/i);
  if (m) b.orb = (NUM[m[1].toLowerCase()] ?? +m[1]) * (m[2].startsWith('minute') ? 60 : 1);
  if (/\b(study|studies|scientists|psychologists)\b/i.test(p.t)) b.tag = 'TODO citation, year';
  if (framing === 'insert') b.insert = {kind: 'notebook', lines: ['TODO — write the column the narration is reading']};
  return b;
});
for (let i = 1; i < beats.length; i++) beats[i].start = beats[i - 1].end; // contiguous
fs.mkdirSync('episodes', {recursive: true});
fs.writeFileSync(outp, JSON.stringify({title: 'draft', captions: false, beats}, null, 1));
console.log(`${beats.length} beats -> ${outp}  (median ${[...beats.map((b) => b.end - b.start)].sort((a, b) => a - b)[beats.length >> 1].toFixed(2)} s)`);
