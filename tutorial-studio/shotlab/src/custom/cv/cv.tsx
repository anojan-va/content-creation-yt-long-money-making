// "Riso Press" design system for video 5 (clone a viral style). Deliberately unlike video 1 (HyperFrames layouts),
// video 2 (Night Shift: letterbox, crimson), video 3 (Orbit Lab: blueprint grid, cyan/amber) and video 4 (Night File:
// dark case board, typewriter): a bright risograph print shop. Cream paper with grain, two inks that carry meaning
// everywhere (PINK = theirs / copied, BLUE = ours / original), a misregistered second ink layer that snaps into register
// as a line prints, rubber stamps, registration marks, and a "paper feed" between chapters (the next sheet rolls in).
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { EASE, ramp, mix } from '../../demos/_fixtures/Polish';
import wordsData from '../cv_words.json';

export { EASE, ramp, mix };
export const FPS = 30;
export const C = {
  paper: '#F3EEE3', paper2: '#E7E0D1', ink: '#1E1D26', blue: '#2E5BEA', pink: '#FF4D9D', yel: '#FFD447',
  mute: '#8B8679', faint: 'rgba(30,29,38,.12)', bed: '#18214F', pinkT: 'rgba(255,77,157,.32)', blueT: 'rgba(46,91,234,.18)',
};
export const F = { disp: 'CV Disp, sans-serif', mono: 'CV Mono, monospace' };
export const FontFaces: React.FC = () => (
  <style>{`
@font-face{font-family:'CV Disp';src:url(${staticFile('cv/Bricolage.ttf')});font-weight:200 800}
@font-face{font-family:'CV Mono';src:url(${staticFile('cv/FragmentMono.ttf')})}
`}</style>
);
export const cv = (f: string) => staticFile(`cv/${f}`);

// ── word cues (seconds on the master timeline)
type Wd = { w: string; s: number; e: number };
const WORDS: Wd[] = (wordsData as { words: Wd[] }).words;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '').replace(/'$/, '');
export const CUR = { t0: -1, t1: 1e9, name: '' };
export const cue = (word: string, after = 0): number => {
  const k = norm(word);
  const hit = WORDS.find((w) => w.s >= after - 0.05 && norm(w.w) === k);
  if (!hit) throw new Error(`cue not found: ${word} after ${after}`);
  if (hit.s > CUR.t1 + 0.5 || hit.s < CUR.t0 - 3) console.warn(`CUEWARN ${CUR.name} [${CUR.t0.toFixed(2)}-${CUR.t1.toFixed(2)}] '${word}' at ${hit.s}`);
  return hit.s;
};
// cue relative to this shot: the first match at or after the shot start
export const useShot = (t0: number) => {
  const f = useCurrentFrame();
  const at = (tAbs: number) => (tAbs - t0) * FPS;
  const p = (tAbs: number, dur = 0.45, ease = EASE.snappy) => ramp(f, at(tAbs), dur * FPS, ease);
  const w = (word: string, after = t0 - 0.3) => cue(word, after);
  return { f, at, p, w, t: f / FPS + t0 };
};
export type ShotP = { t0: number; t1: number };
export const hash = (i: number, k = 1) => { const x = Math.sin((i + 1) * 12.9898 * k + k * 78.233) * 43758.5453; return x - Math.floor(x); };

// ── the sheet: paper, grain, registration marks, a slow press drift (the paper is never perfectly still)
const Reg: React.FC<{ x: number; y: number; col?: string }> = ({ x, y, col = C.ink }) => (
  <svg width={44} height={44} style={{ position: 'absolute', left: x - 22, top: y - 22, opacity: 0.35 }}>
    <circle cx={22} cy={22} r={11} fill="none" stroke={col} strokeWidth={1.6} />
    <line x1={0} y1={22} x2={44} y2={22} stroke={col} strokeWidth={1.6} /><line x1={22} y1={0} x2={22} y2={44} stroke={col} strokeWidth={1.6} />
  </svg>
);
export const Sheet: React.FC<{ tone?: 'paper' | 'pink' | 'blue' | 'yel' | 'ink'; children?: React.ReactNode; marks?: boolean }> = ({ tone = 'paper', children, marks = true }) => {
  const f = useCurrentFrame();
  const bg = { paper: C.paper, pink: C.pink, blue: C.blue, yel: C.yel, ink: C.ink }[tone];
  const dx = Math.sin(f / 70) * 3, dy = Math.cos(f / 83) * 2;
  return (
    <AbsoluteFill style={{ background: bg, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translate(${dx}px,${dy}px)` }}>{children}</AbsoluteFill>
      <Img src={cv('grain.png')} style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, opacity: tone === 'paper' ? 0.55 : 0.4 }} />
      {marks && <><Reg x={40} y={40} col={tone === 'paper' ? C.ink : '#fff'} /><Reg x={1880} y={1040} col={tone === 'paper' ? C.ink : '#fff'} /></>}
    </AbsoluteFill>
  );
};
// halftone blob (CSS dots; decorative, sits behind content)
export const Halftone: React.FC<{ x: number; y: number; r: number; col?: string; step?: number; op?: number }> = ({ x, y, r, col = C.pink, step = 18, op = 0.5 }) => (
  <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', opacity: op,
    background: `radial-gradient(circle, ${col} 32%, transparent 34%) 0 0/${step}px ${step}px`,
    WebkitMaskImage: 'radial-gradient(circle, #000 35%, transparent 70%)', maskImage: 'radial-gradient(circle, #000 35%, transparent 70%)' }} />
);

// ── INK: a printed line. The second ink (pink) lands misregistered and snaps into register as the line prints.
export const Ink: React.FC<{ children: React.ReactNode; at: number; t0: number; size?: number; col?: string; under?: string; weight?: number;
  style?: React.CSSProperties; dx?: number; dy?: number; wide?: number }> = ({ children, at, t0, size = 120, col = C.blue, under = C.pink, weight = 800, style, dx = 5, dy = 4, wide = 100 }) => {
  const { p } = useShot(t0);
  const k = p(at, 0.5, EASE.snappy), reg = 1 - p(at + 0.05, 0.55, EASE.out);
  const base: React.CSSProperties = { fontFamily: F.disp, fontWeight: weight, fontSize: size, lineHeight: 0.98, letterSpacing: -size * 0.02, fontStretch: `${wide}%` };
  return (
    <div style={{ position: 'relative', opacity: k > 0 ? 1 : 0, transform: `translateY(${(1 - k) * size * 0.35}px)`, clipPath: `inset(-20% ${(1 - k) * 100}% -30% -5%)`, ...style }}>
      <div style={{ ...base, color: under, position: 'absolute', left: dx + reg * 26, top: dy + reg * 14, opacity: 0.9 }}>{children}</div>
      <div style={{ ...base, color: col, position: 'relative', mixBlendMode: 'multiply' }}>{children}</div>
    </div>
  );
};
// plain mono text block
export const Mono: React.FC<{ children: React.ReactNode; size?: number; col?: string; style?: React.CSSProperties }> = ({ children, size = 26, col = C.ink, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: size, color: col, lineHeight: 1.45, ...style }}>{children}</div>
);
// highlighter swipe behind inline text
export const Hi: React.FC<{ children: React.ReactNode; at: number; t0: number; col?: string; dur?: number }> = ({ children, at, t0, col = C.pinkT, dur = 0.35 }) => {
  const { p } = useShot(t0); const k = p(at, dur, EASE.out);
  return <span style={{ background: `linear-gradient(90deg, ${col} ${k * 100}%, transparent ${k * 100}%)`, padding: '0 3px', borderRadius: 3 }}>{children}</span>;
};
// rubber stamp
export const Stamp: React.FC<{ text: string; at: number; t0: number; x: number; y: number; rot?: number; col?: string; size?: number }> = ({ text, at, t0, x, y, rot = -8, col = C.pink, size = 64 }) => {
  const { p } = useShot(t0); const k = p(at, 0.22, EASE.out);
  if (k <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${mix(1.8, 1, k)})`, opacity: Math.min(1, k * 1.4),
      border: `${size * 0.09}px solid ${col}`, borderRadius: size * 0.16, padding: `${size * 0.12}px ${size * 0.34}px`, color: col, fontFamily: F.disp, fontWeight: 800,
      fontSize: size, letterSpacing: size * 0.04, whiteSpace: 'nowrap', mixBlendMode: 'multiply' }}>{text}</div>
  );
};
// small label chip
export const Chip: React.FC<{ children: React.ReactNode; at: number; t0: number; col?: string; fg?: string; size?: number; style?: React.CSSProperties }> = ({ children, at, t0, col = C.blue, fg = '#fff', size = 30, style }) => {
  const { p } = useShot(t0); const k = p(at, 0.35, EASE.snappy);
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: col, color: fg, fontFamily: F.mono, fontSize: size, padding: `${size * 0.28}px ${size * 0.6}px`,
      borderRadius: size * 0.3, opacity: k, transform: `translateY(${(1 - k) * 24}px) scale(${mix(0.9, 1, k)})`, whiteSpace: 'nowrap', ...style }}>{children}</div>
  );
};
// rolling number
export const Count: React.FC<{ to: number; at: number; t0: number; dur?: number; dec?: number; style?: React.CSSProperties; suffix?: string }> = ({ to, at, t0, dur = 1, dec = 0, style, suffix = '' }) => {
  const { p } = useShot(t0); const v = to * p(at, dur, EASE.out);
  return <span style={style}>{v.toFixed(dec)}{suffix}</span>;
};
// phone with a muted clip; credit label under it
export const Phone: React.FC<{ src: string; x: number; y: number; h: number; from?: number; at?: number; t0: number; credit?: string; tint?: string; rot?: number; still?: string }> = ({ src, x, y, h, from = 0, at, t0, credit, tint = C.ink, rot = 0, still }) => {
  const { p } = useShot(t0); const k = at == null ? 1 : p(at, 0.45, EASE.snappy);
  const w = h * 9 / 16;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `translateY(${(1 - k) * 60}px) rotate(${rot}deg)`, opacity: k }}>
      <div style={{ position: 'absolute', inset: -12, borderRadius: 38, background: tint, boxShadow: '10px 12px 0 rgba(30,29,38,.18)' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 28, overflow: 'hidden', background: '#000' }}>
        {still ? <Img src={cv(still)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <OffthreadVideo src={cv(src)} startFrom={Math.round(from * FPS)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
      </div>
      {credit && <div style={{ position: 'absolute', left: 0, right: 0, top: h + 26, textAlign: 'center', fontFamily: F.mono, fontSize: 22, color: C.ink, opacity: 0.75 }}>{credit}</div>}
    </div>
  );
};
// a printed card (paper on paper, offset ink shadow)
export const Card: React.FC<{ x: number; y: number; w: number; h?: number; at: number; t0: number; rot?: number; shadow?: string; bg?: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, at, t0, rot = 0, shadow = C.blue, bg = '#FBF8F1', children, style }) => {
  const { p } = useShot(t0); const k = p(at, 0.45, EASE.snappy);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, background: bg, borderRadius: 14, boxShadow: `${mix(0, 12, k)}px ${mix(0, 12, k)}px 0 ${shadow}`,
      transform: `translateY(${(1 - k) * 70}px) rotate(${rot * k}deg)`, opacity: Math.min(1, k * 1.6), padding: 34, boxSizing: 'border-box', overflow: 'hidden', ...style }}>{children}</div>
  );
};
// arrow drawn on (SVG)
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; t0: number; col?: string; w?: number; bend?: number }> = ({ x1, y1, x2, y2, at, t0, col = C.ink, w = 6, bend = 0 }) => {
  const { p } = useShot(t0); const k = p(at, 0.45, EASE.out);
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const d = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`; const L = Math.hypot(x2 - x1, y2 - y1) * 1.25;
  const ang = Math.atan2(y2 - my, x2 - mx);
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1920} height={1080}>
      <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
      {k > 0.95 && <path d={`M${x2},${y2} l${-26 * Math.cos(ang - 0.5)},${-26 * Math.sin(ang - 0.5)} M${x2},${y2} l${-26 * Math.cos(ang + 0.5)},${-26 * Math.sin(ang + 0.5)}`} stroke={col} strokeWidth={w} strokeLinecap="round" />}
    </svg>
  );
};
// the chapter plate (top left): which press plate we're on
export const Plate: React.FC<{ n: string; label: string }> = ({ n, label }) => (
  <div style={{ position: 'absolute', left: 84, top: 26, display: 'flex', alignItems: 'center', gap: 12, fontFamily: F.mono, fontSize: 20, letterSpacing: 3, color: C.ink,
    background: 'rgba(243,238,227,.92)', padding: '5px 16px 5px 6px', borderRadius: 6 }}>
    <span style={{ background: C.ink, color: C.paper, padding: '2px 9px', borderRadius: 4 }}>{n}</span>{label}
  </div>
);
// the hidden clue: a tiny pink dot on every shot that prints one of the reference's borrowed turn lines
export const Clue: React.FC<{ n: number }> = ({ n }) => {
  const f = useCurrentFrame(); const k = ramp(f, 4, 8, EASE.out);
  return (
    <div style={{ position: 'absolute', right: 70, bottom: 54, width: 18, height: 18, borderRadius: 9, background: C.pink, opacity: 0.85 * k, display: 'flex' }}>
      <span style={{ position: 'absolute', left: 26, top: -3, fontFamily: F.mono, fontSize: 16, color: C.pink, opacity: 0.0 }}>{n}</span>
    </div>
  );
};
// typed terminal (light theme: a printed terminal sheet)
export const Term: React.FC<{ x: number; y: number; w: number; h: number; t0: number; at: number; lines: { at: number; text: string; col?: string; cps?: number; pre?: string }[]; size?: number; title?: string }> = ({ x, y, w, h, t0, at, lines, size = 28, title = 'terminal' }) => {
  const { p, t } = useShot(t0); const k = p(at, 0.4, EASE.snappy);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, background: C.ink, borderRadius: 16, boxShadow: `14px 14px 0 ${C.pink}`, opacity: k, transform: `translateY(${(1 - k) * 50}px)`, overflow: 'hidden' }}>
      <div style={{ height: 46, background: '#2A2935', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px' }}>
        {[C.pink, C.yel, C.blue].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
        <span style={{ marginLeft: 12, fontFamily: F.mono, fontSize: 18, color: 'rgba(255,255,255,.5)' }}>{title}</span>
      </div>
      <div style={{ padding: '22px 30px', fontFamily: F.mono, fontSize: size, lineHeight: 1.5, color: '#E9E6DE', whiteSpace: 'pre-wrap' }}>
        {lines.map((l, i) => {
          if (t < l.at) return null;
          const n = Math.floor((t - l.at) * (l.cps ?? 60)); const s = l.text.slice(0, n);
          const typing = n < l.text.length;
          return <div key={i} style={{ color: l.col ?? '#E9E6DE' }}>{l.pre && <span style={{ color: C.pink }}>{l.pre}</span>}{s}{typing && <span style={{ background: '#E9E6DE' }}>&nbsp;</span>}</div>;
        })}
      </div>
    </div>
  );
};
// a cut timeline: ticks at given times across a width; ticks print in as the playhead passes
export const Ticks: React.FC<{ x: number; y: number; w: number; dur: number; cuts: number[]; t0: number; at: number; speed?: number; col?: string; h?: number; label?: string; hot?: number[] }> = ({ x, y, w, dur, cuts, t0, at, speed = 1, col = C.blue, h = 70, label, hot = [] }) => {
  const { t } = useShot(t0); const head = Math.max(0, (t - at) * speed);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: h / 2 - 2, height: 4, background: C.faint }} />
      {cuts.map((c, i) => {
        const on = c <= head; if (!on) return null; const age = head - c;
        return <div key={i} style={{ position: 'absolute', left: (c / dur) * w - 3, top: 0, width: 6, height: h, borderRadius: 3, background: hot.includes(i) ? C.pink : col, transform: `scaleY(${Math.min(1, 0.3 + age * 4)})` }} />;
      })}
      {head < dur && head > 0 && <div style={{ position: 'absolute', left: (head / dur) * w, top: -14, width: 2, height: h + 28, background: C.ink }} />}
      {label && <div style={{ position: 'absolute', left: 0, top: -44, fontFamily: F.mono, fontSize: 22, color: C.ink, opacity: 0.7, letterSpacing: 2 }}>{label}</div>}
    </div>
  );
};
