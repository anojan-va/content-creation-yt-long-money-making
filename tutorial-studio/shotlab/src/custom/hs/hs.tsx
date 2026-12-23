// "Night File" design system for video 4 (horror story animations). Deliberately unlike video 1 (HyperFrames layouts),
// video 2 (Night Shift: letterbox, Bebas/Playfair, crimson) and video 3 (Orbit Lab: blueprint grid, cyan/amber, step rail):
// a case board in the dark. Bone-paper evidence cards with tape, rust string between pins, a hand-held flashlight pool,
// typewriter (Special Elite) + DM Serif + Caveat handwriting, an amber-phosphor CRT, a REC timecode, and the "door crack"
// transition (a slit of warm light opening the next chapter), taken from the showcase story itself.
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { EASE, ramp, mix } from '../../demos/_fixtures/Polish';
import wordsData from '../hs_words.json';

export { EASE, ramp, mix };
export const FPS = 30;
export const C = {
  board: '#14110E', board2: '#1E1915', paper: '#E9E1CD', paper2: '#D9CFB6', manila: '#C9A96A', ink: '#1C1813', rust: '#B5452F',
  amber: '#FFB45C', moon: '#A9B8FF', bone: '#F3ECDD', mute: '#8C8272', dim: '#4A4237', crt: '#0B0906',
};
export const F = {
  serif: 'HS Serif, Georgia, serif', serifI: 'HS SerifI, Georgia, serif', type: 'HS Type, Courier New, monospace',
  hand: 'HS Hand, cursive', mono: 'HS Mono, monospace', sans: 'HS Sans, sans-serif',
};
export const FontFaces: React.FC = () => (
  <style>{`
@font-face{font-family:'HS Serif';src:url(${staticFile('hs/DMSerif.ttf')})}
@font-face{font-family:'HS SerifI';src:url(${staticFile('hs/DMSerifI.ttf')})}
@font-face{font-family:'HS Type';src:url(${staticFile('hs/SpecialElite.ttf')})}
@font-face{font-family:'HS Hand';src:url(${staticFile('hs/Caveat.ttf')})}
@font-face{font-family:'HS Mono';src:url(${staticFile('hs/PlexMono.ttf')})}
@font-face{font-family:'HS Sans';src:url(${staticFile('hs/PlexSans.ttf')})}
`}</style>
);

// ── word cues (seconds on the master timeline)
type Wd = { w: string; s: number; e: number };
const WORDS: Wd[] = (wordsData as { words: Wd[] }).words;
const norm = (s: string) => s.toLowerCase().replace(/neighbour/g, 'neighbor').replace(/[^a-z0-9$%:]/g, '');
export const CUR = { t0: -1, t1: 1e9, name: '' };
export const cue = (word: string, after = 0): number => {
  const k = norm(word);
  const hit = WORDS.find((w) => w.s >= after - 0.05 && norm(w.w) === k);
  if (!hit) throw new Error(`cue not found: ${word} after ${after}`);
  if (hit.s > CUR.t1 + 0.5 || hit.s < CUR.t0 - 3) console.warn(`CUEWARN ${CUR.name} [${CUR.t0.toFixed(2)}-${CUR.t1.toFixed(2)}] '${word}' at ${hit.s}`);
  return hit.s;
};
export const useShot = (t0: number) => {
  const f = useCurrentFrame();
  const at = (tAbs: number) => (tAbs - t0) * FPS;
  const p = (tAbs: number, dur = 0.5, ease = EASE.snappy) => ramp(f, at(tAbs), dur * FPS, ease);
  return { f, at, p, t: f / FPS + t0 };
};
export type ShotP = { t0: number; t1: number };
const hash = (i: number, k: number) => { const x = Math.sin((i + 1) * 12.9898 * k + k * 78.233) * 43758.5453; return x - Math.floor(x); };

// ── the board: dark cork, grain, a hand-held flashlight pool that drifts (and a little breath of flicker)
export const Board: React.FC<{ lx?: number; ly?: number; r?: number; warm?: number; children?: React.ReactNode }> = ({ lx = 960, ly = 520, r = 900, warm = 1, children }) => {
  const f = useCurrentFrame();
  const x = lx + Math.sin(f / 61) * 60 + Math.sin(f / 23) * 14, y = ly + Math.cos(f / 53) * 40 + Math.sin(f / 31) * 10;
  const fl = 0.93 + 0.07 * Math.sin(f / 4.3) * Math.sin(f / 9.1);
  return (
    <AbsoluteFill style={{ background: C.board, overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle ${r}px at ${x}px ${y}px, rgba(255,214,160,${0.2 * warm * fl}) 0%, rgba(255,190,120,${0.07 * warm}) 45%, rgba(0,0,0,0) 75%)` }} />
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('md/noise.png')})`, opacity: 0.16, backgroundSize: '512px', backgroundPosition: `${(f * 37) % 512}px ${(f * 53) % 512}px` }} />
      {children}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.72) 100%)', pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

// ── paper evidence card: drops onto the board, swings, settles; masking tape at the top
export const Paper: React.FC<{ x: number; y: number; w: number; h?: number; rot?: number; at: number; t0: number; tone?: string; tape?: boolean; pin?: boolean; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, rot = 0, at, t0, tone = C.paper, tape = true, pin = false, children, style }) => {
  const { f, at: A } = useShot(t0);
  const k = (f - A(at)) / FPS;
  if (k < 0) return null;
  const drop = ramp(f, A(at), 0.42 * FPS, EASE.snappy);
  const swing = Math.exp(-k * 5) * Math.sin(k * 15) * 5 * (1 - drop * 0.4);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `translateY(${mix(-90, 0, drop)}px) rotate(${rot + swing}deg) scale(${mix(1.08, 1, drop)})`, opacity: Math.min(1, k * 8), transformOrigin: '50% 0%' }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', background: `linear-gradient(170deg, ${tone}, ${C.paper2})`, boxShadow: '0 18px 40px rgba(0,0,0,.55), 0 2px 4px rgba(0,0,0,.4)', ...style }}>
        {children}
      </div>
      {tape && <div style={{ position: 'absolute', left: '50%', top: -16, width: 120, height: 34, marginLeft: -60, background: 'rgba(230,220,190,.55)', transform: `rotate(${(rot > 0 ? -1 : 1) * 3}deg)`, boxShadow: '0 1px 2px rgba(0,0,0,.2)' }} />}
      {pin && <div style={{ position: 'absolute', left: '50%', top: -8, width: 20, height: 20, marginLeft: -10, borderRadius: 10, background: `radial-gradient(circle at 35% 35%, #e86a50, ${C.rust} 60%, #5a1a10)`, boxShadow: '0 4px 6px rgba(0,0,0,.5)' }} />}
    </div>
  );
};

// ── polaroid: Paper with an image or a video clip and a handwritten caption
export const Polaroid: React.FC<{ x: number; y: number; w: number; rot?: number; at: number; t0: number; src: string; video?: { from: number }; cap?: string; capCol?: string; pin?: boolean }> = ({ x, y, w, rot = 0, at, t0, src, video, cap, capCol = C.ink, pin }) => {
  const ih = w * 0.5625 * 0.9;
  return (
    <Paper x={x} y={y} w={w} h={ih + w * 0.05 + (cap ? 64 : w * 0.05)} rot={rot} at={at} t0={t0} tape={!pin} pin={pin} tone={C.bone}>
      <div style={{ position: 'absolute', left: w * 0.05, top: w * 0.05, width: w * 0.9, height: ih, background: '#000', overflow: 'hidden' }}>
        {video ? <OffthreadVideo src={staticFile(src)} startFrom={Math.round(video.from * FPS)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
      </div>
      {cap && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 8, textAlign: 'center', fontFamily: F.hand, fontSize: 40, fontWeight: 700, color: capCol }}>{cap}</div>}
    </Paper>
  );
};

// ── typewriter text: characters appear from `at` at `cps`; a block caret while typing
export const Typed: React.FC<{ text: string; at: number; t0: number; cps?: number; style?: React.CSSProperties; caret?: boolean }> = ({ text, at, t0, cps = 38, style, caret = true }) => {
  const { f, at: A } = useShot(t0);
  const n = Math.max(0, Math.floor(((f - A(at)) / FPS) * cps));
  const shown = text.slice(0, n), typing = n > 0 && n < text.length;
  return <span style={{ whiteSpace: 'pre-wrap', ...style }}>{shown}{caret && (typing || (n >= text.length && Math.floor(f / 15) % 2 === 0 && n > 0)) ? <span style={{ opacity: 0.8 }}>▌</span> : null}</span>;
};

// ── handwriting: revealed by a left-to-right wipe, optional underline stroke
export const Scrawl: React.FC<{ text: string; x: number; y: number; at: number; t0: number; size?: number; col?: string; rot?: number; dur?: number; under?: boolean; style?: React.CSSProperties }> = ({ text, x, y, at, t0, size = 64, col = C.rust, rot = -3, dur = 0.7, under = false, style }) => {
  const { p } = useShot(t0);
  const q = p(at, dur, EASE.out), u = p(at + dur * 0.8, 0.35, EASE.out);
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, ...style }}>
      <div style={{ fontFamily: F.hand, fontWeight: 700, fontSize: size, color: col, whiteSpace: 'nowrap', clipPath: `inset(-20% ${100 - q * 100}% -20% -2%)`, lineHeight: 1 }}>{text}</div>
      {under && <svg width="100%" height="18" style={{ position: 'absolute', left: 0, bottom: -16, overflow: 'visible' }} viewBox="0 0 100 18" preserveAspectRatio="none"><path d="M2 10 C 30 4, 60 16, 98 7" stroke={col} strokeWidth={4} fill="none" vectorEffect="non-scaling-stroke" strokeDasharray={120} strokeDashoffset={120 * (1 - u)} pathLength={120} strokeLinecap="round" /></svg>}
    </div>
  );
};

// ── rubber stamp: slams in from big, with a small kick
export const Stamp: React.FC<{ text: string; x: number; y: number; at: number; t0: number; rot?: number; size?: number; col?: string }> = ({ text, x, y, at, t0, rot = -8, size = 64, col = C.rust }) => {
  const { f, at: A } = useShot(t0);
  const k = (f - A(at)) / FPS; if (k < 0) return null;
  const s = k < 0.12 ? mix(2.2, 0.96, k / 0.12) : 0.96 + 0.04 * Math.min(1, (k - 0.12) / 0.15);
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: Math.min(1, k * 12) * 0.92, border: `6px solid ${col}`, borderRadius: 10, padding: '6px 22px', fontFamily: F.type, fontSize: size, letterSpacing: 6, color: col, whiteSpace: 'nowrap', textTransform: 'uppercase', mixBlendMode: 'normal' }}>{text}</div>
  );
};

// ── marker: a translucent highlighter sweep behind a block of text
export const Marker: React.FC<{ at: number; t0: number; col?: string; dur?: number; children: React.ReactNode }> = ({ at, t0, col = 'rgba(255,180,92,.55)', dur = 0.45, children }) => {
  const { p } = useShot(t0);
  const q = p(at, dur, EASE.out);
  return <span style={{ backgroundImage: `linear-gradient(${col}, ${col})`, backgroundRepeat: 'no-repeat', backgroundSize: `${q * 100}% 70%`, backgroundPosition: '0 70%', padding: '0 4px' }}>{children}</span>;
};

// ── hand-drawn ring around a box
export const Ring: React.FC<{ x: number; y: number; w: number; h: number; at: number; t0: number; col?: string; sw?: number }> = ({ x, y, w, h, at, t0, col = C.rust, sw = 6 }) => {
  const { p } = useShot(t0);
  const q = p(at, 0.55, EASE.out);
  return (
    <svg style={{ position: 'absolute', left: x - 20, top: y - 20, overflow: 'visible' }} width={w + 40} height={h + 40}>
      <ellipse cx={(w + 40) / 2} cy={(h + 40) / 2} rx={w / 2 + 14} ry={h / 2 + 12} fill="none" stroke={col} strokeWidth={sw} pathLength={100} strokeDasharray={108} strokeDashoffset={108 * (1 - q)} strokeLinecap="round" transform={`rotate(-4 ${(w + 40) / 2} ${(h + 40) / 2})`} />
    </svg>
  );
};

// ── rust string between two pins, with a sag, drawn from A to B
export const Str: React.FC<{ a: [number, number]; b: [number, number]; at: number; t0: number; sag?: number }> = ({ a, b, at, t0, sag = 60 }) => {
  const { p } = useShot(t0);
  const q = p(at, 0.6, EASE.out);
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag;
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1920} height={1080}>
      <path d={`M${a[0]} ${a[1]} Q ${mx} ${my} ${b[0]} ${b[1]}`} stroke={C.rust} strokeWidth={4} fill="none" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - q)} />
      {[a, b].map(([x, y], i) => q > (i ? 0.95 : 0.01) ? <circle key={i} cx={x} cy={y} r={9} fill={C.rust} stroke="#5a1a10" strokeWidth={2} /> : null)}
    </svg>
  );
};

// ── amber-phosphor CRT terminal
export type TLine = { at: number; text: string; col?: string; cps?: number; pre?: string };
export const Crt: React.FC<{ x: number; y: number; w: number; h: number; t0: number; lines: TLine[]; title?: string; size?: number; tilt?: number }> = ({ x, y, w, h, t0, lines, title = 'claude — ~/horror', size = 30, tilt = 0 }) => {
  const { f } = useShot(t0);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `perspective(1600px) rotateY(${tilt}deg)`, borderRadius: 26, background: '#2a241d', padding: 18, boxShadow: '0 30px 70px rgba(0,0,0,.7), inset 0 2px 0 rgba(255,255,255,.08)' }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 18, overflow: 'hidden', background: `radial-gradient(ellipse at 50% 40%, #1a120a, ${C.crt} 80%)` }}>
        <div style={{ position: 'absolute', left: 26, top: 16, fontFamily: F.mono, fontSize: 18, color: 'rgba(255,180,92,.45)', letterSpacing: 2 }}>{title}</div>
        <div style={{ position: 'absolute', left: 30, top: 58, right: 30, fontFamily: F.mono, fontSize: size, lineHeight: 1.45, color: C.amber, textShadow: '0 0 10px rgba(255,170,80,.55)' }}>
          {lines.map((l, i) => <div key={i} style={{ color: l.col || C.amber, minHeight: size * 1.45 }}>{l.pre && f >= (l.at - t0) * FPS ? <span style={{ opacity: 0.6 }}>{l.pre}</span> : null}<Typed text={l.text} at={l.at} t0={t0} cps={l.cps ?? 45} caret={i === lines.length - 1 || lines[i + 1].at > t0 + f / FPS} /></div>)}
        </div>
        <AbsoluteFill style={{ background: 'repeating-linear-gradient(0deg, rgba(0,0,0,.22) 0px, rgba(0,0,0,.22) 2px, rgba(0,0,0,0) 3px, rgba(0,0,0,0) 5px)' }} />
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,.65) 100%)' }} />
      </div>
    </div>
  );
};

// ── manila folder chapter card: "FILE 03" typed on the tab, the title in serif
export const FileCard: React.FC<{ t0: number; n: string; title: string; at?: number; sub?: string }> = ({ t0, n, title, at, sub }) => {
  const { p } = useShot(t0);
  const a = at ?? t0 + 0.1, q = p(a, 0.6), q2 = p(a + 0.35, 0.7);
  return (
    <div style={{ position: 'absolute', left: 260, top: 250, width: 1400, height: 560, transform: `translateY(${mix(140, 0, q)}px) rotate(${mix(4, -1.5, q)}deg)`, opacity: q }}>
      <div style={{ position: 'absolute', left: 60, top: -58, width: 330, height: 70, background: C.manila, borderRadius: '14px 14px 0 0', fontFamily: F.type, fontSize: 34, color: C.ink, padding: '14px 28px', letterSpacing: 4 }}><Typed text={`FILE ${n}`} at={a + 0.2} t0={t0} cps={16} caret={false} /></div>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(175deg, #d8b977, ${C.manila})`, borderRadius: '0 14px 14px 14px', boxShadow: '0 30px 60px rgba(0,0,0,.6)' }} />
      <div style={{ position: 'absolute', left: 90, top: 150, right: 90, fontFamily: F.serif, fontSize: 104, lineHeight: 1.02, color: C.ink, clipPath: `inset(0 ${100 - q2 * 100}% 0 0)` }}>{title}</div>
      {sub && <div style={{ position: 'absolute', left: 92, bottom: 60, fontFamily: F.type, fontSize: 30, color: 'rgba(28,24,19,.7)', letterSpacing: 3 }}>{sub}</div>}
    </div>
  );
};

// ── the door crack: black frame, a slit of warm light that opens into the next shot
export const DoorCrack: React.FC<{ t0: number; dur?: number }> = ({ t0, dur = 0.75 }) => {
  const { f } = useShot(t0);
  const k = f / (dur * FPS); if (k >= 1) return null;
  const o = EASE.smooth(Math.min(1, Math.max(0, (k - 0.25) / 0.75)));
  const half = o * 50, slit = 3 + 20 * Math.min(1, k * 3);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${50 - half}%`, background: '#000', boxShadow: `${slit}px 0 ${slit * 2}px rgba(255,190,110,${0.9 * (1 - o)})` }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: `${50 - half}%`, background: '#000', boxShadow: `-${slit}px 0 ${slit * 2}px rgba(255,190,110,${0.9 * (1 - o)})` }} />
    </AbsoluteFill>
  );
};

// ── REC HUD: dot, a 4:40 a.m. timecode running with the video, and the current case label
export const Hud: React.FC<{ label: string }> = ({ label }) => {
  const f = useCurrentFrame();
  const s = Math.floor(f / FPS), tc = `04:${String(40 + Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 54, top: 40, display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.mono, fontSize: 24, color: 'rgba(243,236,221,.75)', letterSpacing: 3 }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: '#e0442e', opacity: Math.floor(f / 18) % 2 ? 1 : 0.25 }} />REC {tc}
      </div>
      <div style={{ position: 'absolute', right: 54, top: 40, fontFamily: F.type, fontSize: 24, color: 'rgba(243,236,221,.6)', letterSpacing: 4 }}>{label}</div>
    </AbsoluteFill>
  );
};

// ── typed quote on paper (for exact policy / story lines)
export const Quote: React.FC<{ t0: number; at: number; x: number; y: number; w: number; text: string; src?: string; rot?: number; size?: number; mark?: number }> = ({ t0, at, x, y, w, text, src, rot = -1, size = 46, mark }) => (
  <Paper x={x} y={y} w={w} rot={rot} at={at} t0={t0} style={{ padding: '46px 54px 40px' }}>
    <div style={{ fontFamily: F.type, fontSize: size, lineHeight: 1.35, color: C.ink }}>
      {mark != null ? <Marker at={mark} t0={t0}>“{text}”</Marker> : <>“{text}”</>}
    </div>
    {src && <div style={{ marginTop: 22, fontFamily: F.mono, fontSize: 22, color: 'rgba(28,24,19,.6)' }}>{src}</div>}
  </Paper>
);

export const Shake = (f: number, at: number, amp = 8) => { const k = f - at; if (k < 0 || k > 10) return 'none'; const d = amp * (1 - k / 10); return `translate(${Math.sin(k * 2.7) * d}px, ${Math.cos(k * 3.3) * d}px)`; };
export { hash };
