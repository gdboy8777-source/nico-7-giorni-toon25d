/**
 * 2D inked character rig, drawn procedurally with Canvas2D every frame.
 * The result is uploaded as a texture and placed INSIDE the 3D scene (see Actor.tsx),
 * so the 2D drawing gets true perspective, parallax, depth-of-field and scene lighting.
 *
 * Canvas layout (640x960): head centre (320,250) r=150, neck 400, torso 430-690, legs 690-910.
 */
import {n2, clamp, lerp} from './util';

export const CW = 640;
export const CH = 960;
export const INK = '#1c1727';
/** Global ink-weight multiplier. Reference outlines measure ≈3.5 % of head width (agent v1 was ≈2.5 %). */
export const INK_K = 1.7; // v6: 1.35 -> 1.7 (side-by-side with the film: our lines read ~35 % thinner after mip-minification)
export const HX = 320;
export const HY = 250;
export const HR = 150;

export type Face = 'neutral' | 'smirk' | 'sly' | 'smile' | 'laugh' | 'surprise' | 'bored' | 'sad' | 'sleep' | 'sing'
  /** v7 expressions (v6 had 10 and ALIASED shy->smile, worried->sad, smug->smirk, so those feelings could never be shown) */
  | 'angry' | 'worried' | 'awe' | 'wink' | 'cry' | 'shy' | 'disgust' | 'shout' | 'pout' | 'smug';
export type Arms = 'rest' | 'wave' | 'cross' | 'hold' | 'point' | 'hip' | 'up'
  /** v5 Italian gesture vocabulary: mano a borsa (pinched hand raised), open-palms shrug, hand on heart */
  | 'purse' | 'shrug' | 'heart'
  /** v7 gestures: chin-stroke (thinking), raised fist (anger / victory), clap, beckon ("vieni qua") */
  | 'think' | 'fist' | 'clap' | 'beckon';
export type Hair = 'curl' | 'bun' | 'long' | 'spiky' | 'hijab' | 'bob' | 'swoop' | 'none';
export type Top = 'hoodie' | 'jacket' | 'cardigan' | 'shirt' | 'sweater' | 'cassock' | 'vest';
export type Hat = 'chef' | 'cop' | 'sun' | 'beret' | 'helmet' | 'beanie';

export interface Look {
  skin?: string;
  hair: Hair;
  hairColor: string;
  top: Top;
  topColor: string;
  inner?: string;
  pants: string;
  female?: boolean;
  blush?: boolean;
  glasses?: boolean;
  backpack?: boolean;
  pencil?: boolean;
  /** v5 accessories (all optional; colours are CSS colours) */
  mustache?: string;
  cap?: string;     // coppola / flat cap
  apron?: string;   // barista / shopkeeper apron over the torso
  scarf?: string;   // sciarpa at the neck
  /** v7 accessories */
  hat?: Hat;
  hatColor?: string;
  beard?: string;     // stubble / short beard colour
  freckles?: boolean;
  sunglasses?: boolean;
  /** body size multiplier (children ~0.72) so a kid is not a scaled-down adult-height clone */
  size?: number;
}

/** Generic cast presets (change freely – this is a kit, not a story). */
export const LOOKS: Record<string, Look> = {
  curlKid: {hair: 'curl', hairColor: '#2a2438', top: 'hoodie', topColor: '#e3a020', pants: '#3d5e93', backpack: true},
  bunGirl: {hair: 'bun', hairColor: '#7a4a2c', top: 'jacket', topColor: '#1f8a78', inner: '#e8e0d8', pants: '#2d3b55', female: true, blush: true, pencil: true},
  longGirl: {hair: 'long', hairColor: '#b5612f', top: 'cardigan', topColor: '#d9534a', inner: '#efe6d2', pants: '#4468a0', female: true, blush: true},
  spikyBoy: {hair: 'spiky', hairColor: '#17141f', top: 'hoodie', topColor: '#8c8f9c', pants: '#2b2d3d'},
  blondeGirl: {hair: 'long', hairColor: '#e2c25a', top: 'sweater', topColor: '#8aa05a', pants: '#3a4a6a', female: true, blush: true},
  hijabGirl: {hair: 'hijab', hairColor: '#d4562e', top: 'sweater', topColor: '#d4562e', pants: '#2d3b55', female: true, blush: true},
  hijabDark: {hair: 'hijab', hairColor: '#221f33', top: 'sweater', topColor: '#221f33', pants: '#2d3b55', female: true},
  bobGirl: {hair: 'bob', hairColor: '#2d2433', top: 'sweater', topColor: '#9a7ad0', pants: '#2d3b55', female: true, blush: true},
  swoopBoy: {hair: 'swoop', hairColor: '#4a3022', top: 'shirt', topColor: '#3f5f9e', pants: '#2a2f45'},
  glassesKid: {hair: 'swoop', hairColor: '#6b4a2e', top: 'sweater', topColor: '#6a58b8', pants: '#2a2f45', glasses: true},
  blueBoy: {hair: 'bob', hairColor: '#1d1a26', top: 'jacket', topColor: '#2f5aa8', inner: '#c9c9e0', pants: '#232637'},
  greenKid: {hair: 'swoop', hairColor: '#3a2b24', top: 'sweater', topColor: '#5e9a62', pants: '#2a2f45'},
  /* v4: Bangladeshi-flavoured cast (same pale-ink faces = same art style; only hair / clothes change) */
  bnSchoolGirl: {hair: 'long', hairColor: '#1b1626', top: 'cardigan', topColor: '#2b3a7a', inner: '#f2efe8', pants: '#2a2f55', female: true, blush: true},
  bnSchoolBoy: {hair: 'swoop', hairColor: '#15121c', top: 'shirt', topColor: '#e4e1ee', pants: '#2a3260', backpack: true},
  bnShopkeeper: {hair: 'bob', hairColor: '#2b2530', top: 'shirt', topColor: '#7c8a5a', pants: '#3a3340', glasses: true},
  bnNani: {hair: 'hijab', hairColor: '#e8e4f0', top: 'cardigan', topColor: '#8a3f5a', inner: '#efe6d2', pants: '#3a2f45', female: true},
  bnRickshaw: {hair: 'spiky', hairColor: '#1d1a26', top: 'jacket', topColor: '#c4572b', pants: '#34364a'},
  /* v5: Italian cast (same pale-ink faces; hair / clothes / accessories carry the culture) */
  itNonna: {hair: 'bun', hairColor: '#d9d5e6', top: 'cardigan', topColor: '#5d3f6e', inner: '#e8dcc8', pants: '#2f2a3d', female: true, blush: true, glasses: true, scarf: '#c9a14a'},
  itNonno: {hair: 'none', hairColor: '#cfcbd9', top: 'sweater', topColor: '#6b6a4a', pants: '#3a3340', cap: '#6a5a4a', mustache: '#cfcbd9'},
  itBarista: {hair: 'swoop', hairColor: '#1d1620', top: 'shirt', topColor: '#f1eef8', pants: '#2a2630', apron: '#2f3a4a', mustache: '#1d1620'},
  itRagazza: {hair: 'long', hairColor: '#2a1a1e', top: 'jacket', topColor: '#b0443a', inner: '#efe6d2', pants: '#34405e', female: true, blush: true, scarf: '#e6dccb'},
  itRagazzo: {hair: 'swoop', hairColor: '#241a20', top: 'hoodie', topColor: '#2f6fb0', pants: '#2c3350', backpack: true},
  itMamma: {hair: 'bob', hairColor: '#3a2318', top: 'cardigan', topColor: '#7aa05e', inner: '#efe6d2', pants: '#3a3a52', female: true, blush: true},
  itTifoso: {hair: 'spiky', hairColor: '#1a1620', top: 'jacket', topColor: '#2a64c0', pants: '#232637', scarf: '#3fa66a'},
  itNerd: {hair: 'curl', hairColor: '#2b2030', top: 'sweater', topColor: '#a08a3c', pants: '#2a2f45', glasses: true},
  /* v7: ten more Italian characters (same pale-ink faces; silhouettes differ by hat / hair / size / outfit so a crowd never reads as clones) */
  itPrete: {hair: 'none', hairColor: '#cfcbd9', top: 'cassock', topColor: '#26222f', pants: '#26222f', glasses: true},
  itVigile: {hair: 'none', hairColor: '#1d1620', top: 'jacket', topColor: '#27406e', inner: '#dfe3f2', pants: '#1f2438', hat: 'cop', hatColor: '#27406e', mustache: '#1d1620'},
  itPizzaiolo: {hair: 'none', hairColor: '#241a20', top: 'shirt', topColor: '#f4f1fa', pants: '#2a2630', apron: '#b0443a', hat: 'chef', hatColor: '#f6f3fc', mustache: '#241a20'},
  itBimbo: {hair: 'curl', hairColor: '#3a2318', top: 'hoodie', topColor: '#e0b43c', pants: '#3d5e93', freckles: true, size: 0.72},
  itSignora: {hair: 'bob', hairColor: '#e4d6b8', top: 'vest', topColor: '#7b3f55', inner: '#f2efe8', pants: '#2f2a3d', female: true, blush: true, sunglasses: true, scarf: '#d9a35a'},
  itTurista: {hair: 'none', hairColor: '#4a3022', top: 'sweater', topColor: '#5aa0a8', pants: '#8a7f62', hat: 'sun', hatColor: '#d8c27a', sunglasses: true, backpack: true, freckles: true},
  itMotociclista: {hair: 'none', hairColor: '#1d1620', top: 'jacket', topColor: '#26242e', inner: '#c4443f', pants: '#26293a', hat: 'helmet', hatColor: '#c4443f'},
  itPittore: {hair: 'none', hairColor: '#cfcbd9', top: 'sweater', topColor: '#d9d2c0', pants: '#4a4a5e', hat: 'beret', hatColor: '#b0443a', beard: '#8f8a9c', apron: '#e8e2d2'},
  itStudentessa: {hair: 'bun', hairColor: '#3a2318', top: 'cardigan', topColor: '#d0a04a', inner: '#efe6d2', pants: '#34405e', female: true, blush: true, glasses: true, freckles: true, backpack: true},
  itGelataia: {hair: 'long', hairColor: '#8a3a2a', top: 'shirt', topColor: '#f7d3e0', pants: '#3a3a52', female: true, blush: true, apron: '#8fd0c8', hat: 'beanie', hatColor: '#f7d3e0'},
  bnApu: {hair: 'bun', hairColor: '#241d2e', top: 'jacket', topColor: '#a03e66', inner: '#e8e0d8', pants: '#2d3b55', female: true, blush: true},
};

export interface CharState {
  face: Face;
  lookX: number; // -1..1 (turns the features, fakes a 3/4 view)
  lookY: number;
  armsA: Arms;
  armsB: Arms;
  armsT: number; // blend 0..1
  talk: boolean;
  walk: number | null; // walk phase radians, null = standing
  legs: boolean;
  tilt: number; // head tilt radians
  seed: number;
  /** v4 acting channels (all optional => v3 behaviour) */
  faceB?: Face;     // expression we are blending TOWARD (face = from)
  faceT?: number;   // 0..1 blend between face and faceB (numeric params lerp, mouth flips at .5)
  mouth?: number;   // 0..1 jaw opening from the speech envelope (overrides the random flap while talk=true)
  pop?: number;     // v6: 0..1 squash/stretch accent on an expression change (peaks mid-blend)
  /** v7: body yaw, -1..1 (+ = turned toward viewer-right). Independent of the gaze: two people talking stand 3/4 to each other. */
  facing?: number;
  /** v7: speech stress 0..1; non-rest gestures bounce on it (beat gestures) */
  stress?: number;
  blink?: number;   // 0 = lids shut .. 1 = open; when set it REPLACES the built-in metronome blink
}

/**
 * v6: arm gesture timing. The old `ease.soft` was a plain S-slide: no anticipation, no overshoot, no settle -> every gesture
 * read as a slider moving between two poses.  This curve dips ~12 % back first (anticipation), then overshoots ~6 % and settles.
 * Input u = seconds-since-change / duration (0..1). Output may leave 0..1 on purpose (poses are extrapolated).
 */
export const armCurve = (u: number) => {
  const x = clamp(u);
  if (x >= 1) return 1;
  const A = 0.14, dip = -0.12;
  if (x < A) return dip * Math.sin((x / A) * Math.PI * 0.5);
  const y = (x - A) / (1 - A);
  const c1 = 1.3, c3 = c1 + 1;
  const eb = 1 + c3 * Math.pow(y - 1, 3) + c1 * Math.pow(y - 1, 2);
  return dip + (1 - dip) * eb;
};

/** positive modulo: JS `%` keeps the sign, which made negative seeds hold the eyes wide open (audit v4 B1) */
export const pmod = (x: number, m: number) => ((x % m) + m) % m;

export interface LightFx {
  rim: number; // 0..1 white halo around the silhouette
  shade: string; // colour of the shadow side
  shadeAmt: number; // 0..1
  lightDir: number; // -1 (light from left) .. 1 (from right)
  tint?: string;
}

/* ---------------- ink helpers (line boil) ---------------- */
type P = [number, number];
const wob = (seed: number, i: number, bt: number, amp: number) => n2('w' + seed, i * 0.83, bt * 0.61) * amp;

function blobPath(ctx: CanvasRenderingContext2D, pts: P[], seed: number, bt: number, amp = 1.8) {
  const p = pts.map(([x, y], i) => [x + wob(seed, i, bt, amp), y + wob(seed + 77, i, bt, amp)] as P);
  const n = p.length;
  const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(p[n - 1], p[0]);
  ctx.beginPath();
  ctx.moveTo(m0[0], m0[1]);
  for (let i = 0; i < n; i++) {
    const c = p[i];
    const m = mid(p[i], p[(i + 1) % n]);
    ctx.quadraticCurveTo(c[0], c[1], m[0], m[1]);
  }
  ctx.closePath();
}

const circlePts = (cx: number, cy: number, rx: number, ry: number, n = 36): P[] =>
  Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as P;
  });

const polyPts = (corners: P[], sub = 3): P[] => {
  const out: P[] = [];
  corners.forEach((c, i) => {
    const d = corners[(i + 1) % corners.length];
    for (let s = 0; s < sub; s++) out.push([lerp(c[0], d[0], s / sub), lerp(c[1], d[1], s / sub)]);
  });
  return out;
};

function shape(ctx: CanvasRenderingContext2D, pts: P[], fill: string | CanvasGradient, seed: number, bt: number, lw = 8, amp = 1.8) {
  blobPath(ctx, pts, seed, bt, amp);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    ctx.lineWidth = lw * INK_K;
    ctx.strokeStyle = INK;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function limb(ctx: CanvasRenderingContext2D, pts: P[], width: number, fill: string, bt: number, seed: number, hi = true) {
  const p = pts.map(([x, y], i) => [x + wob(seed, i, bt, 1.4), y + wob(seed + 5, i, bt, 1.4)] as P);
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < p.length - 1; i++) {
      const m: P = [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2];
      ctx.quadraticCurveTo(p[i][0], p[i][1], i === p.length - 2 ? p[i + 1][0] : m[0], i === p.length - 2 ? p[i + 1][1] : m[1]);
    }
  };
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  path();
  ctx.strokeStyle = INK;
  ctx.lineWidth = width + 14 * INK_K;
  ctx.stroke();
  path();
  ctx.strokeStyle = fill;
  ctx.lineWidth = width;
  ctx.stroke();
  if (hi) {
    ctx.save();
    ctx.translate(-width * 0.2, 0);
    path();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = Math.max(4, width * 0.16);
    ctx.stroke();
    ctx.restore();
  }
}

const shadeCol = (c: string, a: number) => {
  // darken/lighten hex by factor a (<1 darker)
  const n = parseInt(c.slice(1), 16);
  const r = clamp(Math.round(((n >> 16) & 255) * a), 0, 255);
  const g = clamp(Math.round(((n >> 8) & 255) * a), 0, 255);
  const b = clamp(Math.round((n & 255) * a), 0, 255);
  return `rgb(${r},${g},${b})`;
};

/* ---------------- poses ---------------- */
const SL: P = [236, 458];
const SR: P = [404, 458];
const ARMS: Record<Arms, {l: P[]; r: P[]}> = {
  rest: {l: [SL, [200, 560], [210, 655]], r: [SR, [440, 560], [430, 655]]},
  hold: {l: [SL, [205, 570], [285, 610]], r: [SR, [435, 570], [355, 610]]},
  cross: {l: [SL, [212, 560], [340, 585]], r: [SR, [428, 560], [300, 560]]},
  wave: {l: [SL, [200, 560], [210, 655]], r: [SR, [490, 430], [510, 320]]},
  point: {l: [SL, [200, 560], [210, 655]], r: [SR, [490, 470], [590, 460]]},
  hip: {l: [SL, [200, 560], [210, 655]], r: [SR, [500, 540], [430, 625]]},
  up: {l: [SL, [160, 400], [150, 300]], r: [SR, [480, 400], [490, 300]]},
  purse: {l: [SL, [200, 560], [210, 655]], r: [SR, [478, 520], [452, 410]]},
  shrug: {l: [SL, [150, 540], [96, 452]], r: [SR, [490, 540], [544, 452]]},
  heart: {l: [SL, [200, 560], [210, 655]], r: [SR, [450, 540], [350, 505]]},
  think: {l: [SL, [200, 560], [210, 655]], r: [SR, [452, 540], [374, 454]]},
  fist: {l: [SL, [200, 560], [210, 655]], r: [SR, [494, 440], [506, 352]]},
  clap: {l: [SL, [214, 560], [296, 520]], r: [SR, [426, 560], [344, 520]]},
  beckon: {l: [SL, [200, 560], [210, 655]], r: [SR, [500, 520], [566, 470]]},
};
const lerpPts = (a: P[], b: P[], t: number): P[] => a.map((p, i) => [lerp(p[0], b[i][0], t), lerp(p[1], b[i][1], t)] as P);

/* ---------------- expressions ---------------- */
interface Ex {
  lid: number; browY: number; tilt: number; browR?: number;
  mouth: 'flat' | 'smile' | 'smirk' | 'frown' | 'o' | 'laugh' | 'wavy' | 'grimace' | 'wail' | 'shout' | 'pout';
  closed?: 'up' | 'down';
  /** v7: 1 = right eye shut (wink), -1 = left */
  wink?: 1 | -1;
  sparkle?: boolean; tears?: boolean; sweat?: boolean; vein?: boolean;
  /** extra blush 0..1 even for characters without cheeks painted */
  flush?: number;
}
const FACES: Record<Face, Ex> = {
  neutral: {lid: 0.8, browY: 0, tilt: 0, mouth: 'flat'},
  smirk: {lid: 0.72, browY: 0, tilt: 0.05, browR: -9, mouth: 'smirk'},
  sly: {lid: 0.58, browY: 2, tilt: 0.28, mouth: 'smirk'},
  smile: {lid: 0.88, browY: -4, tilt: -0.05, mouth: 'smile'},
  laugh: {lid: 0, browY: -6, tilt: -0.1, mouth: 'laugh', closed: 'up'},
  surprise: {lid: 1.15, browY: -20, tilt: -0.08, mouth: 'o'},
  bored: {lid: 0.48, browY: 4, tilt: 0.06, mouth: 'flat'},
  sad: {lid: 0.7, browY: 0, tilt: -0.34, mouth: 'frown'},
  sleep: {lid: 0, browY: 4, tilt: -0.04, mouth: 'flat', closed: 'down'},
  sing: {lid: 0.85, browY: -4, tilt: -0.06, mouth: 'o'},
  angry: {lid: 0.5, browY: 3, tilt: 0.5, mouth: 'grimace', vein: true},
  worried: {lid: 0.98, browY: -9, tilt: -0.55, mouth: 'wavy', sweat: true},
  awe: {lid: 1.2, browY: -18, tilt: -0.12, mouth: 'o', sparkle: true},
  wink: {lid: 0.85, browY: -3, tilt: -0.04, mouth: 'smirk', wink: 1},
  cry: {lid: 0.55, browY: 2, tilt: -0.6, mouth: 'wail', tears: true},
  shy: {lid: 0.7, browY: -2, tilt: -0.22, mouth: 'wavy', flush: 1},
  disgust: {lid: 0.46, browY: 4, tilt: 0.3, browR: -6, mouth: 'grimace'},
  shout: {lid: 0.7, browY: -6, tilt: 0.32, mouth: 'shout'},
  pout: {lid: 0.66, browY: 1, tilt: 0.22, mouth: 'pout', flush: 0.45},
  smug: {lid: 0.5, browY: -3, tilt: 0.12, browR: -8, mouth: 'smirk'},
};
export const FACE_NAMES = Object.keys(FACES) as Face[];

/* ---------------- main ---------------- */
export function drawCharacter(canvas: HTMLCanvasElement, look: Look, s: CharState, frame: number, fx: LightFx, res: number) {
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.filter = 'none';
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  ctx.setTransform(res, 0, 0, res, 0, 0);

  s = {...s, seed: Math.abs(Math.round(s.seed)) % 100003};
  const bt = Math.floor(frame / 2) + s.seed * 13; // "on twos" line boil
  const sd = s.seed * 31;
  const skin = look.skin ?? '#efeaf8';
  const breath = Math.sin(frame * 0.06 + s.seed) * 0.012;
  const bob = Math.sin(frame * 0.045 + s.seed * 2) * 3;
  const sway = n2('sw' + s.seed, frame * 0.012, 0) * 0.025 + s.tilt;

  /* legs */
  if (s.legs) {
    const ph = s.walk ?? 0;
    const moving = s.walk !== null;
    const sw = moving ? Math.sin(ph) * 34 : 0;
    const lift = (o: number) => (moving ? Math.max(0, Math.sin(ph + o)) * 22 : 0);
    const legs: Array<[number, number, number]> = [[272, sw, 0], [368, -sw, Math.PI]];
    legs.forEach(([hx, d, o], i) => {
      const fy = 884 - lift(o);
      limb(ctx, [[hx, 680], [hx + d * 0.5, 780], [hx + d, fy]], 42, look.pants, bt, sd + i * 3, false);
      shape(ctx, circlePts(hx + d + 6, fy + 18, 40, 20, 16), '#f3f1fb', sd + 9 + i, bt, 7, 1);
    });
  }

  /* back hair */
  const backHair = () => {
    const hc = look.hairColor;
    if (look.hair === 'long') {
      shape(ctx, polyPts([[160, 220], [138, 420], [150, 610], [320, 600], [490, 610], [502, 420], [480, 220]], 3), hc, sd + 1, bt, 8, 2.2);
    } else if (look.hair === 'bob') {
      shape(ctx, polyPts([[160, 215], [150, 370], [196, 386], [320, 330], [444, 386], [490, 370], [480, 215]], 3), hc, sd + 1, bt, 8, 2);
    } else if (look.hair === 'bun') {
      shape(ctx, circlePts(405, 112, 40, 38, 18), hc, sd + 2, bt, 8, 1.4);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 20;
      ctx.beginPath(); ctx.moveTo(388, 118); ctx.lineTo(452, 56); ctx.stroke();
      if (look.pencil) {
        ctx.strokeStyle = '#f2c230'; ctx.lineWidth = 11;
        ctx.beginPath(); ctx.moveTo(388, 118); ctx.lineTo(452, 56); ctx.stroke();
        ctx.strokeStyle = '#f08a8a'; ctx.lineWidth = 11;
        ctx.beginPath(); ctx.moveTo(446, 62); ctx.lineTo(454, 54); ctx.stroke();
      }
      ctx.restore();
    } else if (look.hair === 'hijab') {
      shape(ctx, polyPts([[150, 200], [320, 70], [490, 200], [520, 420], [500, 600], [140, 600], [120, 420]], 3), hc, sd + 1, bt, 8, 2);
    }
  };

  /* body */
  const body = () => {
    const tc = look.topColor;
    ctx.save();
    // v6: body turns with the gaze (3/4 view): torso narrows and slides toward the look direction. The old rig turned only the
    // features, so two characters 'facing each other' still had square-on shoulders to the lens.
    const turn = clamp((s.facing ?? 0) + s.lookX * 0.5, -1, 1);
    ctx.translate(HX + turn * 30, 0);
    ctx.scale(1 - 0.3 * Math.abs(turn), 1);
    ctx.translate(-HX, 0);
    ctx.translate(HX, 690);
    ctx.scale(1, 1 + breath);
    ctx.translate(-HX, -690);
    // arms behind torso: left (viewer-left)
    const pa = ARMS[s.armsA];
    const pb = ARMS[s.armsB];
    const t = clamp(s.armsT);
    const idle = Math.sin(frame * 0.05 + s.seed) * 4;
    const L = lerpPts(pa.l, pb.l, t).map(([x, y], i) => [x, y + (i > 0 ? idle : 0)] as P);
    const R = lerpPts(pa.r, pb.r, t).map(([x, y], i) => [x, y + (i > 0 ? -idle : 0)] as P);
    if (s.armsB === 'wave' && t > 0.5) R[2] = [R[2][0] + Math.sin(frame * 0.5) * 22, R[2][1]];
    if (s.armsB === 'clap' && t > 0.5) { const c = Math.abs(Math.sin(frame * 0.55)) * 34; L[2] = [L[2][0] - c, L[2][1]]; R[2] = [R[2][0] + c, R[2][1]]; }
    if (s.armsB === 'beckon' && t > 0.5) R[2] = [R[2][0] - Math.max(0, Math.sin(frame * 0.4)) * 30, R[2][1] + Math.sin(frame * 0.4) * 10];
    // v7 beat gestures: a held pose used to freeze like a statue; the hand now punches down on every stressed syllable
    if (s.stress && s.armsB !== 'rest') {
      const b = clamp(s.stress) * 16;
      L.forEach((pt, i) => { if (i > 0 && s.armsB !== 'think') pt[1] -= b * (i === 2 ? 0.6 : 0.3); });
      R.forEach((pt, i) => { if (i > 0) pt[1] -= b * (i === 2 ? 1 : 0.5); });
    }
    limb(ctx, L, 52, tc, bt, sd + 20);
    shape(ctx, circlePts(L[2][0] + 17, L[2][1] - 2, 11, 15, 10), skin, sd + 22, bt, 6, 1); // thumb (v6: hands were bare mittens)
    shape(ctx, circlePts(L[2][0], L[2][1] + 8, 26, 27, 14), skin, sd + 21, bt, 7, 1);

    // torso
    shape(ctx, polyPts([[222, 432], [418, 432], [436, 696], [204, 696]], 3), tc, sd + 30, bt, 9, 2);
    const dark = shadeCol(tc.startsWith('#') ? tc : '#888888', 0.78);
    if (look.top === 'hoodie') {
      shape(ctx, polyPts([[246, 590], [394, 590], [410, 672], [230, 672]], 3), dark, sd + 31, bt, 7, 1.5);
      ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(300, 440); ctx.lineTo(296, 520); ctx.moveTo(342, 440); ctx.lineTo(346, 520); ctx.stroke();
      shape(ctx, circlePts(HX, 428, 82, 30, 22), dark, sd + 32, bt, 8, 1.2);
    } else if (look.top === 'jacket' || look.top === 'cardigan' || look.top === 'vest') {
      const inner = look.inner ?? '#e8e0d8';
      shape(ctx, polyPts([[282, 432], [358, 432], [320, 580]], 3), inner, sd + 33, bt, 6, 1);
      ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(282, 432); ctx.lineTo(318, 584); ctx.moveTo(358, 432); ctx.lineTo(322, 584); ctx.stroke();
      if (look.top === 'cardigan') {
        ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3;
        for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(302 + i * 3, 450 + i * 22); ctx.lineTo(338 - i * 3, 450 + i * 22); ctx.stroke(); }
      }
    } else if (look.top === 'shirt') {
      shape(ctx, polyPts([[284, 430], [356, 430], [320, 480]], 3), '#f2f0fa', sd + 34, bt, 6, 1);
    } else {
      shape(ctx, circlePts(HX, 430, 60, 22, 18), dark, sd + 35, bt, 7, 1);
    }
    if (look.top === 'cassock') {
      if (s.legs) shape(ctx, polyPts([[204, 680], [436, 680], [474, 884], [166, 884]], 3), tc, sd + 39, bt, 8, 1.6);
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(HX, 480 + i * 30, 5, 0, Math.PI * 2); ctx.fill(); }
      shape(ctx, polyPts([[298, 424], [342, 424], [338, 470], [302, 470]], 2), '#f6f3fc', sd + 43, bt, 6, 0.8); // white collar tab
    }
    if (look.apron) {
      shape(ctx, polyPts([[246, 548], [394, 548], [420, 694], [220, 694]], 3), look.apron, sd + 36, bt, 7, 1.4);
      ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(262, 548); ctx.lineTo(284, 440); ctx.moveTo(378, 548); ctx.lineTo(356, 440); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(290, 640); ctx.lineTo(350, 640); ctx.stroke();
    }
    if (look.scarf) {
      shape(ctx, circlePts(HX, 440, 74, 26, 18), look.scarf, sd + 37, bt, 8, 1.2);
      shape(ctx, polyPts([[336, 450], [372, 450], [378, 560], [346, 568]], 3), look.scarf, sd + 38, bt, 7, 1.2);
    }
    if (look.backpack) {
      ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 24;
      ctx.beginPath(); ctx.moveTo(250, 436); ctx.lineTo(398, 680); ctx.stroke();
      ctx.strokeStyle = '#3a3550'; ctx.lineWidth = 12;
      ctx.beginPath(); ctx.moveTo(250, 436); ctx.lineTo(398, 680); ctx.stroke();
    }
    // right arm in front of torso
    limb(ctx, R, 52, tc, bt, sd + 40);
    shape(ctx, circlePts(R[2][0] - 17, R[2][1] - 2, 11, 15, 10), skin, sd + 42, bt, 6, 1);
    shape(ctx, circlePts(R[2][0], R[2][1] + 8, 26, 27, 14), skin, sd + 41, bt, 7, 1);
    ctx.restore();
  };

  /* head */
  const head = () => {
    ctx.save();
    // v6 overlapping action: head squashes on an expression change (pop), drags opposite to an arm swing, nods on speech stress
    const pop = s.pop ?? 0;
    const armMove = s.armsA !== s.armsB ? Math.sin(clamp(s.armsT) * Math.PI) : 0;
    const nod = (s.mouth ?? 0) * 4;
    ctx.translate(HX, 410);
    ctx.scale(1 + pop * 0.03, 1 - pop * 0.045);
    ctx.rotate(sway - armMove * 0.03);
    ctx.translate(-HX, -410 + bob + nod);
    // neck
    shape(ctx, polyPts([[296, 380], [344, 380], [344, 440], [296, 440]], 2), shadeCol('#d6d0ea', 1), sd + 50, bt, 7, 1);
    // ears
    shape(ctx, circlePts(HX - HR + 4, HY + 26, 24, 28, 14), skin, sd + 51, bt, 7, 1);
    shape(ctx, circlePts(HX + HR - 4, HY + 26, 24, 28, 14), skin, sd + 52, bt, 7, 1);
    // skull
    const g = ctx.createRadialGradient(HX - 50, HY - 60, 20, HX, HY, HR + 10);
    g.addColorStop(0, '#fbf9ff');
    g.addColorStop(0.55, skin);
    g.addColorStop(1, '#c9c3e2');
    shape(ctx, circlePts(HX, HY, HR, HR - 2, 44), g, sd + 53, bt, 10, 2.4);

    drawHairFront();
    if (look.beard) {
      shape(ctx, polyPts([[204, 318], [228, 376], [320, 412], [412, 376], [436, 318], [414, 352], [320, 372], [226, 352]], 3), look.beard, sd + 60, bt, 7, 1.2);
    }
    drawFace();
    drawHat();
    ctx.restore();
  };

  /* v7 hats (head space: centre HX,HY radius HR, crown at y = 100) */
  const drawHat = () => {
    const h = look.hat; if (!h) return;
    const hc = look.hatColor ?? '#d9d2c0';
    const dk = shadeCol(hc.startsWith('#') ? hc : '#888888', 0.72);
    const stroke = () => { ctx.lineWidth = 9 * INK_K; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); };
    const fillPath = (c: string) => { ctx.fillStyle = c; ctx.fill(); stroke(); };
    ctx.save();
    if (h === 'chef') {
      [[246, 82, 46], [320, 56, 54], [394, 82, 46]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); fillPath(hc); });
      ctx.beginPath(); ctx.roundRect(226, 96, 188, 52, 10); fillPath(hc);
      ctx.strokeStyle = 'rgba(40,30,70,0.16)'; ctx.lineWidth = 4;
      [270, 320, 370].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, 106); ctx.lineTo(x, 140); ctx.stroke(); });
    } else if (h === 'cop') {
      ctx.beginPath(); ctx.moveTo(178, 156); ctx.quadraticCurveTo(176, 56, 320, 56); ctx.quadraticCurveTo(464, 56, 462, 156); ctx.closePath(); fillPath(hc);
      ctx.beginPath(); ctx.ellipse(320, 160, 168, 24, 0, 0, Math.PI * 2); fillPath(dk);
      ctx.beginPath(); ctx.arc(320, 112, 15, 0, Math.PI * 2); ctx.fillStyle = '#e8c25a'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    } else if (h === 'sun') {
      ctx.beginPath(); ctx.moveTo(214, 134); ctx.quadraticCurveTo(220, 40, 320, 40); ctx.quadraticCurveTo(420, 40, 426, 134); ctx.closePath(); fillPath(hc);
      ctx.beginPath(); ctx.ellipse(320, 138, 206, 30, 0, 0, Math.PI * 2); fillPath(hc);
      ctx.beginPath(); ctx.roundRect(218, 104, 204, 26, 6); fillPath(look.topColor);
    } else if (h === 'beret') {
      ctx.save(); ctx.translate(312, 112); ctx.rotate(-0.12);
      ctx.beginPath(); ctx.ellipse(0, 0, 158, 54, 0, 0, Math.PI * 2); fillPath(hc);
      ctx.beginPath(); ctx.roundRect(-8, -78, 20, 30, 6); fillPath(dk);
      ctx.restore();
    } else if (h === 'helmet') {
      ctx.beginPath(); ctx.moveTo(160, 214); ctx.quadraticCurveTo(150, 40, 320, 40); ctx.quadraticCurveTo(490, 40, 480, 214); ctx.lineTo(160, 214); ctx.closePath(); fillPath(hc);
      ctx.beginPath(); ctx.roundRect(172, 150, 296, 56, 18); ctx.fillStyle = '#1d1a28'; ctx.fill(); stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.roundRect(196, 160, 120, 10, 5); ctx.fill();
      ctx.fillStyle = '#f1eef8'; ctx.beginPath(); ctx.roundRect(300, 52, 40, 92, 8); ctx.fill();
    } else if (h === 'beanie') {
      ctx.beginPath(); ctx.moveTo(172, 176); ctx.quadraticCurveTo(168, 46, 320, 46); ctx.quadraticCurveTo(472, 46, 468, 176); ctx.closePath(); fillPath(hc);
      ctx.beginPath(); ctx.roundRect(166, 148, 308, 46, 20); fillPath(dk);
      ctx.beginPath(); ctx.arc(320, 36, 26, 0, Math.PI * 2); fillPath('#ffffff');
    }
    ctx.restore();
  };

  const drawHairFront = () => {
    const hc = look.hairColor;
    const arcTop = (extra: number) => {
      ctx.beginPath();
      ctx.arc(HX, HY, HR + extra, Math.PI + 0.1, Math.PI * 2 - 0.1);
    };
    const finishHair = (fringe: () => void) => {
      arcTop(2);
      fringe();
      ctx.closePath();
      ctx.fillStyle = hc; ctx.fill();
      ctx.lineWidth = 9 * INK_K; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    };
    const sx = HX + (HR + 2) * Math.cos(Math.PI * 2 - 0.1);
    const sy = HY + (HR + 2) * Math.sin(Math.PI * 2 - 0.1);
    const ex = HX + (HR + 2) * Math.cos(Math.PI + 0.1);
    const ey = HY + (HR + 2) * Math.sin(Math.PI + 0.1);
    void sx; void sy;
    switch (look.hair) {
      case 'curl':
        ctx.save();
        ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(HX, 104); ctx.quadraticCurveTo(HX - 6, 62, HX + 14, 52); ctx.stroke();
        ctx.beginPath(); ctx.arc(HX + 26, 40, 15, Math.PI * 0.95, Math.PI * 2.55); ctx.stroke();
        ctx.restore();
        break;
      case 'bun':
        finishHair(() => { ctx.quadraticCurveTo(HX + 90, HY - 66, HX + 10, HY - 92); ctx.quadraticCurveTo(HX - 90, HY - 70, ex, ey + 8); });
        break;
      case 'long':
        finishHair(() => { ctx.quadraticCurveTo(HX + 110, HY - 60, HX, HY - 86); ctx.quadraticCurveTo(HX - 110, HY - 60, ex, ey + 18); });
        ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4;
        for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(HX + i * 34, HY - HR + 14); ctx.lineTo(HX + i * 42, HY - 92 + Math.abs(i) * 6); ctx.stroke(); }
        break;
      case 'bob':
        finishHair(() => { ctx.lineTo(HX + HR - 6, HY + 40); ctx.quadraticCurveTo(HX + 50, HY - 80, HX - 50, HY - 74); ctx.quadraticCurveTo(HX - 130, HY - 60, HX - HR + 6, HY + 40); });
        break;
      case 'swoop':
        finishHair(() => { ctx.quadraticCurveTo(HX + 100, HY - 40, HX - 20, HY - 70); ctx.quadraticCurveTo(HX - 100, HY - 60, ex, ey + 10); });
        break;
      case 'spiky': {
        ctx.beginPath();
        const n = 9;
        for (let i = 0; i <= n; i++) {
          const a = Math.PI + 0.12 + (i / n) * (Math.PI - 0.24);
          const r = i % 2 === 0 ? HR + 4 : HR + 62 + (i % 4) * 8;
          const x = HX + Math.cos(a) * r, y = HY + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.lineTo(HX + HR - 20, HY - 50); ctx.quadraticCurveTo(HX, HY - 100, HX - HR + 20, HY - 50);
        ctx.closePath(); ctx.fillStyle = hc; ctx.fill();
        ctx.lineWidth = 9 * INK_K; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
        break;
      }
      case 'hijab':
        ctx.beginPath();
        ctx.ellipse(HX, HY + 4, HR + 24, HR + 28, 0, 0, Math.PI * 2);
        ctx.ellipse(HX, HY + 20, HR - 34, HR - 40, 0, 0, Math.PI * 2, true);
        ctx.fillStyle = hc; ctx.fill('evenodd');
        ctx.lineWidth = 9 * INK_K; ctx.strokeStyle = INK; ctx.stroke();
        break;
      default: break;
    }
    if (look.cap) {
      // coppola: flat wide cap with a short brim, sits on the upper skull
      ctx.beginPath();
      ctx.moveTo(HX - HR - 4, HY - 40);
      ctx.quadraticCurveTo(HX - HR + 6, HY - 128, HX - 20, HY - 138);
      ctx.quadraticCurveTo(HX + 90, HY - 142, HX + HR + 16, HY - 78);
      ctx.quadraticCurveTo(HX + HR + 40, HY - 52, HX + HR - 6, HY - 40);
      ctx.quadraticCurveTo(HX, HY - 62, HX - HR - 4, HY - 40);
      ctx.closePath();
      ctx.fillStyle = look.cap; ctx.fill();
      ctx.lineWidth = 9 * INK_K; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(HX - 40, HY - 132); ctx.quadraticCurveTo(HX + 20, HY - 100, HX + 100, HY - 100); ctx.stroke();
    }
  };

  const drawFace = () => {
    const exA = FACES[s.face];
    const exB = FACES[s.faceB ?? s.face];
    const ft = clamp(s.faceT ?? 0);
    const pick = ft < 0.5 ? exA : exB;
    const ex: Ex = ft <= 0 ? exA : {
      lid: lerp(exA.lid, exB.lid, ft), browY: lerp(exA.browY, exB.browY, ft), tilt: lerp(exA.tilt, exB.tilt, ft),
      browR: lerp(exA.browR ?? 0, exB.browR ?? 0, ft), mouth: pick.mouth, closed: pick.closed,
      wink: pick.wink, sparkle: pick.sparkle, tears: pick.tears, sweat: pick.sweat, vein: pick.vein,
      flush: lerp(exA.flush ?? 0, exB.flush ?? 0, ft),
    };
    // v7: head yaw = gaze + body facing; features may travel further (3/4 -> near profile) and the face narrows more
    const lk = clamp(s.lookX + (s.facing ?? 0), -1.5, 1.5);
    const ox = lk * 46;
    const oy = s.lookY * 20 + 8;
    ctx.save();
    ctx.translate(HX + ox, HY + oy);
    ctx.scale(1 - Math.min(Math.abs(lk), 1.5) * 0.2, 1);
    // blink
    const bp = pmod(frame + s.seed * 47, 118);
    const blink = s.blink !== undefined ? clamp(s.blink) : bp < 5 ? Math.abs(bp - 2.5) / 2.5 : 1;
    const lid = ex.lid * blink;
    const flush = ex.flush ?? 0;
    if (look.blush || flush > 0.02) {
      ctx.fillStyle = `rgba(255,110,145,${(look.blush ? 0.42 : 0.12) + flush * 0.34})`;
      [[-92, 44], [92, 44]].forEach(([x, y]) => { ctx.beginPath(); ctx.ellipse(x, y, 24 + flush * 6, 14 + flush * 3, 0, 0, Math.PI * 2); ctx.fill(); });
      if (flush > 0.5) { // comic hatch lines on the cheeks
        ctx.strokeStyle = 'rgba(214,60,100,0.55)'; ctx.lineWidth = 4;
        [-92, 92].forEach((x) => { for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(x + k * 12 - 5, 52); ctx.lineTo(x + k * 12 + 5, 34); ctx.stroke(); } });
      }
    }
    if (look.freckles) {
      ctx.fillStyle = 'rgba(150,100,110,0.55)';
      [[-84, 36], [-70, 46], [-98, 48], [84, 36], [98, 48], [70, 46], [-60, 40], [60, 40]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 3.6, 0, Math.PI * 2); ctx.fill(); });
    }
    ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // eyes
    [-1, 1].forEach((side) => {
      const x = side * 54;
      const y = 0;
      const winkShut = ex.wink === side;
      if (lid < 0.16 || winkShut) {
        ctx.lineWidth = 8;
        ctx.beginPath();
        if (ex.closed === 'up' || winkShut) { ctx.moveTo(x - 24, y + 6); ctx.quadraticCurveTo(x, y - 20, x + 24, y + 6); }
        else { ctx.moveTo(x - 24, y - 4); ctx.quadraticCurveTo(x, y + 18, x + 24, y - 4); }
        ctx.stroke();
      } else {
        const eh = Math.max(4, 12 * Math.min(lid, 1.2));
        const cy = y + 6;
        ctx.beginPath();
        ctx.ellipse(x + lk * 3, cy, (look.female ? 11 : 9.5) * (ex.sparkle ? 1.5 : 1), (look.female ? eh * 1.12 : eh) * (ex.sparkle ? 1.2 : 1), 0, 0, Math.PI * 2);
        ctx.fill();
        // glossy specular dot (reference: black bead eyes with a white highlight)
        if (eh > 7) {
          ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.92)';
          ctx.beginPath(); ctx.arc(x + lk * 3 + 3.5, cy - eh * 0.35, ex.sparkle ? 5.5 : 3.4, 0, Math.PI * 2); ctx.fill();
          if (ex.sparkle) { ctx.beginPath(); ctx.arc(x + lk * 3 - 5, cy + eh * 0.4, 3, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore();
        }
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(x - 24, cy - eh + 3);
        ctx.quadraticCurveTo(x, cy - eh - 7, x + 24, cy - eh + 3);
        ctx.stroke();
      }
      if (look.female) {
        ctx.lineWidth = 4;
        const ox2 = side * 24;
        for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x + ox2, y - 4 + k * 3); ctx.lineTo(x + ox2 + side * 12, y - 12 + k * 4 - 2); ctx.stroke(); }
      }
    });
    // brows
    ctx.lineWidth = 7;
    [-1, 1].forEach((side) => {
      const x = side * 54;
      const y = -46 + ex.browY + (side === 1 && ex.browR ? ex.browR : 0);
      const inner = ex.tilt * 34; // + = inner end down (sly/angry), - = inner end up (sad)
      ctx.beginPath();
      ctx.moveTo(x - side * 27, y + inner);
      ctx.quadraticCurveTo(x, y - 9, x + side * 27, y - inner * 0.4);
      ctx.stroke();
    });
    // mouth
    const my = 72;
    ctx.lineWidth = 7;
    const talkOpen = s.talk ? (s.mouth !== undefined ? 3 + clamp(s.mouth) * 17 : 5 + Math.abs(Math.sin(frame * 0.85)) * 15) : 0;
    ctx.beginPath();
    if (talkOpen > 0 && ex.mouth !== 'laugh') {
      ctx.ellipse(0, my + 2, 15, talkOpen, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#2b1a26'; ctx.fill(); ctx.stroke();
    } else if (ex.mouth === 'flat') { ctx.moveTo(-16, my); ctx.lineTo(16, my + 1); ctx.stroke(); }
    else if (ex.mouth === 'smile') { ctx.moveTo(-30, my - 6); ctx.quadraticCurveTo(0, my + 26, 30, my - 6); ctx.stroke(); }
    else if (ex.mouth === 'smirk') { ctx.moveTo(-20, my + 2); ctx.quadraticCurveTo(8, my + 16, 34, my - 12); ctx.stroke(); }
    else if (ex.mouth === 'frown') { ctx.moveTo(-24, my + 10); ctx.quadraticCurveTo(0, my - 10, 24, my + 10); ctx.stroke(); }
    else if (ex.mouth === 'o') { ctx.ellipse(0, my + 4, 13, 17, 0, 0, Math.PI * 2); ctx.fillStyle = '#2b1a26'; ctx.fill(); ctx.stroke(); }
    else if (ex.mouth === 'wavy') { ctx.moveTo(-26, my + 2); for (let k = 1; k <= 4; k++) ctx.lineTo(-26 + k * 13, my + 2 + (k % 2 ? -7 : 5) + Math.sin(frame * 0.5 + k) * 1.5); ctx.stroke(); }
    else if (ex.mouth === 'grimace') {
      ctx.moveTo(-30, my - 4); ctx.lineTo(30, my - 4); ctx.lineTo(26, my + 18); ctx.lineTo(-26, my + 18); ctx.closePath();
      ctx.fillStyle = '#f6f3fc'; ctx.fill(); ctx.stroke();
      ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-30, my + 7); ctx.lineTo(30, my + 7); [-10, 10].forEach((x) => { ctx.moveTo(x, my - 4); ctx.lineTo(x, my + 18); }); ctx.stroke();
    }
    else if (ex.mouth === 'wail') {
      const o = 6 + Math.abs(Math.sin(frame * 0.6)) * 8;
      ctx.moveTo(-34, my + 26); ctx.quadraticCurveTo(0, my - 22 - o, 34, my + 26); ctx.quadraticCurveTo(0, my + 10, -34, my + 26);
      ctx.fillStyle = '#2b1a26'; ctx.fill(); ctx.stroke();
    }
    else if (ex.mouth === 'shout') {
      const o = 22 + Math.abs(Math.sin(frame * 0.8)) * 10;
      ctx.ellipse(0, my + 10, 34, o, 0, 0, Math.PI * 2); ctx.fillStyle = '#2b1a26'; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e0607a'; ctx.beginPath(); ctx.ellipse(0, my + 10 + o * 0.55, 20, o * 0.4, 0, 0, Math.PI * 2); ctx.fill();
    }
    else if (ex.mouth === 'pout') { ctx.moveTo(-14, my + 2); ctx.quadraticCurveTo(0, my - 8, 14, my + 2); ctx.quadraticCurveTo(0, my + 12, -14, my + 2); ctx.stroke(); }
    else if (ex.mouth === 'laugh') {
      const o = 8 + Math.abs(Math.sin(frame * 0.7)) * 12;
      ctx.moveTo(-40, my - 14); ctx.lineTo(40, my - 14); ctx.quadraticCurveTo(34, my + 14 + o, 0, my + 18 + o); ctx.quadraticCurveTo(-34, my + 14 + o, -40, my - 14);
      ctx.closePath(); ctx.fillStyle = '#2b1a26'; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e0607a'; ctx.beginPath(); ctx.ellipse(0, my + 14 + o, 18, 8, 0, 0, Math.PI * 2); ctx.fill();
    }
    if (look.mustache) {
      ctx.fillStyle = look.mustache; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 50);
      ctx.quadraticCurveTo(-26, 38, -52, 58); ctx.quadraticCurveTo(-30, 66, 0, 58);
      ctx.quadraticCurveTo(30, 66, 52, 58); ctx.quadraticCurveTo(26, 38, 0, 50);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    if (look.glasses) {
      ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillStyle = 'rgba(255,255,255,0.12)';
      [-54, 54].forEach((x) => { ctx.beginPath(); ctx.arc(x, 2, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(-20, -2); ctx.quadraticCurveTo(0, -12, 20, -2); ctx.stroke();
    }
    if (look.sunglasses) {
      ctx.fillStyle = '#16121f'; ctx.strokeStyle = INK; ctx.lineWidth = 6;
      // v7: strong feelings (tears, sparkle, wink, sweat, vein) push the sunglasses up onto the forehead so the eyes can act
      const up = ex.tears || ex.sparkle || ex.wink || ex.sweat || ex.vein ? -96 : 0;
      [-54, 54].forEach((x) => { ctx.beginPath(); ctx.roundRect(x - 40, -22 + up, 80, 54, 22); ctx.fill(); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(-14, -6 + up); ctx.lineTo(14, -6 + up); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(-70, -6 + up, 6, 11, 0.5, 0, Math.PI * 2); ctx.ellipse(38, -6 + up, 6, 11, 0.5, 0, Math.PI * 2); ctx.fill();
    }
    // v7 nose nub: appears only once the head turns (front view stays nose-less like the film, 3/4 and profile gain a bridge)
    const nz = clamp((Math.abs(lk) - 0.45) / 0.5);
    if (nz > 0.02) {
      const sg = Math.sign(lk) || 1;
      ctx.save(); ctx.globalAlpha = nz; ctx.strokeStyle = INK; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(sg * 3, 20); ctx.quadraticCurveTo(sg * (12 + nz * 9), 36, sg * 4, 46); ctx.stroke(); ctx.restore();
    }
    if (ex.tears) {
      ctx.fillStyle = 'rgba(160,214,255,0.9)'; ctx.strokeStyle = 'rgba(40,70,140,0.7)'; ctx.lineWidth = 3;
      [-1, 1].forEach((sd2) => {
        const flow = (frame * 3 + (sd2 > 0 ? 14 : 0)) % 60;
        ctx.beginPath(); ctx.moveTo(sd2 * 54 - 14, 30); ctx.quadraticCurveTo(sd2 * 54 - 26 - flow * 0.1, 70, sd2 * 54 - 12, 118 + flow * 0.3);
        ctx.quadraticCurveTo(sd2 * 54 + 8, 70, sd2 * 54 + 8, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(sd2 * 54 - 10, 128 + flow * 0.5, 8, 11, 0, 0, Math.PI * 2); ctx.fill();
      });
    }
    if (ex.sweat) {
      ctx.fillStyle = 'rgba(170,220,255,0.95)'; ctx.strokeStyle = 'rgba(40,70,140,0.8)'; ctx.lineWidth = 4;
      const dy = Math.sin(frame * 0.12) * 4;
      ctx.beginPath(); ctx.moveTo(122, -64 + dy); ctx.quadraticCurveTo(142, -22 + dy, 122, -6 + dy); ctx.quadraticCurveTo(100, -22 + dy, 122, -64 + dy); ctx.fill(); ctx.stroke();
    }
    if (ex.vein) {
      ctx.strokeStyle = '#d63c4a'; ctx.lineWidth = 7;
      const k = 1 + Math.sin(frame * 0.5) * 0.08;
      ctx.save(); ctx.translate(-104, -86); ctx.scale(k, k);
      [[-12, -4, -2, -4, -4, -14], [12, -4, 2, -4, 4, -14], [-12, 4, -2, 4, -4, 14], [12, 4, 2, 4, 4, 14]].forEach(([a, b, c, d, e, f]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(c, d, e, f); ctx.stroke(); });
      ctx.restore();
    }
    ctx.restore();
  };

  backHair();
  body();
  head();

  /* ---- scene-light integration (the "2D lives in 3D light" trick) ---- */
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-atop';
  if (fx.shadeAmt > 0) {
    const w = canvas.width, h = canvas.height;
    const gr = ctx.createLinearGradient(fx.lightDir >= 0 ? w * 0.75 : w * 0.25, h * 0.1, fx.lightDir >= 0 ? w * 0.15 : w * 0.85, h * 0.7);
    gr.addColorStop(0, 'rgba(0,0,0,0)');
    gr.addColorStop(1, fx.shade);
    ctx.globalAlpha = fx.shadeAmt;
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = fx.shadeAmt * 0.6;
    const gv = ctx.createLinearGradient(0, h * 0.35, 0, h);
    gv.addColorStop(0, 'rgba(0,0,0,0)');
    gv.addColorStop(1, fx.shade);
    ctx.fillStyle = gv;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();

  if (fx.rim > 0) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'destination-over';
    ctx.filter = `blur(${Math.max(2, 9 * res)}px) brightness(0) invert(1)`;
    ctx.globalAlpha = fx.rim;
    ctx.drawImage(canvas, 0, 0);
    ctx.restore();
  }
}
