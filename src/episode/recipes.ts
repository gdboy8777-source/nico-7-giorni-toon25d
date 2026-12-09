import type {ShotSpec} from '../style/Stage';
import type {ActorSpec} from '../style/Actor';
import type {CamKey} from '../style/camera';
import {LOOKS} from '../style/characterCanvas';
import {rng, V3, Timeline, K, clamp} from '../style/util';
import type {CamSpec} from '../style/camera';
import {act} from '../perform/acting';
import type {Arms} from '../style/characterCanvas';
import type {Channel} from '../channel';
import type {Beat} from './types';

/**
 * Framing recipes: (beat, duration, index) -> ShotSpec.
 * They encode the SHOT GRAMMAR measured on the reference (docs/ANALYSIS.md §2, AUDIT_V3 §3):
 *   - eye level (1.1-1.5 m), seated cast, head-and-shoulders dominates, wide = punctuation
 *   - slow push-in of ≈0.5 m per 4 s + handheld breathing 0.3-0.5, hard cuts
 *   - asymmetric: the subject sits off-centre, the partner/foreground is out of focus
 *   - shallow DOF, focus on the subject (rack focus only when the beat names two people)
 */
const EXTRAS = Object.keys(LOOKS).filter((k) => !/^(it|bn)/.test(k)); // generic pool (v5: no longer mixes Italian/Bangla specials into other channels' crowds)
const ITALIAN = Object.keys(LOOKS).filter((k) => k.startsWith('it'));
const POOLS: Record<string, string[]> = {it: ITALIAN, bn: Object.keys(LOOKS).filter((k) => /^bn/.test(k)).concat(EXTRAS.slice(0, 4))};

function crowdAt(seed: number, n: number, xs: number[], zr: [number, number], opts: Partial<ActorSpec> = {}, pool: string[] = EXTRAS): ActorSpec[] {
  const r = rng(seed);
  return Array.from({length: n}, (_, i) => ({
    look: pool[Math.floor(r() * pool.length)],
    at: [xs[Math.floor(r() * xs.length)] + (r() - 0.5) * 0.5, zr[0] + r() * (zr[1] - zr[0])] as [number, number],
    res: 0.32,
    seed: seed + i,
    face: 'neutral' as const,
    lookX: (r() - 0.5) * 0.6,
    scale: 0.94 + r() * 0.14, // v6: identical heights read as clones
    ...opts,
  }));
}

/**
 * v6 blocking: background people stand in CONVERSATION GROUPS (2-3, turned toward each other, staggered in depth) instead of a
 * random scatter that landed on one line (v5 caffè: z range 0.4 m -> a symmetric line-up, which our own SKILL rejects).
 */
function groupsAt(seed: number, centers: Array<[number, number]>, pool: string[], opts: Partial<ActorSpec> = {}): ActorSpec[] {
  const r = rng(seed * 3 + 1);
  const out: ActorSpec[] = [];
  centers.forEach(([cx, cz], g) => {
    const n = 2 + (r() < 0.35 ? 1 : 0);
    for (let k = 0; k < n; k++) {
      const off = (k - (n - 1) / 2) * (0.62 + r() * 0.16);
      out.push({
        look: pool[Math.floor(r() * pool.length)],
        at: [cx + off, cz + (r() - 0.5) * 0.7], scale: 0.94 + r() * 0.14, res: 0.34, seed: seed + g * 5 + k, face: 'neutral',
        lookX: k === 0 ? 0.6 : k === n - 1 ? -0.6 : (r() < 0.5 ? 0.3 : -0.3), ...opts,
      });
    }
  });
  return out;
}

/** shift every key of an acting lookX track toward the partner (+ = viewer-right). Principals now turn to each other (3/4 body), not to the lens. */
function lookBias(A: {lookX: unknown}, d: number): Partial<ActorSpec> {
  const L = A.lookX;
  if (L instanceof Timeline) return {lookX: K(L.keys.map(([t, v]) => [t, clamp(v + d, -1, 1)] as [number, number]))};
  if (typeof L === 'number') return {lookX: clamp(L + d, -1, 1)};
  return {};
}

/**
 * v6 camera vocabulary. v5: EVERY shot was the same slow push-in (cuts felt like one move repeated). Now a deterministic mix:
 * push (50 %) · pull-out · lateral truck (parallax) · pedestal rise · push + dutch drift. Picked per beat from the seed.
 */
function moveVariant(cam: CamSpec, i: number, seed: number, dur: number): CamSpec {
  if (cam.orbit) return cam;
  const kind = Math.abs(Math.imul(seed + i * 7919, 2654435761) >>> 8) % 8;
  const a = cam.a, k = dur / 4;
  const f: V3 = [a.look[0] - a.pos[0], a.look[1] - a.pos[1], a.look[2] - a.pos[2]];
  const n = Math.hypot(...f) || 1;
  const fwd: V3 = [f[0] / n, f[1] / n, f[2] / n];
  const right: V3 = [-fwd[2], 0, fwd[0]];
  const dir = kind % 2 ? 1 : -1;
  switch (kind) {
    case 2: case 3: return {...cam, b: pushed(a, -0.45 * k)};                                   // pull-out
    case 4: case 5: {                                                                            // truck: camera slides, look follows 70 % => foreground/background parallax
      const d = 0.5 * k * dir;
      return {...cam, b: {...a, pos: [a.pos[0] + right[0] * d, a.pos[1], a.pos[2] + right[2] * d], look: [a.look[0] + right[0] * d * 0.7, a.look[1], a.look[2] + right[2] * d * 0.7]}};
    }
    case 6: return {...cam, b: {...a, pos: [a.pos[0], a.pos[1] + 0.16 * k, a.pos[2]], look: [a.look[0], a.look[1] + 0.05, a.look[2]]}}; // pedestal rise
    case 7: return {...cam, b: {...pushed(a, 0.35 * k), roll: (a.roll ?? 0) + 0.022 * dir}};      // push + dutch drift
    default: return cam;                                                                         // push-in (already authored by the recipe)
  }
}

/** move camera key `d` metres along its viewing direction (a push-in) */
function pushed(k: CamKey, d: number): CamKey {
  const v: V3 = [k.look[0] - k.pos[0], k.look[1] - k.pos[1], k.look[2] - k.pos[2]];
  const n = Math.hypot(...v) || 1;
  return {...k, pos: [k.pos[0] + (v[0] / n) * d, k.pos[1] + (v[1] / n) * d, k.pos[2] + (v[2] / n) * d]};
}

const mirrorX = (v: V3, s: number): V3 => [v[0] * s, v[1], v[2]];
const flipKey = (k: CamKey, s: number): CamKey => ({...k, pos: mirrorX(k.pos, s), look: mirrorX(k.look, s)});

export interface CompileCtx {
  ch?: Channel;
  /** gestures used by the previous beat for [subject, partner] (filled by compileEpisode) */
  last?: [Arms | undefined, Arms | undefined];
}
export type CompiledShot = ShotSpec & {used?: [Arms | undefined, Arms | undefined]};

/** compile a whole storyboard, threading per-actor gesture memory from beat to beat (so the same gesture is not repeated back-to-back) */
export function compileEpisode(beats: Beat[], ch?: Channel): CompiledShot[] {
  const out: CompiledShot[] = [];
  beats.forEach((b, i) => out.push(compileBeat(b, i, {ch, last: out[i - 1]?.used})));
  return out;
}

export function compileBeat(b: Beat, i: number, ctx: CompileCtx = {}): CompiledShot {
  const shot = compileShot(b, i, ctx);
  const seed = b.seed ?? 100 + i * 7;
  const walks = (shot.actors ?? []).some((a) => a.walk); // walking shots keep the authored push (the walkers define the move)
  const cam = walks || b.cam === 'push' ? shot.cam : moveVariant(shot.cam, i, seed, shot.dur);
  return {...shot, cam: {...cam, seed}};
}

function compileShot(b: Beat, i: number, ctx: CompileCtx): CompiledShot {
  const lang = ctx.ch?.lang;
  const pool = (lang && POOLS[lang]) || EXTRAS;
  const boost = ctx.ch?.acting?.gestureBoost;
  // v6: principals never appear a second time in the background (v5 stills showed the hero's clone standing next to him)
  const principals = new Set<string>(b.cast);
  const bgPool = pool.filter((k) => !principals.has(k));
  const crowd = (seed: number, n: number, xs: number[], zr: [number, number], opts: Partial<ActorSpec> = {}) => crowdAt(seed, n, xs, zr, opts, bgPool.length ? bgPool : pool);
  const groups = (seed: number, centers: Array<[number, number]>, opts: Partial<ActorSpec> = {}) => groupsAt(seed, centers, bgPool.length ? bgPool : pool, opts);
  const dur = Math.max(0.5, b.end - b.start);
  const side = (b.side ?? (i % 2 ? 1 : -1)) as 1 | -1;
  const push = 0.5 * (dur / 4); // metres
  const seed = b.seed ?? 100 + i * 7;
  const subj = b.cast[0] ?? 'curlKid';
  const mate = b.cast[1] ?? 'bunGirl';
  const orbOf = (v: Beat['orb']) => (typeof v === 'number' ? v : undefined); // 'cont' is resolved in Episode (resolveOrbs)
  const side0 = side;
  // v4 acting: one performance track per principal; crowd extras keep the rig's own idle
  const A0 = act(subj, {text: b.text, emo: b.emo, face: b.face, speaking: b.speaker === 0, react: b.react, gaze: b.gaze, gesture: b.gesture}, dur, seed, 0, side0, {lastGesture: ctx.last?.[0], boost});
  const A1 = act(mate, {text: undefined, emo: b.emo2, speaking: b.speaker === 1, react: b.react2}, dur, seed + 1, 1, side0, {lastGesture: ctx.last?.[1], boost});
  // a recipe may add a static seat lean (`tilt: number`); fold it into the acting tilt track instead of killing the reaction
  const withTilt = (A: typeof A0, extra: Partial<ActorSpec>): Partial<ActorSpec> => {
    if (typeof extra.tilt !== 'number' || !(A.tilt instanceof Timeline)) return {};
    const off = extra.tilt;
    return {tilt: K(A.tilt.keys.map(([t, v]) => [t, v + off] as [number, number]))};
  };
  const seated = b.env === 'cafeteria';
  const y = seated ? -0.4 : undefined;
  const base = {env: b.env, dur, used: [A0.gestureUsed, A1.gestureUsed] as [Arms | undefined, Arms | undefined]};
  const whip = b.transition === 'whip' ? {whipIn: 6, whipOut: 6} : {};

  const subjActor = (at: [number, number], extra: Partial<ActorSpec> = {}): ActorSpec => ({
    look: subj, at, y, ...A0, orb: orbOf(b.orb) != null ? {timer: orbOf(b.orb)} : undefined, seed, ...extra, ...withTilt(A0, extra),
  });
  const mateActor = (at: [number, number], extra: Partial<ActorSpec> = {}): ActorSpec => ({
    look: mate, at, y, ...A1, orb: orbOf(b.orb2) != null ? {timer: orbOf(b.orb2)} : undefined, seed: seed + 1, ...extra, ...withTilt(A1, extra),
  });

  /* ------------------------------------------------------------------ bus: two seats, window mullions */
  if (b.env === 'bus') {
    // v4: the v3 'close' camera sat 1 m from two seated heads (two giant overlapping faces) -> pull back, keep the lens tight
    const a: CamKey = b.framing === 'close' && b.cast.length > 1
      ? {pos: [-0.6, 1.25, -0.9], look: [0.8, 1.2, 0.62], fov: 50}
      : {pos: [0, 1.3, 0], look: [0.85, 1.4, 0.65], fov: b.framing === 'close' ? 40 : 52};
    return {
      ...base, ...whip,
      cam: {a, b: pushed(a, push * 0.5), handheld: 0.5, dof: b.framing === 'close' ? 30 : 22, focus: [{t: 0, p: [0.85, 1.45, 0.65]}]},
      actors: [
        subjActor([0.55, 0.62], {y: -0.2, scale: 0.92, tilt: 0.04}),
        ...(b.framing !== 'close' || b.cast.length > 1 ? [mateActor([1.05, 0.62], {y: -0.2, scale: 0.92, tilt: -0.1})] : []),
      ],
      overlay: undefined,
    };
  }

  /* ------------------------------------------------------------------ stage: lone figure in a white circle */
  if (b.env === 'stage') {
    const a: CamKey = b.framing === 'wide'
      ? {pos: [0, 1.0, 7.4], look: [0, 1.3, -2], fov: 30}
      : {pos: [0, 1.1, 5.0], look: [0, 1.4, -2], fov: 30};
    return {
      ...base, ...whip,
      cam: {a, b: pushed(a, push * 0.6), handheld: 0.3, dof: 12, focus: [{t: 0, p: [0, 1.4, -2]}]},
      actors: [subjActor([0, -2], {y: undefined, legs: true, scale: 1.25, light: {shadeAmt: 0.5}, arms: 'hold'})],
    };
  }

  /* ------------------------------------------------------------------ hallway: depth corridor, walkers */
  if (b.env === 'hallway') {
    if (b.framing === 'wide' || b.framing === 'two' || b.framing === 'orbs') {
      const a: CamKey = {pos: [0.1 * side, 1.15, 4.2], look: [0, 1.35, -8], fov: 34};
      return {
        ...base, ...whip,
        cam: {a, b: pushed(a, push * 1.4), handheld: 0.9, dof: 14, focus: [{t: 0, p: [0, 1.4, -4]}, {t: dur, p: [0, 1.4, -0.8]}]},
        actors: [
          subjActor([-0.35, -9], {y: undefined, walk: {to: [-0.35, 0.2], t0: 0, t1: dur}, legs: true}),
          mateActor([0.45, -9.8], {y: undefined, walk: {to: [0.45, -0.7], t0: 0, t1: dur}, legs: true}),
          ...crowd(seed, 3, [-1.4, 1.4], [-6, -11], {y: undefined, legs: true}),
        ],
      };
    }
    const a: CamKey = {pos: [0.25 * side, 1.4, 2.6], look: [0, 1.45, -3], fov: 27};
    return {
      ...base, ...whip,
      cam: {a, b: pushed(a, push), handheld: 0.5, dof: 36, focus: [{t: 0, p: [0, 1.45, -0.4]}]},
      actors: [
        subjActor([0, -0.4], {y: undefined, lookX: 0.5 * side}),
        ...(b.framing === 'ots' ? [mateActor([-0.5 * side, 1.2], {y: undefined, lookX: 0.9 * side})] : []),
        ...crowd(seed, 4, [-1.3, 1.3], [-4, -9], {y: undefined, legs: true}),
      ],
    };
  }

  /* ------------------------------------------------------------------ v5/v6 Italian sets: caffè (bancone) + piazza (dusk) + vicolo (alley) */
  if (b.env === 'caffe' || b.env === 'piazza' || b.env === 'vicolo') {
    const cf = b.env === 'caffe', vi = b.env === 'vicolo';
    // conversation groups, staggered in depth (v6) — never one line of identical scale
    const centers: Array<[number, number]> = cf
      ? [[-3.7, -1.6], [3.5, -2.2], [-2.0, -2.6], [1.6, -1.5]]
      : vi ? [[-1.7, -4.8], [1.7, -7.4], [-1.4, -10.2], [1.5, -12.8]]
      : [[-3.4, -4.2], [3.6, -5.8], [-1.4, -8.6], [1.8, -10.2], [-5, -7], [5.2, -3.4]];
    const bg = (n: number) => groups(seed, centers.slice(0, Math.max(1, Math.ceil(n / 2.3))), {y: undefined, legs: true});
    const baristaIn = cf && !b.cast.includes('itBarista'); // v6: no second barista behind the one the beat already staged
    const barista: ActorSpec[] = baristaIn ? [{look: 'itBarista', at: [1.5 + (i % 2) * 0.7, -4.35] as [number, number], res: 0.5, seed: seed + 9, face: 'neutral' as const, lookX: -0.3 * side, blinks: undefined}] : [];
    const fz = cf ? -0.9 : -0.8;
    switch (b.framing) {
      case 'ots': {
        const a: CamKey = {pos: [0.25 * side, 1.45, 3.0], look: [0.2 * side, 1.45, -1], fov: 28, roll: 0.01 * side};
        return {...base, ...whip, cam: {a, b: pushed(a, push), handheld: 0.5, dof: 42, focus: [{t: 0, p: [0.5 * side, 1.45, fz]}]},
          actors: [mateActor([-0.55 * side, 1.35], {y: -0.25, lookX: 0.9 * side, scale: 1.05}), subjActor([0.55 * side, -0.9], {y: undefined, ...lookBias(A0, -0.35 * side)}), ...barista, ...bg(cf ? 3 : 6)]};
      }
      case 'two': {
        const a: CamKey = {pos: [0.15 * side, 1.25, 3.6], look: [0, 1.3, -2], fov: 30};
        return {...base, ...whip, cam: {a, b: pushed(a, push), handheld: 0.4, dof: 28, focus: [{t: 0, p: [-0.5 * side, 1.3, -0.6]}, {t: Math.max(1, dur * 0.6), p: [0.7 * side, 1.3, -0.9]}]},
          actors: [subjActor([-0.55 * side, -0.6], {y: undefined, legs: true, ...lookBias(A0, 0.45 * side)}), mateActor([0.75 * side, -1.05], {y: undefined, legs: true, ...lookBias(A1, -0.5 * side)}), ...barista, ...bg(cf ? 3 : 6)]};
      }
      case 'wide': {
        const a: CamKey = cf ? {pos: [1.0 * side, 2.0, 3.7], look: [0, 1.2, -4], fov: 46} : vi ? {pos: [0.9 * side, 1.9, 6.2], look: [0, 1.7, -7], fov: 36} : {pos: [1.2 * side, 2.4, 7.4], look: [0, 1.2, -5], fov: 38};
        return {...base, ...whip, cam: {a, b: pushed(a, push * 1.2), handheld: 0.4, dof: 10, focus: [{t: 0, p: [0, 1.1, -4]}]},
          actors: [subjActor([-0.75, vi ? -0.4 : -1.5], {y: undefined, legs: true, ...lookBias(A0, 0.35)}), mateActor([0.55, vi ? -1.3 : -1.9], {y: undefined, legs: true, ...lookBias(A1, -0.35)}), ...barista, ...bg(cf ? 4 : 9)]};
      }
      case 'orbs': {
        const a: CamKey = cf ? {pos: [0, 1.75, 4.0], look: [0, 1.4, -4], fov: 46} : vi ? {pos: [0, 1.7, 5.2], look: [0, 1.6, -8], fov: 36} : {pos: [0, 1.7, 6.5], look: [0, 1.3, -5], fov: 34};
        // groups with their orbs (different heights, different depths) instead of one row
        const oc: Array<[number, number]> = cf ? [[-3.6, -1.2], [3.5, -1.8], [-1.8, -2.4], [1.9, -0.6], [-0.2, -2.9]] : vi ? [[-1.7, -3.6], [1.7, -6.0], [-1.4, -8.8], [1.6, -11.5]] : [[-4.6, -2.2], [4.2, -3.4], [-2.2, -5.8], [2.4, -7.6], [-4.4, -9.4], [3.9, -11.2], [0, -12.8]];
        const people = groups(seed, oc, {y: undefined, legs: true, res: 0.4}).map((p, k) => ({...p, orb: {timer: (k * 37 + seed) % 600, size: 0.9}}));
        return {...base, ...whip, cam: {a, b: pushed(a, push), handheld: 0.4, dof: 12, focus: [{t: 0, p: [0, 1.3, -3]}]}, actors: [subjActor([0.8 * side, -0.4], {y: undefined}), ...people]};
      }
      case 'close':
      default: {
        const a: CamKey = {pos: [0.15 * side, 1.52, 2.6], look: [0.05 * side, 1.5, -1], fov: 27, roll: 0.02 * side};
        return {...base, ...whip, cam: {a, b: {...pushed(a, push), roll: 0.006 * side}, handheld: 0.5, dof: 44, focus: [{t: 0, p: [-0.55 * side, 1.5, -0.5]}]},
          actors: [subjActor([-0.55 * side, -0.5], {y: undefined, ...(b.cast.length > 1 ? lookBias(A0, 0.3 * side) : {})}), ...(b.cast.length > 1 ? [mateActor([0.7 * side, -2.1], {y: undefined, ...lookBias(A1, -0.3 * side)})] : []), ...barista, ...bg(cf ? 3 : 6)]};
      }
    }
  }

  /* ------------------------------------------------------------------ cafeteria (default set) */
  switch (b.framing) {
    case 'ots': {
      const a: CamKey = {pos: [0.25 * side, 1.45, 3.0], look: [0.2 * side, 1.45, -1], fov: 28, roll: 0.01 * side};
      return {
        ...base, ...whip,
        cam: {a, b: pushed(a, push), handheld: 0.5, dof: 42, focus: [{t: 0, p: [0.5 * side, 1.45, -0.9]}]},
        actors: [
          mateActor([-0.55 * side, 1.35], {y: -0.3, lookX: 0.9 * side, scale: 1.05}), // out-of-focus foreground head
          subjActor([0.55 * side, -0.9], {y: -0.2}),
          ...crowd(seed, 10, [-4, -2.9, 2.9, 4], [-4, -9], {y: -0.42}),
        ],
      };
    }
    case 'two': {
      const a: CamKey = {pos: [0.15 * side, 1.25, 3.6], look: [0, 1.3, -2], fov: 30};
      return {
        ...base, ...whip,
        cam: {a, b: pushed(a, push), handheld: 0.4, dof: 28, focus: [{t: 0, p: [-0.5 * side, 1.3, -0.6]}, {t: Math.max(1, dur * 0.6), p: [0.7 * side, 1.3, -0.9]}]},
        actors: [
          subjActor([-0.5 * side, -0.6], {y: -0.35}),
          mateActor([0.7 * side, -0.9], {y: -0.35}),
          ...crowd(seed, 12, [-5.35, -3.45, 3.45, 5.35, -2.4, 2.4], [-3, -10.5], {y: -0.4}),
        ],
      };
    }
    case 'wide': {
      // elevated establishing wide at MODEST height (≈2.4 m) -- not a 7 m crane
      const a: CamKey = {pos: [1.2 * side, 2.4, 7.4], look: [0, 1.0, -4], fov: 38};
      return {
        ...base, ...whip,
        cam: {a, b: pushed(a, push * 1.2), handheld: 0.4, dof: 10, focus: [{t: 0, p: [0, 1.0, -4]}]},
        actors: [
          subjActor([-0.6, -1.5], {y: -0.4, lookX: 0.3}),
          mateActor([0.5, -1.9], {y: -0.4, lookX: -0.3}),
          ...crowd(seed, 22, [-5.9, -2.9, 0, 2.9, 5.9], [-2, -10], {legs: false, y: -0.4, res: 0.36}),
        ],
        overlay: undefined,
      };
    }
    case 'orbs': {
      const a: CamKey = {pos: [0, 1.7, 6.5], look: [0, 1.3, -5], fov: 34};
      const people = crowd(seed, 20, [-5.9, -2.9, 0, 2.9, 5.9], [-1.5, -10], {y: -0.4, res: 0.4}).map((p, k) => ({...p, orb: {timer: (k * 37 + seed) % 600, size: 0.9}, lookX: 0}));
      return {
        ...base, ...whip,
        cam: {a, b: pushed(a, push), handheld: 0.4, dof: 12, focus: [{t: 0, p: [0, 1.3, -4]}]},
        actors: [subjActor([0.8 * side, -0.4]), ...people],
      };
    }
    case 'close':
    default: {
      const a: CamKey = {pos: [0.15 * side, 1.52, 2.6], look: [0.05 * side, 1.5, -1], fov: 27, roll: 0.02 * side};
      return {
        ...base, ...whip,
        cam: {a, b: {...pushed(a, push), roll: 0.006 * side}, handheld: 0.5, dof: 44, focus: [{t: 0, p: [-0.55 * side, 1.5, -0.5]}]},
        actors: [
          subjActor([-0.55 * side, -0.5], {y: undefined}),
          ...(b.cast.length > 1 ? [mateActor([0.7 * side, -2.1], {y: undefined})] : []),
          ...crowd(seed, 10, [-4, -2.9, 2.9, 4], [-4, -9], {y: -0.42}),
        ],
      };
    }
  }
}

export {flipKey};
