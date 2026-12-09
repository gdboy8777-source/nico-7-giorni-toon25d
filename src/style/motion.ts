/**
 * v8 whole-body emotion motion. Until v7 an emotion only changed the FACE; the body stood still. An animator's first note:
 * "surprise without a jump, fear without a shiver, a sob without shoulders = a mask". All functions are pure of (emotion, time).
 * Returned units are metres (dy, dx at scale 1), radians (rz) and scale factors (sx, sy) about the FEET.
 */
import type {Face} from './characterCanvas';
import {clamp} from './util';

export interface EmoMotion {dx: number; dy: number; rz: number; sx: number; sy: number}
const ID: EmoMotion = {dx: 0, dy: 0, rz: 0, sx: 1, sy: 1};

/** hop with anticipation (crouch), flight (stretch), landing (squash), settle. u = seconds since the expression started */
function hop(u: number, h: number): EmoMotion {
  if (u < 0 || u > 0.9) return ID;
  if (u < 0.1) { const k = u / 0.1; return {dx: 0, dy: -0.01 * k, rz: 0, sx: 1 + 0.05 * k, sy: 1 - 0.07 * k}; }          // anticipation: crouch
  if (u < 0.45) { const k = (u - 0.1) / 0.35; const y = Math.sin(Math.PI * k) * h; return {dx: 0, dy: y, rz: 0, sx: 1 - 0.04 * Math.sin(Math.PI * k), sy: 1 + 0.06 * Math.sin(Math.PI * k)}; } // flight: stretch
  const k = (u - 0.45) / 0.45;                                                                                        // landing: damped squash
  const d = Math.exp(-k * 4) * Math.cos(k * 11);
  return {dx: 0, dy: 0, rz: 0, sx: 1 + 0.06 * d, sy: 1 - 0.08 * d};
}

export function emoMotion(face: Face, since: number, t: number, seed: number): EmoMotion {
  const u = Math.max(0, since);
  const ph = seed * 1.7;
  switch (face) {
    case 'surprise': case 'gasp': return hop(u, 0.07);
    case 'awe': { const h = hop(u, 0.035); return {...h, dy: h.dy + Math.sin(t * 2.2 + ph) * 0.004}; }
    case 'excited': { const b = Math.abs(Math.sin(t * 7 + ph)) * 0.03 * clamp(u / 0.2); return {dx: 0, dy: b, rz: Math.sin(t * 7 + ph) * 0.01, sx: 1 - b * 0.4, sy: 1 + b * 0.5}; }
    case 'terrified': { const sh = Math.sin(t * 58 + ph) * 0.014; const h = hop(u, 0.09); return {dx: sh * 0.5 + h.dx, dy: h.dy, rz: sh * 0.5, sx: h.sx, sy: h.sy}; }
    case 'nervous': case 'worried': return {dx: Math.sin(t * 34 + ph) * 0.004, dy: 0, rz: Math.sin(t * 2.1 + ph) * 0.006, sx: 1, sy: 1};
    case 'laugh': case 'joycry': { const j = Math.abs(Math.sin(t * 13 + ph)); return {dx: 0, dy: j * 0.014, rz: Math.sin(t * 6.5 + ph) * 0.016, sx: 1 + j * 0.01, sy: 1 - j * 0.016}; }
    case 'cry': { const sob = Math.pow(Math.max(0, Math.sin(t * 5.2 + ph)), 3); return {dx: 0, dy: -sob * 0.014, rz: 0, sx: 1 + sob * 0.015, sy: 1 - sob * 0.02}; }
    case 'angry': case 'shout': { const tr = Math.sin(t * 46 + ph) * 0.006; const p = clamp(u / 0.15); return {dx: tr, dy: 0, rz: -0.012 * p, sx: 1 + 0.02 * p, sy: 1 + 0.01 * p}; }
    case 'determined': return {dx: 0, dy: 0, rz: 0, sx: 1 + 0.012 * clamp(u / 0.3), sy: 1 + 0.018 * clamp(u / 0.3)};
    case 'proud': return {dx: 0, dy: 0.006 * clamp(u / 0.4), rz: 0, sx: 1, sy: 1 + 0.025 * clamp(u / 0.4)};
    case 'love': return {dx: Math.sin(t * 1.6 + ph) * 0.012, dy: Math.abs(Math.sin(t * 3.2 + ph)) * 0.008, rz: Math.sin(t * 1.6 + ph) * 0.02, sx: 1, sy: 1};
    case 'dizzy': return {dx: Math.sin(t * 4 + ph) * 0.02, dy: 0, rz: Math.sin(t * 4 + ph) * 0.05, sx: 1, sy: 1};
    case 'tired': case 'sleep': case 'bored': { const k = clamp(u / 0.6); return {dx: 0, dy: -0.006 * k, rz: Math.sin(t * 0.8 + ph) * 0.01, sx: 1 + 0.01 * k, sy: 1 - 0.022 * k}; }
    case 'relieved': { const k = Math.sin(Math.PI * clamp(u / 1.0)); return {dx: 0, dy: -0.01 * k, rz: 0, sx: 1 + 0.012 * k, sy: 1 - 0.03 * k}; } // big exhale
    case 'embarrassed': case 'shy': return {dx: Math.sin(t * 2.4 + ph) * 0.006, dy: 0, rz: 0.018 * clamp(u / 0.4), sx: 1, sy: 1};
    case 'confused': return {dx: 0, dy: 0, rz: Math.sin(Math.PI * clamp(u / 0.6)) * 0.03, sx: 1, sy: 1};
    case 'smug': case 'scheming': return {dx: 0, dy: 0, rz: Math.sin(t * 1.4 + ph) * 0.006, sx: 1, sy: 1 + 0.012 * clamp(u / 0.5)};
    case 'smile': case 'wink': { const k = Math.sin(Math.PI * clamp(u / 0.35)); return {dx: 0, dy: k * 0.01, rz: 0, sx: 1, sy: 1 + k * 0.012}; }
    default: return ID;
  }
}
