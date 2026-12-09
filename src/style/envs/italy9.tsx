/**
 * v16 (episode "Nico · 7 giorni") — five NEW Italian sets, built with the same rules as italy2..8:
 * metres, floor y = 0, camera at +z looking toward -z, painted canvas textures + Lambert volumes + motivated light pools.
 *   liceo_aula      Italian liceo classroom: dado-painted walls, lavagna + chalk tray, carta d'Italia, wall clock, bright window wall with blinds + radiator, wooden desks
 *   liceo_corridor  Italian liceo corridor: terrazzo floor, classroom doors with wired-glass lites, bacheca, radiator, exit sign, window wall, vending machines + stairwell door at the end (NO locker wall)
 *   camera_nico     modest teenager bedroom at night: bed, desk lamp, shelf, curtains + street-lamp window, hall light spill, backpack on the chair
 *   bagno_nico      small domestic bathroom: tiles, vanity + basin + tap, towel rail, frosted window, vanity practical (the camera IS the mirror, see recipes)
 *   casa_party      Matteo's flat: living room + open kitchen, sofa, coffee table with cups, pendants, table lamp, speaker, balcony door with city lights, coats at the entry
 * The same geometry is reused for the first and the final party (only blocking, grade and extras change).
 */
import React from 'react';
import * as THREE from 'three';
import {Dust, Shaft} from '../fx';
import {canvasTex, checkerTex, chalkTex, paintTex, windowTex} from '../textures';
import {useStage} from '../stageCtx';
import {Bx, Pl, Cy, Sp, Gl, Bulb} from './italy2';

type V = [number, number, number];
const FLOOR: V = [-Math.PI / 2, 0, 0];
const CEIL: V = [Math.PI / 2, 0, 0];

/** floor + ceiling + back wall + two side walls (the wall behind the camera is left open: the camera never turns around) */
const Shell: React.FC<{x: [number, number]; z: [number, number]; h: number; wall?: string; wallMap?: THREE.Texture; side?: string; floor?: string; floorMap?: THREE.Texture; ceil?: string}> = ({x, z, h, wall = '#b8b4c4', wallMap, side, floor = '#7a7488', floorMap, ceil = '#d8d6e2'}) => {
  const w = x[1] - x[0], d = z[1] - z[0], cx = (x[0] + x[1]) / 2, cz = (z[0] + z[1]) / 2;
  return (
    <group>
      <Pl p={[cx, 0, cz]} s={[w, d]} rot={FLOOR} c={floor} map={floorMap} />
      <Pl p={[cx, h, cz]} s={[w, d]} rot={CEIL} c={ceil} />
      <Pl p={[cx, h / 2, z[0]]} s={[w, h]} c={wall} map={wallMap} />
      <Pl p={[x[0], h / 2, cz]} s={[d, h]} rot={[0, Math.PI / 2, 0]} c={side ?? wall} />
      <Pl p={[x[1], h / 2, cz]} s={[d, h]} rot={[0, -Math.PI / 2, 0]} c={side ?? wall} />
    </group>
  );
};

const Desk: React.FC<{p: V; ry?: number; chair?: boolean}> = ({p, ry = 0, chair = true}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Bx p={[0, 0.74, 0]} s={[1.1, 0.04, 0.6]} c="#c9a56e" />
    <Bx p={[0, 0.715, 0]} s={[1.12, 0.012, 0.62]} c="#8a6a3e" />
    {[[-0.5, -0.26], [0.5, -0.26], [-0.5, 0.26], [0.5, 0.26]].map(([x, z], i) => <Cy key={i} p={[x, 0.36, z]} r={[0.013, 0.013]} h={0.72} c="#5a5e6a" seg={6} />)}
    {chair && (
      <group position={[0, 0, 0.62]}>
        <Bx p={[0, 0.45, 0]} s={[0.42, 0.04, 0.4]} c="#6a7fb0" />
        <Bx p={[0, 0.72, 0.19]} s={[0.4, 0.26, 0.03]} c="#6a7fb0" />
        {[[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]].map(([x, z], i) => <Cy key={i} p={[x, 0.22, z]} r={[0.012, 0.012]} h={0.44} c="#4a4e5a" seg={6} />)}
      </group>
    )}
  </group>
);

const Phone: React.FC<{p: V; rot?: V; glow?: string}> = ({p, rot, glow = '#9ad0ff'}) => (
  <group position={p} rotation={rot}>
    <Bx p={[0, 0, 0]} s={[0.07, 0.008, 0.145]} c="#101018" />
    <mesh position={[0, 0.005, 0]} rotation={FLOOR}><planeGeometry args={[0.062, 0.13]} /><meshBasicMaterial color={new THREE.Color(glow).multiplyScalar(1.6)} toneMapped={false} /></mesh>
  </group>
);

/* ===================================================== LICEO · AULA ===================================================== */
export const LiceoAula: React.FC = () => {
  const wall = paintTex('aula-wall', '#c3c8c0', 0.06);
  const dado = paintTex('aula-dado', '#7d8a86', 0.07);
  const floor = canvasTex('aula-floor', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9a9588'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { ctx.fillStyle = (x + y) % 2 ? '#a39e90' : '#928d80'; ctx.fillRect(x * 64 + 1, y * 64 + 1, 62, 62); }
    for (let i = 0; i < 700; i++) { ctx.fillStyle = `rgba(${60 + Math.random() * 90},${60 + Math.random() * 90},${60 + Math.random() * 90},0.25)`; ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
  }, {srgb: true});
  floor.wrapS = floor.wrapT = THREE.RepeatWrapping; floor.repeat.set(5, 5);
  const board = chalkTex('aula-board', ['Il Risorgimento', '1848 · 1861', 'Compiti: pag. 112'], 'bold 46px "Trebuchet MS", sans-serif');
  const italia = canvasTex('aula-italia', 256, 320, (ctx, w, h) => {
    ctx.fillStyle = '#e8dcb8'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7aa56a'; ctx.strokeStyle = '#3a4a3a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(80, 20); ctx.lineTo(150, 30); ctx.lineTo(190, 70); ctx.lineTo(150, 110); ctx.lineTo(170, 160); ctx.lineTo(210, 210); ctx.lineTo(236, 250); ctx.lineTo(212, 262); ctx.lineTo(170, 224); ctx.lineTo(140, 180); ctx.lineTo(120, 130); ctx.lineTo(100, 110); ctx.lineTo(70, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(94, 250); ctx.lineTo(130, 245); ctx.lineTo(120, 285); ctx.lineTo(98, 280); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4a5a8a'; ctx.fillRect(0, 0, w, 10); ctx.fillRect(0, h - 10, w, 10);
  }, {srgb: true});
  const clock = canvasTex('aula-clock', 128, 128, (ctx) => {
    ctx.fillStyle = '#f2efe8'; ctx.beginPath(); ctx.arc(64, 64, 60, 0, 7); ctx.fill(); ctx.strokeStyle = '#1c1c28'; ctx.lineWidth = 6; ctx.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(64 + Math.sin(a) * 50, 64 - Math.cos(a) * 50); ctx.lineTo(64 + Math.sin(a) * 57, 64 - Math.cos(a) * 57); ctx.lineWidth = 3; ctx.stroke(); }
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(64 + 28, 64 - 14); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(64 - 6, 64 - 44); ctx.stroke();
  }, {srgb: true});
  const blinds = canvasTex('aula-blinds', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e8efff'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < 120; y += 10) { ctx.fillStyle = '#c9cfd8'; ctx.fillRect(0, y, w, 8); ctx.fillStyle = '#9ea6b4'; ctx.fillRect(0, y + 8, w, 2); }
  }, {srgb: true});
  const win = windowTex('aula-win', 3, 1, '#eaf0ff', '#c8d4f0');
  return (
    <group>
      <hemisphereLight args={['#dfe6f4', '#4a4a62', 1.0]} />
      {/* key = the window wall (cool daylight from +x); fill = weak ceiling panels */}
      <directionalLight position={[7, 4.5, 1]} color="#f2efe6" intensity={1.5} />
      <pointLight position={[0, 3.1, -1]} color="#e8f0ff" intensity={9} distance={11} decay={2} />
      <pointLight position={[-3.5, 3.0, -3.5]} color="#e8f0ff" intensity={6} distance={9} decay={2} />
      <Shell x={[-5.4, 5.4]} z={[-6, 6]} h={3.4} wall="#c3c8c0" wallMap={wall} side="#b8bdb6" floor="#9a9588" floorMap={floor} ceil="#d6d8de" />
      <Bx p={[0, 0.55, -5.96]} s={[10.8, 1.1, 0.06]} c="#7d8a86" map={dado} />
      <Bx p={[-5.36, 0.55, 0]} s={[0.06, 1.1, 12]} c="#7d8a86" />
      {/* lavagna */}
      <Bx p={[-1.0, 1.75, -5.93]} s={[3.8, 1.25, 0.05]} c="#26332f" map={board} />
      <Bx p={[-1.0, 1.1, -5.9]} s={[3.8, 0.05, 0.1]} c="#7a6a52" />
      <Bx p={[-1.0, 2.44, -5.92]} s={[3.9, 0.07, 0.06]} c="#7a6a52" />
      <Pl p={[-4.0, 1.9, -5.93]} s={[1.0, 1.25]} c="#ffffff" map={italia} />
      <Pl p={[3.1, 2.75, -5.93]} s={[0.5, 0.5]} c="#ffffff" map={clock} />
      {/* cattedra */}
      <Desk p={[-1.0, 0, -4.7]} chair={false} />
      <Bx p={[-1.0, 0.4, -4.7]} s={[1.0, 0.7, 0.5]} c="#7a5a3a" />
      {/* window wall (key) with half-lowered blinds + radiator */}
      <Pl p={[5.34, 2.05, -0.5]} s={[11.4, 1.7]} rot={[0, -Math.PI / 2, 0]} map={win} unlit mul={1.3} />
      <Pl p={[5.32, 2.55, -0.5]} s={[11.4, 0.7]} rot={[0, -Math.PI / 2, 0]} map={blinds} unlit mul={0.95} />
      {[-4.7, -1.6, 1.4, 4.4].map((z) => <Bx key={z} p={[5.3, 2.05, z]} s={[0.06, 1.8, 0.08]} c="#9aa0ae" />)}
      <Bx p={[5.3, 1.18, -0.5]} s={[0.06, 0.06, 11.4]} c="#c8c8c8" />
      <Bx p={[5.2, 0.42, -2.0]} s={[0.14, 0.55, 2.4]} c="#e8e4dc" />
      {Array.from({length: 11}, (_, i) => <Bx key={i} p={[5.12, 0.42, -3.1 + i * 0.22]} s={[0.04, 0.5, 0.02]} c="#b8b4ac" />)}
      {/* left wall: door + coat hooks + corkboard */}
      <Bx p={[-5.33, 1.05, 3.2]} s={[0.08, 2.1, 1.0]} c="#8a6a48" />
      <Bx p={[-5.28, 1.4, 3.2]} s={[0.04, 0.5, 0.25]} c="#9ab0b8" unlit mul={0.6} />
      <Bx p={[-5.32, 1.8, -2.4]} s={[0.05, 0.8, 1.4]} c="#b08a5a" />
      {[0, 1, 2, 3].map((i) => <Bx key={i} p={[-5.28, 1.85 + (i % 2) * 0.2, -2.8 + i * 0.35]} s={[0.02, 0.2, 0.18]} c={['#e8e0c8', '#d9c07a', '#c9d6e8', '#e8c8c8'][i]} />)}
      {[0.4, 1.0, 1.6].map((z, i) => <Bx key={z} p={[-5.2, 1.5 - (i % 2) * 0.1, z]} s={[0.1, 0.5, 0.3]} c={['#3a4a6a', '#6a3a3a', '#4a5a4a'][i]} />)}
      {/* desks: the principals' desks sit at the staging marks (x -0.55, z -0.35 / x 1.05, z -0.7) */}
      <Desk p={[-0.7, 0, -1.22]} />
      <Desk p={[0.9, 0, -1.62]} />
      <Desk p={[-3.2, 0, -2.6]} ry={0.15} />
      <Desk p={[3.0, 0, -3.1]} ry={-0.1} />
      <Desk p={[-2.0, 0, -3.5]} />
      <Desk p={[2.0, 0, -4.2]} />
      {/* pencil case + notebook + backpack at the principal's desk */}
      <Bx p={[-0.85, 0.77, -1.2]} s={[0.22, 0.03, 0.3]} c="#e8e0c8" rot={[0, 0.2, 0]} />
      <Bx p={[-0.5, 0.78, -1.3]} s={[0.2, 0.04, 0.07]} c="#c4443f" />
      <Bx p={[-1.3, 0.25, -0.5]} s={[0.32, 0.45, 0.16]} c="#3f7480" />
      {/* ceiling panels */}
      {[[-2.5, -3.5], [2.5, -3.5], [-2.5, 0.5], [2.5, 0.5]].map(([x, z], i) => <Bx key={i} p={[x, 3.38, z]} s={[1.6, 0.03, 0.4]} c="#eef2ff" unlit mul={1.15} />)}
      <Shaft from={[5.2, 3.0, -0.5]} to={[1.0, 0.0, -0.8]} r0={0.5} r1={1.8} opacity={0.1} color="#e8f0ff" />
      <Dust box={[-4, 4, 0.4, 3, -5, 3]} count={70} size={0.03} vel={[-0.01, 0.012, 0]} seed={61} color="#f4f0e0" opacity={0.6} />
    </group>
  );
};

/* ===================================================== LICEO · CORRIDOIO ===================================================== */
export const LiceoCorridor: React.FC = () => {
  const {t} = useStage();
  const terrazzo = canvasTex('corr-terrazzo', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#a7a2a0'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) { const c = 70 + Math.random() * 130; ctx.fillStyle = `rgba(${c},${c - 8},${c - 14},0.5)`; ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 0, 7); ctx.fill(); }
    ctx.strokeStyle = 'rgba(40,40,50,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(0, 0, w, h);
  }, {srgb: true});
  terrazzo.wrapS = terrazzo.wrapT = THREE.RepeatWrapping; terrazzo.repeat.set(5, 9);
  const wall = paintTex('corr-wall', '#c9c6c2', 0.06);
  const win = windowTex('corr-win', 5, 1, '#dfe8ff', '#b4c4ec');
  const bacheca = canvasTex('corr-bacheca', 256, 160, (ctx, w, h) => {
    ctx.fillStyle = '#b3865a'; ctx.fillRect(0, 0, w, h);
    const cs = ['#f2efe6', '#e8d27a', '#c9dff2', '#f2c9c9', '#d6ecd0'];
    for (let i = 0; i < 9; i++) { ctx.fillStyle = cs[i % 5]; ctx.fillRect(14 + (i % 4) * 60 + (i * 7) % 9, 14 + Math.floor(i / 4) * 52, 46, 42); ctx.fillStyle = 'rgba(60,60,80,0.5)'; for (let k = 0; k < 4; k++) ctx.fillRect(20 + (i % 4) * 60, 22 + Math.floor(i / 4) * 52 + k * 8, 30, 2); }
  }, {srgb: true});
  const exitSign = canvasTex('corr-exit', 128, 64, (ctx, w, h) => {
    ctx.fillStyle = '#1f8a4a'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#f4f4f4'; ctx.font = 'bold 22px sans-serif'; ctx.fillText('USCITA', 10, 40); ctx.beginPath(); ctx.arc(100, 20, 6, 0, 7); ctx.fill(); ctx.fillRect(96, 26, 8, 18);
  }, {srgb: true});
  const doorZ = [-1.4, -4.6];
  const lamps = [-1.2, -4.8, -8.0];
  const flicker = 1 + Math.sin(t * 41) * 0.012;
  return (
    <group>
      <hemisphereLight args={['#cfd8ee', '#4a4c62', 0.95]} />
      {/* key = daylight through the window wall (right, cool); fill = ceiling LED panels */}
      <directionalLight position={[8, 4.5, -1]} color="#eef0f6" intensity={1.35} />
      {lamps.map((z) => <pointLight key={z} position={[0, 3.0, z]} color="#eaf0ff" intensity={9 * flicker} distance={9} decay={2} />)}
      <Shell x={[-4.2, 4.2]} z={[-9, 7]} h={3.4} wall="#c9c6c2" wallMap={wall} side="#c0bdb8" floor="#a7a2a0" floorMap={terrazzo} ceil="#dcdde6" />
      <Bx p={[0, 0.55, -8.96]} s={[8.4, 1.1, 0.06]} c="#7a8688" />
      <Bx p={[-4.16, 0.55, -1]} s={[0.06, 1.1, 16]} c="#7a8688" />
      <Bx p={[4.16, 0.55, -1]} s={[0.06, 1.1, 16]} c="#7a8688" />
      {/* left wall: classroom doors with wired-glass lites, number plates, bacheca, extinguisher */}
      {doorZ.map((z) => (
        <group key={z}>
          <Bx p={[-4.12, 1.1, z]} s={[0.1, 2.2, 1.05]} c="#8a6038" />
          <Bx p={[-4.06, 1.55, z]} s={[0.04, 0.8, 0.28]} c="#aac4c8" unlit mul={0.55} />
          <Bx p={[-4.06, 2.35, z]} s={[0.03, 0.16, 0.34]} c="#2a4a8a" />
          <Bx p={[-4.04, 1.02, z + 0.4]} s={[0.04, 0.04, 0.12]} c="#c8c8c8" />
        </group>
      ))}
      <Pl p={[-4.1, 1.7, -3.0]} s={[1.2, 0.75]} rot={[0, Math.PI / 2, 0]} map={bacheca} />
      <Bx p={[-4.08, 0.7, 1.6]} s={[0.12, 0.45, 0.2]} c="#c4332f" />
      <Bx p={[-4.12, 0.42, 4.2]} s={[0.14, 0.55, 1.2]} c="#e6e2d8" />
      <Bx p={[-3.5, 0.28, 3.0]} s={[0.4, 0.5, 1.6]} c="#8a5a3a" />
      {/* right wall: tall windows (cool daylight key), radiators */}
      <Pl p={[4.14, 1.85, -1.2]} s={[14, 1.9]} rot={[0, -Math.PI / 2, 0]} map={win} unlit mul={1.25} />
      {[-7.4, -4.4, -1.4, 1.6, 4.6].map((z) => <Bx key={z} p={[4.1, 1.85, z]} s={[0.07, 2.0, 0.1]} c="#8a90a0" />)}
      {[-6, -2.5, 1.5, 5].map((z) => <Bx key={z} p={[4.0, 0.45, z]} s={[0.12, 0.55, 1.6]} c="#e8e4dc" />)}
      {/* end wall: vending machines (macchinette), stair door with exit sign */}
      <Bx p={[-1.5, 0.95, -8.6]} s={[0.95, 1.9, 0.7]} c="#2a4a8a" />
      <Bx p={[-1.5, 1.2, -8.24]} s={[0.7, 1.0, 0.03]} c="#bfe0f0" unlit mul={0.9} />
      <Bx p={[-1.5, 0.55, -8.24]} s={[0.5, 0.18, 0.03]} c="#0a0a12" />
      <Bx p={[-0.4, 0.95, -8.6]} s={[0.95, 1.9, 0.7]} c="#a83a3a" />
      <Bx p={[-0.4, 1.2, -8.24]} s={[0.7, 1.0, 0.03]} c="#f0d8b0" unlit mul={0.85} />
      <Bx p={[-0.4, 0.55, -8.24]} s={[0.5, 0.18, 0.03]} c="#0a0a12" />
      <Bx p={[2.4, 1.1, -8.94]} s={[1.3, 2.2, 0.08]} c="#6a4a30" />
      <Bx p={[2.4, 1.6, -8.88]} s={[0.9, 0.6, 0.03]} c="#9ab4c0" unlit mul={0.55} />
      <Pl p={[2.4, 2.65, -8.9]} s={[0.6, 0.3]} map={exitSign} unlit mul={1.4} />
      <Bx p={[-3.2, 0.25, -8.4]} s={[0.4, 0.5, 0.4]} c="#7a7a7a" />
      {/* ceiling LED panels */}
      {lamps.map((z) => <Bx key={z} p={[0, 3.38, z]} s={[0.5, 0.03, 1.4]} c="#f0f4ff" unlit mul={1.18} />)}
      <Dust box={[-3, 3, 0.5, 3, -8, 5]} count={60} size={0.028} vel={[-0.008, 0.01, 0]} seed={71} color="#f4f0e0" opacity={0.5} />
    </group>
  );
};

/* ===================================================== CAMERA DI NICO (night) ===================================================== */
export const CameraNico: React.FC = () => {
  const {t} = useStage();
  const wall = paintTex('cn-wall', '#5b5a78', 0.07);
  const floor = canvasTex('cn-floor', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6d5a4a'; ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < 8; x++) { ctx.fillStyle = x % 2 ? '#74604e' : '#68554a'; ctx.fillRect(x * 32, 0, 31, h); }
    for (let i = 0; i < 260; i++) { ctx.fillStyle = 'rgba(30,20,10,0.12)'; ctx.fillRect(Math.random() * w, Math.random() * h, 22, 1); }
  }, {srgb: true});
  floor.wrapS = floor.wrapT = THREE.RepeatWrapping; floor.repeat.set(3, 3);
  const poster = canvasTex('cn-poster', 128, 176, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a2f68'); g.addColorStop(1, '#c4663a'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#16183a'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(40, 90); ctx.lineTo(70, 120); ctx.lineTo(100, 70); ctx.lineTo(w, h); ctx.fill();
    ctx.fillStyle = '#f2e6c8'; ctx.beginPath(); ctx.arc(92, 40, 14, 0, 7); ctx.fill();
  }, {srgb: true});
  const books = canvasTex('cn-books', 128, 32, (ctx, w, h) => {
    const cs = ['#a84a3a', '#3a6a8a', '#d9b04a', '#5a7a4a', '#7a4a8a', '#c9c0b0'];
    let x = 2; for (let i = 0; i < 16; i++) { const bw = 5 + (i * 7) % 5; ctx.fillStyle = cs[i % 6]; ctx.fillRect(x, 2 + (i % 3), bw, h - 4 - (i % 3)); x += bw + 1; }
  }, {srgb: true});
  const pulse = 1 + Math.sin(t * 2.2) * 0.03;
  return (
    <group>
      <hemisphereLight args={['#6a78b8', '#2a2438', 0.8]} />
      {/* cool street-lamp / moon key through the window (back); weak warm hall spill from the door; the phone is the local key */}
      <directionalLight position={[-5, 3.5, -2]} color="#8aa0e8" intensity={0.8} />
      <pointLight position={[1.4, 1.5, -0.2]} color="#a8d2ff" intensity={5 * pulse} distance={4.5} decay={2} />
      <pointLight position={[-2.2, 1.3, -3.6]} color="#ffbe78" intensity={4.2} distance={5} decay={2} />
      <pointLight position={[2.9, 2.2, 3.4]} color="#ffb070" intensity={3} distance={6} decay={2} />
      <Shell x={[-3.4, 3.4]} z={[-4.6, 4.8]} h={2.8} wall="#5b5a78" wallMap={wall} floor="#6d5a4a" floorMap={floor} ceil="#8a86a2" />
      {/* bed (headboard on the right wall); Nico sits on its edge */}
      <Bx p={[1.7, 0.2, -1.2]} s={[3.1, 0.4, 2.0]} c="#4a4458" />
      <Bx p={[1.7, 0.46, -1.2]} s={[3.0, 0.2, 1.9]} c="#7a82b4" />
      <Bx p={[3.2, 0.7, -1.2]} s={[0.12, 1.0, 2.1]} c="#5a4636" />
      <Bx p={[2.8, 0.66, -0.7]} s={[0.5, 0.14, 0.9]} c="#cfd0e6" rot={[0, 0.1, 0]} />
      <Bx p={[1.2, 0.58, -2.0]} s={[1.6, 0.1, 0.9]} c="#5a5c92" rot={[0, 0.1, 0]} />
      <Phone p={[0.5, 0.58, -0.4]} rot={[0, 0.5, 0.05]} />
      {/* desk + chair + lamp + backpack + laptop */}
      <Bx p={[-2.4, 0.74, -3.9]} s={[1.7, 0.05, 0.75]} c="#9a7a56" />
      <Bx p={[-3.2, 0.36, -3.9]} s={[0.06, 0.72, 0.7]} c="#7a5c3e" />
      <Bx p={[-1.7, 0.36, -3.9]} s={[0.06, 0.72, 0.7]} c="#7a5c3e" />
      <Bx p={[-2.4, 0.46, -3.2]} s={[0.46, 0.05, 0.44]} c="#2f3a5a" />
      <Bx p={[-2.4, 0.78, -2.98]} s={[0.46, 0.5, 0.05]} c="#2f3a5a" />
      <Bx p={[-2.3, 0.35, -3.1]} s={[0.34, 0.46, 0.18]} c="#3c6e7a" />
      <Bx p={[-2.9, 0.78, -3.9]} s={[0.4, 0.03, 0.28]} c="#c8cad6" />
      <Bx p={[-2.9, 0.98, -4.1]} s={[0.4, 0.26, 0.015]} c="#1a1c2a" />
      <Cy p={[-1.95, 0.8, -4.0]} r={[0.02, 0.02]} h={0.12} c="#2a2a34" />
      <Cy p={[-1.95, 1.08, -3.95]} r={[0.02, 0.02]} h={0.5} c="#2a2a34" rot={[0.3, 0, 0]} />
      <Cy p={[-1.95, 1.3, -3.8]} r={[0.05, 0.13]} h={0.14} c="#e8a84a" rot={[0.5, 0, 0]} />
      <Gl p={[-1.95, 1.15, -3.7]} s={1.3} c={[255, 190, 120]} />
      {/* shelf + books, wardrobe, poster, window with curtains */}
      <Bx p={[-3.3, 1.7, -2.2]} s={[0.25, 0.04, 1.4]} c="#7a5c3e" />
      <Pl p={[-3.17, 1.82, -2.2]} s={[1.3, 0.34]} rot={[0, Math.PI / 2, 0]} map={books} />
      <Bx p={[-3.2, 1.0, 0.6]} s={[0.55, 2.0, 1.2]} c="#6a5a4e" />
      <Pl p={[0.4, 1.6, -4.57]} s={[0.6, 0.82]} map={poster} />
      <Pl p={[-0.2, 1.55, -4.58]} s={[1.1, 1.2]} c="#8aa0e8" unlit mul={0.85} />
      <Bx p={[-0.2, 1.55, -4.55]} s={[1.2, 0.05, 0.05]} c="#e8e8f0" />
      <Bx p={[-0.2, 0.95, -4.55]} s={[1.2, 0.05, 0.05]} c="#e8e8f0" />
      <Bx p={[-0.95, 1.5, -4.5]} s={[0.5, 1.5, 0.08]} c="#8a5a7a" />
      <Bx p={[0.55, 1.5, -4.5]} s={[0.5, 1.5, 0.08]} c="#8a5a7a" />
      {/* hall door ajar: warm spill strip on the floor */}
      <Bx p={[-3.36, 1.0, 2.6]} s={[0.06, 2.0, 0.9]} c="#7a5c3e" />
      <Pl p={[-2.4, 0.012, 2.8]} s={[1.4, 1.0]} rot={FLOOR} c="#ffbe78" unlit mul={0.28} />
    </group>
  );
};

/* ===================================================== BAGNO DI NICO ===================================================== */
export const BagnoNico: React.FC = () => {
  const tile = canvasTex('bn-tile', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c6d4da'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const v = ((x * 3 + y * 5) % 4) * 3; ctx.fillStyle = `rgb(${200 + v},${216 + v},${222 + v})`; ctx.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); }
  }, {srgb: true});
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(3, 2);
  const floor = checkerTex('bn-floor', '#5a6678', '#4c586a', 8); floor.wrapS = floor.wrapT = THREE.RepeatWrapping; floor.repeat.set(4, 6);
  return (
    <group>
      <hemisphereLight args={['#b8cdf0', '#3a4660', 1.0]} />
      {/* key = vanity practical above the mirror (cool white, from above/front); fill = frosted dawn window; only the lamp core blooms */}
      <pointLight position={[0, 2.25, 1.3]} color="#e2efff" intensity={14} distance={7} decay={2} />
      <pointLight position={[-2.0, 1.8, -1.2]} color="#9cb8f0" intensity={4} distance={5} decay={2} />
      <directionalLight position={[-3, 3, 4]} color="#d8e6ff" intensity={0.55} />
      <Shell x={[-2.3, 2.3]} z={[-3.2, 4.4]} h={2.7} wall="#c6d4da" wallMap={tile} floor="#5a6678" floorMap={floor} ceil="#dde4ec" />
      {/* the wall the mirror shows: door with towel hook, shower corner, laundry basket, cabinet */}
      <Bx p={[-0.9, 1.0, -3.12]} s={[0.9, 2.0, 0.08]} c="#d9d4c8" />
      <Bx p={[-0.55, 1.0, -3.06]} s={[0.04, 0.04, 0.1]} c="#b8b8b8" />
      <Bx p={[-1.25, 1.5, -3.04]} s={[0.22, 0.6, 0.04]} c="#3f8f9a" />
      <Bx p={[1.2, 1.0, -3.0]} s={[1.0, 2.0, 0.08]} c="#d2e4ec" unlit mul={0.6} />
      <Bx p={[1.7, 0.3, -2.4]} s={[0.5, 0.6, 0.4]} c="#a8895e" />
      <Bx p={[-1.9, 1.5, -2.6]} s={[0.3, 0.9, 0.5]} c="#d8d4cc" />
      {/* vanity in front of the (virtual) mirror plane: basin, tap, glass, toothbrush, vanity lamp */}
      <Bx p={[0, 0.82, 1.0]} s={[1.5, 0.12, 0.62]} c="#e8eef2" />
      <Bx p={[0, 0.38, 1.0]} s={[1.4, 0.76, 0.56]} c="#9aa4b0" />
      <Cy p={[0, 0.89, 1.02]} r={[0.26, 0.18]} h={0.1} c="#cfe0ea" seg={22} />
      <Cy p={[0, 1.0, 0.82]} r={[0.017, 0.017]} h={0.2} c="#d4d8dc" seg={8} />
      <Cy p={[0, 1.1, 0.9]} r={[0.014, 0.014]} h={0.16} c="#d4d8dc" seg={8} rot={[Math.PI / 2, 0, 0]} />
      <Cy p={[0.55, 0.93, 0.9]} r={[0.04, 0.035]} h={0.12} c="#bcd2e0" seg={10} />
      <Cy p={[0.57, 1.0, 0.9]} r={[0.008, 0.008]} h={0.2} c="#c84a8a" seg={6} rot={[0, 0, 0.2]} />
      <Bx p={[0, 2.3, 1.35]} s={[1.4, 0.07, 0.12]} c="#f4f8ff" unlit mul={1.6} />
      <Gl p={[0, 2.3, 1.3]} s={1.0} c={[200, 225, 255]} />
      {/* towel rail with towel (left wall) + frosted window with dawn light (right wall) */}
      <Bx p={[-2.25, 1.4, 0.2]} s={[0.04, 0.04, 0.8]} c="#c8c8c8" />
      <Bx p={[-2.22, 1.15, 0.2]} s={[0.04, 0.55, 0.6]} c="#d9a84a" />
      <Bx p={[2.26, 1.7, -0.4]} s={[0.04, 0.8, 0.7]} c="#a8c0e8" unlit mul={0.9} />
      <Dust box={[-1.5, 1.5, 0.8, 2.2, -2, 2]} count={30} size={0.022} vel={[0.004, 0.008, 0]} seed={81} color="#e8f0ff" opacity={0.45} />
    </group>
  );
};

/* ===================================================== CASA DI MATTEO (party) ===================================================== */
export const CasaParty: React.FC = () => {
  const {t} = useStage();
  const wall = paintTex('cp-wall', '#6a5a7a', 0.07);
  const floor = canvasTex('cp-floor', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#7a6252'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) { ctx.fillStyle = y % 2 ? '#836a58' : '#745c4c'; ctx.fillRect(0, y * 32, w, 31); }
    for (let i = 0; i < 200; i++) { ctx.fillStyle = 'rgba(30,20,10,0.1)'; ctx.fillRect(Math.random() * w, Math.random() * h, 40, 1); }
  }, {srgb: true});
  floor.wrapS = floor.wrapT = THREE.RepeatWrapping; floor.repeat.set(4, 3);
  const rug = canvasTex('cp-rug', 256, 192, (ctx, w, h) => {
    ctx.fillStyle = '#c4a98a'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = '#7a3a3a'; ctx.lineWidth = 8; ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = '#3a4a6a'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) ctx.strokeRect(30 + i * 8, 30 + i * 6, w - 60 - i * 16, h - 60 - i * 12);
  }, {srgb: true});
  const city = canvasTex('cp-city', 256, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#141a3c'); g.addColorStop(1, '#2a2450'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { ctx.fillStyle = Math.random() < 0.7 ? '#ffd27a' : '#9ad0ff'; ctx.fillRect(Math.random() * w, 40 + Math.random() * 80, 2, 2); }
    ctx.fillStyle = '#0c1028'; for (let i = 0; i < 9; i++) ctx.fillRect(i * 30, 70 + (i * 17) % 30, 26, 60);
  }, {srgb: true});
  const beat = 0.5 + 0.5 * Math.sin(t * 3.4);
  const hue = (Math.sin(t * 0.5) + 1) / 2;
  return (
    <group>
      <hemisphereLight args={['#6a5a9a', '#2a2036', 0.8]} />
      {/* amber pendants + table lamp = motivated keys; violet accent from the balcony side; cool fill from the window */}
      <pointLight position={[3.6, 2.4, -4.2]} color="#ffb870" intensity={14} distance={9} decay={2} />
      <pointLight position={[-1.6, 1.5, -6.3]} color="#ffb060" intensity={9} distance={8} decay={2} />
      <pointLight position={[0.2, 2.5, -0.6]} color="#ffc890" intensity={8} distance={9} decay={2} />
      <pointLight position={[-5.0, 2.0, 1.0]} color={new THREE.Color().setHSL(0.72 + hue * 0.1, 0.8, 0.5)} intensity={5 + beat * 2} distance={8} decay={2} />
      <directionalLight position={[-4, 3, 6]} color="#7a8ee8" intensity={0.45} />
      <Shell x={[-6, 6]} z={[-7, 6.5]} h={2.9} wall="#6a5a7a" wallMap={wall} floor="#7a6252" floorMap={floor} ceil="#8a7a98" />
      <Pl p={[0, 0.011, -1.1]} s={[4.2, 3.2]} rot={FLOOR} map={rug} />
      {/* balcony door with city lights + curtains */}
      <Pl p={[-2.6, 1.3, -6.96]} s={[2.0, 2.2]} map={city} unlit mul={0.95} />
      <Bx p={[-2.6, 1.3, -6.93]} s={[0.05, 2.2, 0.04]} c="#d8d2c6" />
      <Bx p={[-2.6, 2.4, -6.93]} s={[2.1, 0.05, 0.04]} c="#d8d2c6" />
      <Bx p={[-3.8, 1.25, -6.8]} s={[0.55, 2.4, 0.12]} c="#8a4a5a" />
      <Bx p={[-1.4, 1.25, -6.8]} s={[0.55, 2.4, 0.12]} c="#8a4a5a" />
      {/* sideboard with table lamp + speaker (LED breathing) + plant */}
      <Bx p={[0.6, 0.45, -6.7]} s={[2.6, 0.9, 0.5]} c="#6a4a38" />
      <Cy p={[-0.2, 1.0, -6.7]} r={[0.03, 0.08]} h={0.22} c="#d9c8a8" />
      <Cy p={[-0.2, 1.22, -6.7]} r={[0.1, 0.17]} h={0.2} c="#f2c27a" seg={18} />
      <Gl p={[-0.2, 1.22, -6.6]} s={1.5} c={[255, 190, 110]} />
      <Bx p={[1.2, 1.15, -6.7]} s={[0.32, 0.5, 0.28]} c="#1c1c26" />
      <Sp p={[1.2, 1.1, -6.55]} s={[0.025, 0.025, 0.01]} c={beat > 0.5 ? '#9affc8' : '#2a6a4a'} unlit />
      <Cy p={[2.0, 1.0, -6.7]} r={[0.16, 0.12]} h={0.25} c="#a8603a" />
      <Sp p={[2.0, 1.4, -6.7]} s={[0.3, 0.38, 0.3]} c="#3a6a4a" />
      {/* open kitchen (right): island, stools, pendants, fridge */}
      <Bx p={[4.2, 0.46, -4.6]} s={[2.6, 0.92, 0.9]} c="#d8d4cc" />
      <Bx p={[4.2, 0.95, -4.6]} s={[2.7, 0.05, 1.0]} c="#8a8a92" />
      {[3.4, 4.2, 5.0].map((x) => <Cy key={x} p={[x, 0.36, -3.9]} r={[0.17, 0.17]} h={0.05} c="#2a2a34" seg={14} />)}
      {[3.4, 4.2, 5.0].map((x) => <Cy key={'l' + x} p={[x, 0.18, -3.9]} r={[0.02, 0.02]} h={0.36} c="#8a8a92" seg={6} />)}
      {[3.5, 4.3, 5.1].map((x, i) => <Cy key={x} p={[x, 0.99, -4.6 + (i % 2) * 0.2]} r={[0.04, 0.032]} h={0.1} c={['#e8d8c8', '#c84a4a', '#e8d8c8'][i]} seg={10} />)}
      {[3.5, 4.7].map((x) => <group key={x}><Cy p={[x, 2.3, -4.6]} r={[0.01, 0.01]} h={1.2} c="#1c1c26" seg={4} /><Cy p={[x, 1.68, -4.6]} r={[0.06, 0.2]} h={0.22} c="#2a2a38" seg={16} /><Bulb p={[x, 1.58, -4.6]} s={0.07} glow={1.7} /></group>)}
      <Bx p={[5.6, 1.0, -6.0]} s={[0.8, 2.0, 0.75]} c="#cfd4d8" />
      {/* sofa + coffee table with cups (left) */}
      <Bx p={[-5.2, 0.28, -1.6]} s={[1.0, 0.56, 2.6]} c="#4a5a82" />
      <Bx p={[-5.62, 0.62, -1.6]} s={[0.26, 0.7, 2.6]} c="#434f78" />
      <Bx p={[-5.1, 0.6, -2.7]} s={[0.9, 0.14, 0.4]} c="#d9a84a" rot={[0, 0, 0.1]} />
      <Bx p={[-3.9, 0.22, -1.6]} s={[0.8, 0.04, 1.3]} c="#9a7a56" />
      <Bx p={[-3.9, 0.11, -1.6]} s={[0.7, 0.2, 1.2]} c="#6a5038" />
      {[-2.1, -1.5, -1.1].map((z, i) => <Cy key={z} p={[-3.9 + (i - 1) * 0.12, 0.3, z]} r={[0.04, 0.032]} h={0.1} c={['#c84a4a', '#e8d8c8', '#c84a4a'][i]} seg={10} />)}
      <Bx p={[-3.0, 0.34, 2.2]} s={[0.9, 0.68, 0.85]} c="#8a5a4a" rot={[0, 0.6, 0]} />
      {/* coat pile + coat rail at the entrance (right-front) */}
      <Bx p={[5.5, 0.24, 2.4]} s={[0.4, 0.48, 0.6]} c="#3a3f58" />
      <Bx p={[5.5, 0.55, 2.4]} s={[0.36, 0.2, 0.6]} c="#8a4a4a" rot={[0, 0, 0.2]} />
      <Bx p={[5.8, 1.5, 0.8]} s={[0.04, 0.04, 0.8]} c="#2a2a34" />
      {[0.5, 0.8, 1.1].map((z, i) => <Bx key={z} p={[5.7, 1.2, z]} s={[0.14, 0.6, 0.22]} c={['#2f3a5a', '#7a3a3a', '#3a5a4a'][i]} />)}
      {/* wall garland of warm bulbs + art */}
      {[-4.5, -3.2, -1.9, 2.5, 3.8, 5.0].map((x, i) => <Bulb key={x} p={[x, 2.45 - (i % 2) * 0.1, -6.9]} s={0.05} glow={1.0} />)}
      <Bx p={[-5.97, 1.7, -3.6]} s={[0.04, 0.9, 0.7]} c="#d8c8a8" />
      <Bx p={[-5.95, 1.7, -3.6]} s={[0.03, 0.7, 0.5]} c="#c4663a" />
      <Dust box={[-4, 4, 0.4, 2.6, -6, 3]} count={50} size={0.028} vel={[0.01, 0.012, 0]} seed={91} color="#ffe6c0" opacity={0.5} />
    </group>
  );
};
