#!/usr/bin/env node
// Builds episodes/it-nico7.json from (a) the narration script lines and (b) the faster-whisper word timestamps of the REAL Italian narration.
//   node scripts/build-nico-storyboard.mjs analysis/words.tsv scripts/nico-script.txt episodes/it-nico7.json [audioDurationSec]
// 1. every script line is aligned (Needleman-Wunsch on normalised tokens) to the STT words => real start/end seconds per line (no invented timecodes)
// 2. the SHOT PLAN below (67 storyboard shots, each = a contiguous range of script lines) is compiled to beats; beats are contiguous and cut in the
//    silence between phrases. Long beats are further split into several angles by src/episode/split.ts (channel maxShot = 5 s).
import fs from 'node:fs';

const [wordsF, scriptF, outF, durArg] = process.argv.slice(2);
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const toks = (s) => norm(s).split(' ').filter(Boolean);
const lines = fs.readFileSync(scriptF, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);
const words = fs.readFileSync(wordsF, 'utf8').split('\n').filter(Boolean).map((l) => { const [s, e, ...w] = l.split('\t'); return {s: +s, e: +e, t: norm(w.join(' ')).replace(/ /g, '')}; }).filter((w) => w.t);
const dur = +(durArg || words[words.length - 1].e + 0.6);

// ---- script tokens
const st = []; lines.forEach((l, li) => toks(l).forEach((t) => st.push({t, li})));
const lev = (a, b) => { const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n); const d = Array.from({length: m + 1}, (_, i) => [i, ...Array(n).fill(0)]); for (let j = 0; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; };
const NUM = {sette: '7', undici: '11', cinquantatre: '53', diciassette: '17', tre: '3', due: '2', uno: '1', dieci: '10', trenta: '30', centomila: '100000', ventitre: '23', dodici: '12', sei: '6', un: '1'}; // STT writes numerals, the script spells them
const sc = (a, b) => (a === b || NUM[a] === b ? 3 : 3 * Math.max(-1, 1 - (2 * lev(a, b)) / Math.max(a.length, b.length)) - 0.2);
const M = st.length, N = words.length, GAP = -1.2;
const H = new Float32Array((M + 1) * (N + 1)), P = new Uint8Array((M + 1) * (N + 1));
const ix = (i, j) => i * (N + 1) + j;
for (let i = 1; i <= M; i++) { H[ix(i, 0)] = i * GAP; P[ix(i, 0)] = 1; }
for (let j = 1; j <= N; j++) { H[ix(0, j)] = j * GAP * 0.5; P[ix(0, j)] = 2; }
for (let i = 1; i <= M; i++) for (let j = 1; j <= N; j++) {
  const d = H[ix(i - 1, j - 1)] + sc(st[i - 1].t, words[j - 1].t), u = H[ix(i - 1, j)] + GAP, l = H[ix(i, j - 1)] + GAP * 0.5;
  if (d >= u && d >= l) { H[ix(i, j)] = d; P[ix(i, j)] = 0; } else if (u >= l) { H[ix(i, j)] = u; P[ix(i, j)] = 1; } else { H[ix(i, j)] = l; P[ix(i, j)] = 2; }
}
const map = Array(M).fill(-1);
for (let i = M, j = N; i > 0 || j > 0;) { const p = P[ix(i, j)]; if (i > 0 && j > 0 && p === 0) { map[i - 1] = j - 1; i--; j--; } else if (i > 0 && (p === 1 || j === 0)) i--; else j--; }
const matched = map.filter((x) => x >= 0).length;
console.log(`aligned ${matched}/${M} script tokens (${((100 * matched) / M).toFixed(1)} %) to ${N} STT words`);
const T = lines.map(() => ({s: Infinity, e: -Infinity}));
st.forEach((x, i) => { if (map[i] >= 0) { T[x.li].s = Math.min(T[x.li].s, words[map[i]].s); T[x.li].e = Math.max(T[x.li].e, words[map[i]].e); } });
// lines with no matched token: interpolate between neighbours
for (let i = 0; i < T.length; i++) if (!isFinite(T[i].s)) {
  let a = i - 1; while (a >= 0 && !isFinite(T[a].e)) a--; let b = i + 1; while (b < T.length && !isFinite(T[b].s)) b++;
  const t0 = a >= 0 ? T[a].e : 0, t1 = b < T.length ? T[b].s : dur, n = b - a - 1, k = i - a - 1; T[i] = {s: t0 + ((t1 - t0) * k) / n, e: t0 + ((t1 - t0) * (k + 1)) / n};
}
const unmatchedLines = lines.map((l, i) => i).filter((i) => !st.some((x, k) => x.li === i && map[k] >= 0));

// ---- shot plan
const NB = 'nicoBefore', NBP = 'nicoBeforePhone', NA = 'nicoAfter', NAP = 'nicoAfterPhone', SO = 'sofia', SOP = 'sofiaPhone', LE = 'leo', LO = 'lorenzo', LOP = 'lorenzoPhone', PA = 'primoAnno', PAP = 'primoAnnoPhone';
const AG = 'amicaGiada', AM = 'amicaMia', MA = 'matteo', RA = 'ragazzaA', RB = 'ragazzaB', RAP = 'ragazzaAPhone';
const plan = [];
// s(a, b, env, framing, cast, opts)  -- lines a..b inclusive.  opts.sp = speaker index (dialogue ONLY: the quoted line), the rest is narration => nobody lip-syncs.
const s = (a, b, env, framing, cast, o = {}) => plan.push({a, b, env, framing, cast, ...o});
const ph = (a, b, spec, o = {}) => plan.push({a, b, env: 'camera_nico', framing: 'insert', cast: [NB], insert: {kind: 'phone', ...spec}, ...o});
const P1 = 'casa_party', AU = 'liceo_aula', CO = 'liceo_corridor', CN = 'camera_nico', BN = 'bagno_nico', PZ = 'piazza';

/* SEQ 01 — cold open (final Friday, 23:53) */
s(0, 0, P1, 'wide', [NAP, MA], {emo: 'nervous', emo2: 'laugh', gaze: 'away', gesture: 'propUp', tag: '23:53'});                       // 001
ph(1, 2, {ui: 'card', big: '07:00', lines: ['Trasformazione in scadenza', 'Tempo rimanente'], glow: 'alert'});                       // 005 (placed where the narration says it)
ph(3, 3, {ui: 'chat', lines: ['#Marco', 'Guarda questo.', '▶ festa_di_matteo.mp4'], glow: 'cool'});                                       // 002
s(4, 6, P1, 'close', [SO, AG], {emo: 'laugh', emo2: 'happy', videoFrame: true, gaze: 'partner'});                                        // 003a
s(7, 7, P1, 'close', [SO, AM], {emo: 'smug', emo2: 'laugh', sp: 0, videoFrame: true});                                                    // 003b (Sofia lip-syncs inside the phone video)
s(8, 9, P1, 'close', [NAP], {emo: 'gloom', gaze: 'down', gesture: 'propUp'});                                                            // 004
s(10, 10, P1, 'close', [NAP], {emo: 'embarrassed', gaze: 'down'});
/* SEQ 02 — the invisible boy */
s(11, 12, AU, 'wide', [NB, LE], {emo: 'wistful', emo2: 'happy', sit: [0, 1], gaze: 'away', transition: 'whip', tod: 'day'});               // 006
s(13, 14, AU, 'close', [NB, LE], {emo: 'pensive', emo2: 'happy', sit: [0, 1], gaze: 'away', tod: 'day'});
s(15, 16, AU, 'ots', [NB, AM], {emo: 'shy', emo2: 'happy', sit: [0], gaze: 'away', tod: 'day'});                                          // 007
s(17, 19, AU, 'two', [NB, LE], {emo: 'sad', emo2: 'happy', sit: [0, 1], tod: 'day'});
s(20, 22, CO, 'two', [SOP, AG], {emo: 'smug', emo2: 'happy', gesture: 'propUp', tod: 'day'});                                             // 008
s(23, 23, CN, 'insert', [NB], {insert: {kind: 'phone', ui: 'chat', lines: ['#Sofia', '>Ciao! Ti va di studiare insieme?', 'Visualizzato'], glow: 'cool'}});
s(24, 25, CO, 'two', [NB, SO], {emo: 'sad', emo2: 'bored', gaze: 'away', tod: 'day'});                                                    // 009
s(26, 27, CN, 'close', [NBP], {emo: 'tired', sit: [0], gesture: 'propUp', gaze: 'down', tod: 'night'});                                   // 010
ph(28, 30, {ui: 'ad', lines: ['Vuoi diventare la persona più attraente della tua scuola?', 'Prova gratuita · 7 giorni'], cta: 'Prova gratuita · 7 giorni', glow: 'cool'}); // 011
s(31, 32, CN, 'close', [NBP], {emo: 'laugh', sit: [0], gesture: 'propUp', tod: 'night'});                                                 // 012
ph(33, 34, {ui: 'ad', lines: ['Scopri cosa succede quando nessuno riesce più a ignorarti.'], cta: '', glow: 'warm'});
/* SEQ 03 — activation */
ph(35, 36, {ui: 'card', scan: true, lines: ['Analisi del viso in corso…'], glow: 'cool'});                                                // 013
ph(37, 38, {ui: 'card', lines: ['Vuoi attivare la trasformazione?'], cta: 'SÌ', glow: 'cool'});
s(39, 39, CN, 'close', [NBP], {emo: 'determined', sit: [0], gesture: 'propUp', react: 'nod', tod: 'night'});                              // 014
ph(40, 42, {ui: 'card', big: '00:00', lines: ['Trasformazione programmata', 'Attivazione a mezzanotte'], glow: 'cool'});                  // 015
/* SEQ 04 — the new Nico (bathroom mirror = camera is the mirror) */
s(43, 45, BN, 'close', [NB], {emo: 'tired', gaze: 'camera', gesture: 'rest'});                                                           // 016
s(46, 47, BN, 'close', [NA], {emo: 'freezing', gaze: 'camera', react: 'tilt'});                                                           // 017
s(48, 50, BN, 'close', [NA], {emo: 'awe', gaze: 'camera', gesture: 'think'});
ph(51, 53, {ui: 'card', big: '6g 23h', lines: ['La tua trasformazione è attiva', 'Tempo rimanente'], glow: 'cool'});                      // 018
s(54, 55, BN, 'close', [NA], {emo: 'worried', gaze: 'camera'});
s(56, 57, CO, 'wide', [NA, RA], {emo: 'shy', emo2: 'suspicious', tod: 'day', transition: 'whip'});                                          // 019
s(58, 58, CO, 'two', [RA, RB], {emo: 'pensive', emo2: 'suspicious', tod: 'day'});                                                         // 020
s(59, 59, CO, 'close', [RA, RB], {emo: 'pensive', emo2: 'suspicious', sp: 0, tod: 'day'});
s(60, 60, CO, 'ots', [RB, NA], {emo: 'suspicious', emo2: 'shy', react: 'tilt', tod: 'day'});
s(61, 61, CO, 'close', [RB, RA], {emo: 'suspicious', emo2: 'pensive', sp: 0, tod: 'day'});
s(62, 63, AU, 'two', [LE, NA], {emo: 'awe', emo2: 'shy', sit: [0, 1], tod: 'day'});                                                      // 021
s(64, 64, AU, 'close', [LE, NA], {emo: 'happy', emo2: 'shy', sp: 0, sit: [0, 1], tod: 'day'});
s(65, 65, AU, 'close', [NA, LE], {emo: 'shy', emo2: 'happy', sp: 0, sit: [0, 1], tod: 'day'});
s(66, 66, AU, 'close', [LE, NA], {emo: 'happy', emo2: 'shy', sp: 0, sit: [0, 1], gesture: 'shrug', tod: 'day'});
s(67, 67, AU, 'two', [SOP, NA], {emo: 'neutral', emo2: 'freezing', sit: [1], gesture: 'propUp', tod: 'day'});                              // 022
s(68, 68, AU, 'close', [SOP, NA], {emo: 'happy', emo2: 'shy', sp: 0, sit: [1], tod: 'day'});
s(69, 69, AU, 'ots', [NA, SO], {emo: 'shy', emo2: 'happy', gaze: 'partner', sit: [0], tod: 'day'});
s(70, 70, AU, 'close', [NA, SO], {emo: 'shy', emo2: 'happy', sp: 0, sit: [0], tod: 'day'});
s(71, 71, AU, 'close', [SO, NA], {emo: 'happy', emo2: 'shy', tod: 'day'});
s(72, 72, AU, 'close', [SO, NA], {emo: 'happy', emo2: 'shy', sp: 0, tod: 'day'});
s(73, 74, AU, 'close', [NA, LE], {emo: 'shy', emo2: 'suspicious', gaze: 'away', sit: [0, 1], tod: 'day'});                                 // 023
/* SEQ 05 — sudden popularity */
ph(75, 77, {ui: 'comments', lines: ['Giorgia vuole seguirti', 'Beatrice vuole seguirti', 'Chiara vuole seguirti', 'Elisa vuole seguirti'], glow: 'cool'}); // 024
ph(78, 78, {ui: 'chat', lines: ['#Giorgia', 'Ma sei single?'], glow: 'cool'});
s(79, 79, CO, 'close', [NAP], {emo: 'shy', gesture: 'propUp', gaze: 'down', tod: 'day'});
s(80, 80, CO, 'two', [RA, NA], {emo: 'happy', emo2: 'shy', tod: 'day'});                                                                 // 025
s(81, 81, CO, 'close', [RA, NA], {emo: 'happy', emo2: 'shy', sp: 0, tod: 'day'});
s(82, 83, CO, 'ots', [NA, RA], {emo: 'awkward', emo2: 'happy', gaze: 'partner', tod: 'day'});
ph(84, 85, {ui: 'followers', from: 312, to: 4820, lines: ['Sofia ha messo mi piace alla tua storia', 'Beatrice ha iniziato a seguirti', 'Giorgia ha iniziato a seguirti'], glow: 'cool'}); // 026
ph(86, 87, {ui: 'chat', lines: ['#Sofia', 'Che fai sabato sera?'], glow: 'cool'});                                                          // 027
ph(88, 88, {ui: 'chat', lines: ['#Sofia', 'Che fai sabato sera?', '>Non lo so ancora. Perché?'], glow: 'cool'});
ph(89, 89, {ui: 'chat', lines: ['#Sofia', '>Non lo so ancora. Perché?', 'Vieni alla festa di Matteo. Ci sarò anch\'io.'], glow: 'warm'});
s(90, 92, AU, 'close', [NAP], {emo: 'happy', gesture: 'propUp', gaze: 'down', sit: [0], tod: 'day'});
s(93, 93, AU, 'two', [LE, NAP], {emo: 'suspicious', emo2: 'happy', sit: [0, 1], tod: 'day'});                                             // 028
s(94, 94, AU, 'close', [LE, NAP], {emo: 'happy', emo2: 'shy', sp: 0, sit: [0, 1], tod: 'day'});
s(95, 95, AU, 'close', [NAP, LE], {emo: 'shy', emo2: 'suspicious', sp: 0, sit: [0, 1], tod: 'day'});
s(96, 96, AU, 'close', [LE, NAP], {emo: 'skeptical', emo2: 'shy', sp: 0, sit: [0, 1], tod: 'day'});
s(97, 97, AU, 'close', [NAP, LE], {emo: 'deadpan', emo2: 'skeptical', sp: 0, sit: [0, 1], tod: 'day'});
s(98, 98, AU, 'close', [LE, NAP], {emo: 'skeptical', emo2: 'deadpan', sp: 0, sit: [0, 1], gesture: 'shrug', tod: 'day'});
s(99, 101, AU, 'close', [NA, LE], {emo: 'smug', emo2: 'sad', gaze: 'away', sit: [0, 1], tod: 'day'});
/* SEQ 06 — first party (Saturday) */
s(102, 103, P1, 'wide', [NA, MA], {emo: 'nervous', emo2: 'laugh', transition: 'whip', tag: 'Sabato · 22:40'});                              // 029-030
s(104, 104, P1, 'two', [SO, NA], {emo: 'happy', emo2: 'shy'});                                                                            // 031
s(105, 105, P1, 'close', [SO, NA], {emo: 'happy', emo2: 'shy', sp: 0});
s(106, 106, P1, 'close', [NA, SO], {emo: 'happy', emo2: 'happy', sp: 0});
s(107, 108, P1, 'two', [NA, SO], {emo: 'laugh', emo2: 'happy'});
s(109, 109, P1, 'ots', [SO, NA], {emo: 'happy', emo2: 'shy', sp: 0, gaze: 'partner'});
s(110, 110, P1, 'close', [NA, SO], {emo: 'shy', emo2: 'happy', sp: 0});
s(111, 111, P1, 'close', [SO, NA], {emo: 'neutral', emo2: 'suspicious', sp: 0});
s(112, 114, P1, 'close', [LOP, MA], {emo: 'smug', emo2: 'laugh', gaze: 'away', gesture: 'propUp'});                                         // 032
s(115, 115, P1, 'two', [SO, NA], {emo: 'neutral', emo2: 'awkward'});                                                                      // 033
s(116, 116, P1, 'close', [SO, NA], {emo: 'pout', emo2: 'awkward', sp: 0});
s(117, 117, P1, 'close', [NA, SO], {emo: 'worried', emo2: 'pout', sp: 0});
s(118, 118, P1, 'close', [SO, NA], {emo: 'happy', emo2: 'worried'});                                                                      // 034
s(119, 119, P1, 'close', [SO, NA], {emo: 'happy', emo2: 'worried', sp: 0, gesture: 'purse'});
s(120, 120, P1, 'close', [NA, SO], {emo: 'worried', emo2: 'happy', gaze: 'away'});
s(121, 121, P1, 'close', [NA, SO], {emo: 'awkward', emo2: 'happy', sp: 0, gesture: 'shrug'});
s(122, 122, P1, 'close', [SO, NA], {emo: 'happy', emo2: 'awkward', sp: 0, gesture: 'shrug'});
s(123, 125, P1, 'ots', [NA, SO], {emo: 'worried', emo2: 'happy', gaze: 'away'});                                                         // 035
s(126, 127, P1, 'close', [LO, MA], {emo: 'jealous', emo2: 'laugh', gaze: 'away'});
s(128, 128, P1, 'close', [NA, SO], {emo: 'determined', emo2: 'happy', react: 'nod'});
s(129, 130, P1, 'two', [SOP, NA], {emo: 'happy', emo2: 'happy', gesture: 'propUp'});                                                      // 036
ph(131, 132, {ui: 'ad', handle: 'sofia.rossi', sub: 'Storia', lines: ['Finalmente qualcuno che mi capisce.'], cta: '', glow: 'warm'});
ph(133, 133, {ui: 'followers', from: 12, to: 438, label: 'REAZIONI', lines: ['Giada ha reagito alla tua storia', 'Mia ha reagito alla tua storia'], glow: 'warm'});
s(134, 134, P1, 'close', [LOP, MA], {emo: 'jealous', emo2: 'neutral', gaze: 'away', react: 'shake', gesture: 'propUp'});                  // 037
s(135, 137, P1, 'two', [SOP, NA], {emo: 'smug', emo2: 'shy', gaze: 'down', gesture: 'propUp'});                                           // 038
/* SEQ 07 — Monday: the overheard confession */
s(138, 141, CO, 'wide', [NA, SOP], {emo: 'happy', emo2: 'smug', transition: 'whip', tod: 'day'});                                          // 039-040
s(142, 142, CO, 'close', [AG, SO], {emo: 'happy', emo2: 'smug', sp: 0, tod: 'day'});
s(143, 143, CO, 'close', [SO, AG], {emo: 'laugh', emo2: 'happy', tod: 'day'});
s(144, 144, CO, 'close', [SO, AG], {emo: 'smug', emo2: 'happy', sp: 0, tod: 'day'});
s(145, 145, CO, 'close', [AM, SO], {emo: 'happy', emo2: 'smug', sp: 0, tod: 'day'});
s(146, 146, CO, 'close', [SO, AM], {emo: 'smug', emo2: 'laugh', sp: 0, tod: 'day'});                                                      // 041
s(147, 147, CO, 'two', [AG, AM], {emo: 'laugh', emo2: 'laugh', tod: 'day'});
s(148, 148, CO, 'close', [AM, SO], {emo: 'happy', emo2: 'smug', sp: 0, tod: 'day'});
s(149, 149, CO, 'close', [SO, AM], {emo: 'sly', emo2: 'happy', sp: 0, tod: 'day'});
s(150, 151, CO, 'close', [NA], {emo: 'gloom', gaze: 'down', tod: 'day'});                                                                 // 042
ph(152, 153, {ui: 'chat', lines: ['#Sofia', 'Ehi, stasera ci sei?'], glow: 'cool'});                                                      // 043
s(154, 155, CO, 'close', [NAP], {emo: 'gloom', gesture: 'propUp', gaze: 'down', tod: 'day'});
ph(156, 156, {ui: 'chat', lines: ['#Sofia', 'Ehi, stasera ci sei?', '>Lascia perdere.'], glow: 'cool'});
ph(157, 159, {ui: 'chat', lines: ['#Sofia', '>Lascia perdere.', 'Ma che ti prende?', '>Lo sai benissimo.'], glow: 'cool'});
s(160, 160, CO, 'close', [NAP], {emo: 'gloom', gesture: 'propUp', tod: 'day'});
ph(161, 161, {ui: 'chat', lines: ['#Sofia', '>Lo sai benissimo.', 'Nico, non ti ho mai detto che stavamo insieme. Non montarti la testa.'], glow: 'alert'});
s(162, 162, CO, 'close', [NAP], {emo: 'sad', gesture: 'propUp', gaze: 'down', tod: 'day'});
s(163, 164, CO, 'ots', [NA, LO], {emo: 'worried', emo2: 'smug', tod: 'day'});                                                            // 044
s(165, 165, CO, 'close', [LO, NA], {emo: 'sly', emo2: 'worried', sp: 0, tod: 'day'});
s(166, 166, CO, 'close', [NA, LO], {emo: 'deadpan', emo2: 'sly', sp: 0, tod: 'day'});
s(167, 167, CO, 'close', [LO, NA], {emo: 'sly', emo2: 'deadpan', tod: 'day'});
s(168, 168, CO, 'close', [LO, NA], {emo: 'sly', emo2: 'deadpan', sp: 0, tod: 'day'});
s(169, 169, CO, 'close', [NA, LO], {emo: 'deadpan', emo2: 'sly', sp: 0, tod: 'day'});
s(170, 170, CO, 'close', [LO, NA], {emo: 'deadpan', emo2: 'worried', sp: 0, tod: 'day'});
s(171, 171, CO, 'two', [NA, LO], {emo: 'gloom', emo2: 'sly', tod: 'day'});
s(172, 174, CO, 'close', [NA], {emo: 'sad', gaze: 'away', tod: 'day'});
/* SEQ 08 — the internet turns on him (Tuesday) */
s(175, 176, AU, 'close', [NAP], {emo: 'worried', gesture: 'propUp', sit: [0], gaze: 'down', transition: 'whip', tod: 'day'});                // 045
ph(177, 179, {ui: 'meme', lines: ['Aggiornamento disponibile: Nico 2.0', '312 condivisioni'], glow: 'cool'});
s(180, 180, AU, 'close', [NAP], {emo: 'laugh', gesture: 'propUp', sit: [0], tod: 'day'});
ph(181, 183, {ui: 'comments', lines: ['È un\'altra persona?', 'Secondo me usa i filtri.'], glow: 'cool'});                                   // 046
ph(184, 185, {ui: 'comments', lines: ['Cosa ha fatto per cambiare?', 'Ma Sofia è davvero la sua ragazza?', 'Aggiornamento riuscito.'], glow: 'alert'});
s(186, 187, CO, 'wide', [NA, RAP], {emo: 'nervous', emo2: 'smug', gaze: 'down', tod: 'day'});                                             // 047
s(188, 189, PZ, 'two', [NA, LE], {emo: 'worried', emo2: 'sad', tod: 'day', transition: 'whip'});                                          // 048
s(190, 190, PZ, 'close', [NA, LE], {emo: 'nervous', emo2: 'sad', sp: 0, tod: 'day'});
s(191, 191, PZ, 'close', [LE, NA], {emo: 'sad', emo2: 'nervous', gaze: 'camera', tod: 'day'});
s(192, 192, PZ, 'close', [LE, NA], {emo: 'sad', emo2: 'nervous', sp: 0, tod: 'day'});
s(193, 193, PZ, 'close', [NA, LE], {emo: 'worried', emo2: 'sad', sp: 0, tod: 'day'});                                                    // 049
s(194, 194, PZ, 'close', [LE, NA], {emo: 'sad', emo2: 'gloom', sp: 0, gaze: 'away', tod: 'day'});
s(195, 196, PZ, 'ots', [NA, LE], {emo: 'gloom', emo2: 'sad', tod: 'day'});
s(197, 197, PZ, 'close', [LE, NA], {emo: 'sad', emo2: 'gloom', sp: 0, gaze: 'away', tod: 'day'});
s(198, 198, PZ, 'close', [NA], {emo: 'gloom', gaze: 'away', tod: 'day'});
s(199, 200, CN, 'close', [NBP], {emo: 'tired', sit: [0], gesture: 'propUp', gaze: 'down', tod: 'night'});                                  // 050
ph(201, 201, {ui: 'card', big: '1g 12h', lines: ['La tua trasformazione scade tra', 'Tempo rimanente'], glow: 'alert'});
s(202, 202, CN, 'close', [NAP], {emo: 'worried', sit: [0], gaze: 'down', tod: 'night'});
/* SEQ 09 — the final party */
s(203, 205, P1, 'wide', [NAP, MA], {emo: 'gloom', emo2: 'laugh', gaze: 'away', gesture: 'propUp', transition: 'whip', tag: '23:53'});            // 051
s(206, 208, P1, 'two', [SO, LO], {emo: 'happy', emo2: 'smug', tag: '23:55'});                                                             // 052
s(209, 209, P1, 'two', [LO, SO], {emo: 'smug', emo2: 'happy'});
s(210, 210, P1, 'close', [NAP], {emo: 'gloom', gaze: 'away', gesture: 'propUp'});
s(211, 212, P1, 'close', [NAP], {emo: 'gloom', gaze: 'down', gesture: 'propUp', tag: '23:57'});                                           // 053
s(213, 213, P1, 'close', [SO, AM], {emo: 'laugh', emo2: 'laugh', videoFrame: true});
s(214, 214, P1, 'close', [SO, AM], {emo: 'smug', emo2: 'laugh', sp: 0, videoFrame: true});
ph(215, 216, {ui: 'comments', lines: ['Povero Nico.', 'Ma davvero pensava che lei fosse interessata?'], glow: 'alert'});                  // 054
ph(217, 218, {ui: 'comments', lines: ['Povero Nico.', 'Ma davvero pensava che lei fosse interessata?', 'Che figura.'], glow: 'alert'});
s(219, 220, P1, 'close', [NAP], {emo: 'nervous', gesture: 'propUp', gaze: 'down', tag: '23:59'});                                         // 055/057
s(221, 222, BN, 'close', [NA], {emo: 'gloom', gaze: 'camera', tag: '23:59'});                                                             // 056
s(223, 224, BN, 'close', [NA], {emo: 'sad', gaze: 'camera'});
ph(225, 225, {ui: 'card', big: '00:10', lines: ['Trasformazione in scadenza'], glow: 'alert'});                                         // 058
s(226, 226, BN, 'close', [NA], {emo: 'worried', gaze: 'camera'});
ph(227, 227, {ui: 'card', big: '00:03', lines: ['Trasformazione in scadenza'], glow: 'alert'});
ph(228, 228, {ui: 'card', big: '00:02', lines: ['Trasformazione in scadenza'], glow: 'alert'});
ph(229, 229, {ui: 'card', big: '00:01', lines: ['Trasformazione in scadenza'], glow: 'alert'});
s(230, 231, BN, 'close', [NB], {emo: 'sad', gaze: 'camera'});                                                                            // H11: face reverts exactly at the cut
s(232, 233, P1, 'wide', [NB, RA], {emo: 'gloom', emo2: 'suspicious', gaze: 'down'});                                                      // 059
s(234, 234, P1, 'two', [RA, RB], {emo: 'pensive', emo2: 'suspicious'});
s(235, 235, P1, 'close', [RA, RB], {emo: 'suspicious', emo2: 'pensive', sp: 0});
s(236, 236, P1, 'close', [MA], {emo: 'laugh', gaze: 'away'});
s(237, 238, P1, 'two', [SO, LO], {emo: 'neutral', emo2: 'smug', gaze: 'partner'});
s(239, 241, P1, 'wide', [NB, MA], {emo: 'gloom', emo2: 'laugh', gaze: 'down'});
/* SEQ 10 — Monday / the next transformation */
s(242, 243, AU, 'wide', [NB, LE], {emo: 'wistful', emo2: 'sad', sit: [0, 1], transition: 'whip', tod: 'day'});                              // 060
ph(244, 245, {ui: 'followers', from: 4820, to: 3377, lines: ['Il video di Sofia: oltre 100.000 visualizzazioni'], glow: 'alert'});            // 061
s(246, 247, AU, 'ots', [NB, LE], {emo: 'gloom', emo2: 'sad', sit: [0], tod: 'day'});                                                      // 062
s(248, 249, AU, 'close', [NBP], {emo: 'sad', sit: [0], gesture: 'propUp', tod: 'day'});
s(250, 251, AU, 'close', [NBP], {emo: 'worried', sit: [0], gesture: 'propUp', gaze: 'down', tod: 'day'});                                   // 063
ph(252, 252, {ui: 'card', lines: ['La tua prova è terminata.'], glow: 'alert'});
ph(253, 254, {ui: 'card', lines: ['Vuoi assegnare la prossima trasformazione a qualcun altro?'], cta: 'ASSEGNA', glow: 'alert'});
s(255, 256, AU, 'close', [NBP], {emo: 'deadpan', sit: [0], gesture: 'propUp', gaze: 'down', tod: 'day'});
s(257, 258, AU, 'ots', [PAP, NB], {emo: 'tired', sit: [0], gaze: 'down', tod: 'day'});                                                    // 064
ph(259, 261, {ui: 'ad', lines: ['Vuoi diventare il ragazzo più attraente della scuola?', 'Prova gratuita · 7 giorni'], cta: 'Prova gratuita · 7 giorni', glow: 'cool'});
s(262, 264, AU, 'close', [PAP], {emo: 'nervous', sit: [0], gesture: 'propUp', gaze: 'away', tod: 'day'});                                   // 065
s(265, 265, AU, 'close', [PAP], {emo: 'determined', sit: [0], gesture: 'propUp', tod: 'day'});
ph(266, 268, {ui: 'card', lines: ['Nuova trasformazione attivata.'], glow: 'cool'});                                                       // 066
s(269, 270, AU, 'close', [PAP], {emo: 'deadpan', sit: [0], gesture: 'propUp', gaze: 'camera', tod: 'day'});
s(271, 273, AU, 'close', [NB], {emo: 'deadpan', gaze: 'camera', sit: [0], tod: 'day'});                                                    // 067

// ---- compile
const beats = [];
const lineText = (a, b) => lines.slice(a, b + 1).join(' ').replace(/[«»]/g, '');
plan.sort((x, y) => x.a - y.a);
for (let k = 0; k < plan.length; k++) {
  const p = plan[k], prev = plan[k - 1];
  if (prev && prev.b + 1 !== p.a) throw new Error(`plan gap/overlap between lines ${prev.b} and ${p.a}`);
}
if (plan[0].a !== 0 || plan[plan.length - 1].b !== lines.length - 1) throw new Error(`plan must cover lines 0..${lines.length - 1}`);
for (let k = 0; k < plan.length; k++) {
  const p = plan[k];
  const start = k === 0 ? 0 : (T[plan[k - 1].b].e + T[p.a].s) / 2;
  const end = k === plan.length - 1 ? dur : (T[p.b].e + T[plan[k + 1].a].s) / 2;
  const {a, b, sp, insert, ...rest} = p;
  const beat = {start: +start.toFixed(3), end: +end.toFixed(3), text: lineText(a, b), env: p.env, framing: p.framing, cast: p.cast};
  for (const [kk, v] of Object.entries(rest)) if (!['env', 'framing', 'cast'].includes(kk)) beat[kk] = v;
  if (sp !== undefined) beat.speaker = sp;
  if (insert) beat.insert = insert;
  beats.push(beat);
}
// ---- pre-split at STT word gaps so the RAW storyboard already obeys the channel grammar (median 1.6-3.4 s, max 5 s)
const FR2 = {close: ['ots', 'two', 'close'], two: ['close', 'ots'], ots: ['close', 'two'], wide: ['close', 'two']};
const cutPoints = (s0, e0, n) => {
  const w = words.filter((x) => x.s >= s0 - 0.05 && x.e <= e0 + 0.05); const cuts = [];
  for (let k = 1; k < n; k++) {
    const ideal = s0 + ((e0 - s0) * k) / n; let best = null;
    for (let i = 0; i + 1 < w.length; i++) { const mid = (w[i].e + w[i + 1].s) / 2, sc2 = (w[i + 1].s - w[i].e) - 0.12 * Math.abs(mid - ideal); if (!best || sc2 > best.sc) best = {sc: sc2, t: mid}; }
    cuts.push(best ? best.t : ideal);
  }
  return [...new Set(cuts)].sort((a, b) => a - b);
};
const out = [];
for (const b of beats) {
  const d = b.end - b.start;
  if (b.framing === 'insert' ? d <= 5 : d <= 3.9) { out.push(b); continue; }
  const n = Math.ceil(d / 3.3), cs = [b.start, ...cutPoints(b.start, b.end, n), b.end];
  for (let k = 0; k + 1 < cs.length; k++) {
    const ws = words.filter((x) => x.s >= cs[k] - 0.02 && x.e <= cs[k + 1] + 0.05).map((x) => x.t);
    const nb = {...b, start: +cs[k].toFixed(3), end: +cs[k + 1].toFixed(3)};
    if (k > 0 && b.framing !== 'insert') {
      nb.framing = (FR2[b.framing] || ['close'])[(k - 1) % 3] || 'close';
      if (b.cast.length < 2 && (nb.framing === 'ots' || nb.framing === 'two')) nb.framing = b.framing === 'wide' ? 'close' : 'close';
      nb.side = k % 2 ? 1 : -1; nb.seed = 300 + out.length * 7;
      delete nb.transition; delete nb.tag;
      if (b.speaker === undefined && b.cast.length > 1 && k % 2) { nb.cast = [b.cast[1], b.cast[0], ...b.cast.slice(2)]; nb.emo = b.emo2 ?? b.emo; nb.emo2 = b.emo; if (b.sit) nb.sit = b.sit.map((q) => 1 - q); nb.react = 'nod'; }
    }
    out.push(nb);
  }
}
beats.length = 0; beats.push(...out);
const sb = {title: 'E se diventassi il ragazzo più attraente della scuola… per 7 giorni?', channel: 'italiano', captions: false, beats}; // no `audio`: the narration is private media, it is muxed in the private repo (see README)
fs.writeFileSync(outF, JSON.stringify(sb, null, 1));
const bad = beats.filter((x) => x.end - x.start < 0.5);
console.log(`beats ${beats.length}  duration ${beats[beats.length - 1].end.toFixed(2)} s  unmatched-lines [${unmatchedLines.join(',')}]  <0.5s beats: ${bad.length}`);
bad.slice(0, 20).forEach((x) => console.log('  short', x.start, x.end, x.text.slice(0, 40)));
