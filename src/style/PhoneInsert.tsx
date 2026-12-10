import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT_DISPLAY} from './fonts';
import {FilmOverlay} from './Overlays';
import type {PhoneInsertSpec} from '../episode/types';

/**
 * v16 PHONE INSERT — a full-screen smartphone prop under perspective, with a fictional app ("VERSIONE", one icon, one CTA, one countdown)
 * and a generic social UI (no real brand, no real logo). All text is real CSS text (crisp at 1080p). Light stays LOCAL: a soft cool/warm pool
 * around the handset, the rest of the frame is dark bokeh — the phone never floods the room.
 */
const BG: Record<string, [string, string]> = {cool: ['#8a92ac', '#42465e'], warm: ['#9a7f8a', '#44343f'], alert: ['#a8707e', '#43282f']};
const ACC: Record<string, string> = {cool: '#7fd0ff', warm: '#ffc27a', alert: '#ff7a8e'};
const SANS = '"Helvetica Neue", Helvetica, Arial, sans-serif';

const bokeh = Array.from({length: 16}, (_, i) => ({x: (i * 137) % 100, y: (i * 61 + 13) % 100, r: 40 + ((i * 29) % 90), o: 0.05 + ((i * 7) % 6) / 70, c: i % 3 === 0 ? '#ffb870' : i % 3 === 1 ? '#8a7cff' : '#7fd0ff'}));

const Avatar: React.FC<{c: string; hair?: string; s?: number}> = ({c, hair = '#2b2332', s = 64}) => (
  <div style={{width: s, height: s, borderRadius: '50%', background: c, position: 'relative', overflow: 'hidden', flex: 'none'}}>
    <div style={{position: 'absolute', left: '22%', top: '34%', width: '56%', height: '66%', borderRadius: '50% 50% 40% 40%', background: '#e6c3a2'}} />
    <div style={{position: 'absolute', left: '18%', top: '22%', width: '64%', height: '30%', borderRadius: '60% 60% 20% 20%', background: hair}} />
  </div>
);

export const PhoneInsert: React.FC<{spec: PhoneInsertSpec; dur: number; overlay?: React.ReactNode; bar?: number}> = ({spec, dur, overlay, bar = 0.063}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const u = Math.min(1, t / Math.max(0.5, dur));
  const g = spec.glow ?? 'cool';
  const acc = ACC[g];
  const rotY = -16 + u * 9, rotX = 7 - u * 3, rotZ = -3 + u * 2.2, scale = 0.78 + u * 0.07;
  const line = (i: number) => interpolate(t, [0.25 + i * 0.32, 0.55 + i * 0.32], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const counter = spec.from != null && spec.to != null ? Math.round(interpolate(t, [0.3, Math.max(0.9, dur * 0.85)], [spec.from, spec.to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) : null;
  const scanY = spec.scan ? interpolate(t, [0.4, Math.max(1.2, dur * 0.7)], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : -10;
  const W = 500, H = 1010;

  const header = (title: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '34px 28px 14px'}}>
      <div style={{width: 46, height: 46, borderRadius: 14, background: `linear-gradient(135deg, ${acc}, #6a5cff)`, display: 'grid', placeItems: 'center', color: '#0a0a1a', fontSize: 28, fontWeight: 900}}>◇</div>
      <div style={{fontFamily: FONT_DISPLAY, fontSize: 30, letterSpacing: 3, color: '#f2f4ff'}}>{title}</div>
    </div>
  );

  let screen: React.ReactNode;
  if (spec.ui === 'chat') {
    const name = spec.lines[0]?.startsWith('#') ? spec.lines[0].slice(1) : 'Messaggi';
    const msgs = spec.lines[0]?.startsWith('#') ? spec.lines.slice(1) : spec.lines;
    screen = (
      <div style={{height: '100%', background: '#2c3358', fontFamily: SANS}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '38px 24px 16px', borderBottom: '1px solid #4a5388'}}>
          <Avatar c="#8e3a56" hair="#5a2e24" s={52} /><div style={{color: '#f2f4ff', fontSize: 30, fontWeight: 700}}>{name}</div>
        </div>
        <div style={{padding: '26px 22px', display: 'flex', flexDirection: 'column', gap: 18}}>
          {msgs.map((m, i) => {
            const out = m.startsWith('>');
            const txt = out ? m.slice(1).trim() : m;
            return (
              <div key={i} style={{alignSelf: out ? 'flex-end' : 'flex-start', maxWidth: '80%', padding: '16px 22px', borderRadius: 26, borderBottomRightRadius: out ? 8 : 26, borderBottomLeftRadius: out ? 26 : 8, background: out ? '#5b52e0' : '#4a5388', color: '#fff', fontSize: 31, lineHeight: 1.22, opacity: line(i), transform: `translateY(${(1 - line(i)) * 24}px)`}}>{txt}</div>
            );
          })}
        </div>
      </div>
    );
  } else if (spec.ui === 'followers') {
    screen = (
      <div style={{height: '100%', background: '#2c3358', fontFamily: SANS, color: '#fff'}}>
        <div style={{padding: '40px 28px 10px', display: 'flex', gap: 22, alignItems: 'center'}}>
          <Avatar c="#3f7480" s={110} />
          <div><div style={{fontSize: 34, fontWeight: 700}}>nico.marchetti</div><div style={{fontSize: 22, color: '#8a90b8'}}>4ªB · liceo</div></div>
        </div>
        <div style={{textAlign: 'center', padding: '40px 10px 10px'}}>
          <div style={{fontFamily: FONT_DISPLAY, fontSize: 130, color: acc, lineHeight: 1}}>{counter?.toLocaleString('it-IT') ?? ''}</div>
          <div style={{fontSize: 30, color: '#a8aed6', letterSpacing: 4}}>{spec.label ?? 'FOLLOWER'}</div>
        </div>
        <div style={{padding: '30px 26px', display: 'flex', flexDirection: 'column', gap: 16}}>
          {spec.lines.map((l, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: line(i), background: '#3c4577', borderRadius: 22, padding: '14px 18px', fontSize: 25}}>
              <Avatar c={['#8e3a56', '#4f9a8a', '#d9667a', '#6a58b8'][i % 4]} hair={['#5a2e24', '#1b1626', '#3a2318', '#2d2433'][i % 4]} s={52} />{l}
            </div>
          ))}
        </div>
      </div>
    );
  } else if (spec.ui === 'meme') {
    screen = (
      <div style={{height: '100%', background: '#2c3358', fontFamily: SANS, color: '#fff'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '38px 22px 12px'}}><Avatar c="#6a58b8" s={44} /><div style={{fontSize: 24, color: '#c9ccec'}}>pagina_del_liceo</div></div>
        <div style={{margin: '0 18px', borderRadius: 18, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#4a5388', height: 330, opacity: line(0)}}>
          {[{l: 'PRIMA', h: '#2b2332', k: 0}, {l: 'DOPO', h: '#2b2332', k: 1}].map((p) => (
            <div key={p.l} style={{position: 'relative', background: p.k ? 'linear-gradient(#5a6a9a,#2a3258)' : 'linear-gradient(#4a4a58,#262634)', display: 'grid', placeItems: 'end center'}}>
              <div style={{width: 150, height: 190, borderRadius: p.k ? '46% 46% 40% 40%' : '50% 50% 44% 44%', background: '#e6c3a2', position: 'relative', top: 10}}>
                <div style={{position: 'absolute', left: -6, right: -6, top: p.k ? -10 : -26, height: p.k ? 58 : 78, borderRadius: p.k ? '60% 60% 14% 14%' : '50% 50% 30% 30%', background: p.h}} />
                <div style={{position: 'absolute', left: 36, top: 84, width: 14, height: 14, borderRadius: '50%', background: '#1c1727'}} /><div style={{position: 'absolute', right: 36, top: 84, width: 14, height: 14, borderRadius: '50%', background: '#1c1727'}} />
                <div style={{position: 'absolute', left: 58, top: p.k ? 138 : 146, width: 34, height: p.k ? 14 : 4, borderRadius: p.k ? '0 0 20px 20px' : 4, background: '#8a4a4a'}} />
              </div>
              <div style={{position: 'absolute', top: 10, left: 0, right: 0, textAlign: 'center', fontSize: 22, letterSpacing: 4, color: '#dfe3ff'}}>{p.l}</div>
            </div>
          ))}
        </div>
        <div style={{padding: '22px 26px', fontFamily: FONT_DISPLAY, fontSize: 38, lineHeight: 1.1, opacity: line(1), color: acc}}>{spec.lines[0]}</div>
        <div style={{padding: '0 26px', fontSize: 24, color: '#a8aed6'}}>{spec.lines.slice(1).join(' · ')}</div>
      </div>
    );
  } else if (spec.ui === 'comments') {
    screen = (
      <div style={{height: '100%', background: '#2c3358', fontFamily: SANS, color: '#fff'}}>
        <div style={{padding: '40px 26px 14px', fontSize: 28, fontWeight: 700, borderBottom: '1px solid #4a5388'}}>Commenti</div>
        <div style={{padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 24}}>
          {spec.lines.map((l, i) => (
            <div key={i} style={{display: 'flex', gap: 16, alignItems: 'flex-start', opacity: line(i), transform: `translateY(${(1 - line(i)) * 20}px)`}}>
              <Avatar c={['#8e3a56', '#4f9a8a', '#d9667a', '#6a58b8', '#b0702f'][i % 5]} hair={['#5a2e24', '#1b1626', '#3a2318', '#2d2433', '#15121b'][i % 5]} s={56} />
              <div style={{background: '#3c4577', borderRadius: 22, padding: '14px 20px', fontSize: 29, lineHeight: 1.22}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    );
  } else if (spec.ui === 'ad') {
    screen = (
      <div style={{height: '100%', background: '#2c3358', fontFamily: SANS, color: '#fff'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '38px 22px 12px'}}><Avatar c="#3f4a8a" s={44} /><div><div style={{fontSize: 23, fontWeight: 700}}>{spec.handle ?? 'versione.app'}</div><div style={{fontSize: 17, color: '#8a90b8'}}>{spec.sub ?? 'Sponsorizzato'}</div></div></div>
        <div style={{height: 400, background: 'linear-gradient(160deg,#3a2f7a,#c4663a)', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: '50%', top: 70, width: 210, height: 270, marginLeft: -105, borderRadius: '46% 46% 42% 42%', background: '#e6c3a2', filter: 'saturate(0.9)'}}>
            <div style={{position: 'absolute', left: -8, right: -8, top: -18, height: 84, borderRadius: '50% 50% 16% 16%', background: '#1f1830'}} />
            <div style={{position: 'absolute', left: 50, top: 118, width: 18, height: 18, borderRadius: '50%', background: '#1c1727'}} /><div style={{position: 'absolute', right: 50, top: 118, width: 18, height: 18, borderRadius: '50%', background: '#1c1727'}} />
            <div style={{position: 'absolute', left: 82, top: 200, width: 46, height: 16, borderRadius: '0 0 30px 30px', background: '#8a4a4a'}} />
          </div>
        </div>
        <div style={{padding: '26px 26px 10px', fontFamily: FONT_DISPLAY, fontSize: 40, lineHeight: 1.1, opacity: line(0)}}>{spec.lines[0]}</div>
        {spec.cta === '' ? null : <div style={{margin: '16px 26px', padding: '18px 0', textAlign: 'center', borderRadius: 18, background: acc, color: '#0a0a1a', fontSize: 28, fontWeight: 800, opacity: line(1)}}>{spec.cta ?? spec.lines[1] ?? 'Scopri'}</div>}
        {spec.lines[2] ? <div style={{padding: '4px 30px', fontSize: 23, color: '#a8aed6', opacity: line(2)}}>{spec.lines[2]}</div> : null}
      </div>
    );
  } else {
    // 'card' = the fictional app
    screen = (
      <div style={{height: '100%', background: 'linear-gradient(#323a68,#252c52)', fontFamily: SANS, color: '#fff', position: 'relative', overflow: 'hidden'}}>
        {header('VERSIONE')}
        {spec.scan ? (
          <div style={{margin: '20px 40px', height: 330, borderRadius: 26, background: 'linear-gradient(#2a2f58,#323a68)', position: 'relative', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: '50%', bottom: -20, width: 190, height: 250, marginLeft: -95, borderRadius: '46% 46% 42% 42%', background: '#e6c3a2'}}>
              <div style={{position: 'absolute', left: -8, right: -8, top: -22, height: 90, borderRadius: '50% 50% 30% 30%', background: '#2b2332'}} />
              <div style={{position: 'absolute', left: 44, top: 108, width: 16, height: 16, borderRadius: '50%', background: '#1c1727'}} /><div style={{position: 'absolute', right: 44, top: 108, width: 16, height: 16, borderRadius: '50%', background: '#1c1727'}} />
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: `${scanY}%`, height: 4, background: acc, boxShadow: `0 0 22px ${acc}`}} />
          </div>
        ) : null}
        {spec.big ? <div style={{textAlign: 'center', padding: spec.scan ? '14px 10px' : '70px 10px 20px', fontFamily: FONT_DISPLAY, fontSize: spec.big.length > 9 ? 70 : 108, color: acc, lineHeight: 1.05, opacity: line(0)}}>{spec.big}</div> : null}
        <div style={{padding: '12px 36px', display: 'flex', flexDirection: 'column', gap: 18}}>
          {spec.lines.map((l, i) => <div key={i} style={{fontSize: spec.big ? 28 : 36, lineHeight: 1.2, color: i === 0 && !spec.big ? '#fff' : '#c9ccec', fontFamily: i === 0 && !spec.big ? FONT_DISPLAY : SANS, opacity: line(i + 1), transform: `translateY(${(1 - line(i + 1)) * 18}px)`, textAlign: spec.big ? 'center' : 'left'}}>{l}</div>)}
        </div>
        {spec.cta ? <div style={{position: 'absolute', left: 34, right: 34, bottom: 46, padding: '22px 0', textAlign: 'center', borderRadius: 22, background: acc, color: '#0a0a1a', fontSize: 31, fontWeight: 800, opacity: line(spec.lines.length + 1)}}>{spec.cta}</div> : null}
      </div>
    );
  }

  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 46%, ${BG[g][0]}, ${BG[g][1]} 72%)`, perspective: 1500, overflow: 'hidden'}}>
      {bokeh.map((b, i) => <div key={i} style={{position: 'absolute', left: `${b.x}%`, top: `${b.y}%`, width: b.r * 2, height: b.r * 2, marginLeft: -b.r, marginTop: -b.r, borderRadius: '50%', background: b.c, opacity: b.o, filter: 'blur(14px)', transform: `translateX(${Math.sin(t * 0.3 + i) * 10}px)`}} />)}
      <div style={{position: 'absolute', left: '50%', top: '50%', width: W, height: H, transform: `translate(-50%,-50%) rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scale})`, transformStyle: 'preserve-3d'}}>
        {/* contact shadow + body */}
        <div style={{position: 'absolute', inset: 0, borderRadius: 78, background: '#07070d', boxShadow: `0 70px 90px rgba(0,0,0,0.6), 0 0 0 3px #2a2c3e, 0 0 80px ${acc}33`}} />
        <div style={{position: 'absolute', inset: 14, borderRadius: 66, overflow: 'hidden', background: '#000'}}>
          {screen}
          {/* glass: one narrow specular streak (material, not decoration) */}
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, transparent 38%, rgba(255,255,255,0.07) 44%, transparent 50%)', pointerEvents: 'none'}} />
          <div style={{position: 'absolute', left: '50%', top: 14, width: 120, height: 30, marginLeft: -60, borderRadius: 20, background: '#05050a'}} />
        </div>
      </div>
      <FilmOverlay bar={bar} />
      {overlay}
    </AbsoluteFill>
  );
};

/** portrait "recorded video" viewfinder drawn over a 3-D shot (REC dot, running time, slight warm cast). Pillar-box: the world outside the phone is dark. */
export const VideoFrame: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const mm = Math.floor(t / 60), ss = Math.floor(t % 60);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: '30%', background: 'linear-gradient(90deg,rgba(10,8,18,0.62) 80%,rgba(10,8,18,0.3))', backdropFilter: 'blur(22px) brightness(0.8)'}} />
      <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: '30%', background: 'linear-gradient(270deg,rgba(10,8,18,0.62) 80%,rgba(10,8,18,0.3))', backdropFilter: 'blur(22px) brightness(0.8)'}} />
      <div style={{position: 'absolute', left: '30%', right: '30%', top: 0, bottom: 0, boxShadow: 'inset 0 0 120px rgba(0,0,0,0.45)', background: 'rgba(255,170,90,0.045)'}} />
      <div style={{position: 'absolute', left: '31.5%', top: 96, display: 'flex', alignItems: 'center', gap: 12, fontFamily: '"Helvetica Neue", Arial, sans-serif', fontSize: 28, color: '#fff', opacity: 0.88}}>
        <div style={{width: 18, height: 18, borderRadius: '50%', background: f % 30 < 18 ? '#ff3b4a' : 'transparent', border: '2px solid #ff3b4a'}} /> REC 0{mm}:{String(ss).padStart(2, '0')}
      </div>
      <div style={{position: 'absolute', right: '31.5%', top: 96, fontFamily: '"Helvetica Neue", Arial, sans-serif', fontSize: 26, color: '#fff', opacity: 0.8}}>▶ 1×</div>
    </AbsoluteFill>
  );
};
