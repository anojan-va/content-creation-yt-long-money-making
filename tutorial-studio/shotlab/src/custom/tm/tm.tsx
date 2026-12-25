// "Swiss Audit" design system for video 7 (10 mistakes that get faceless AI channels demonetized). Deliberately unlike
// video 1 (HyperFrames layouts), 2 (Night Shift letterbox), 3 (Orbit Lab blueprint), 4 (Night File case board),
// 5 (Riso Press cream paper) and 6 (Scout Deck graphite card table): a cool concrete-grey Swiss grid, heavy black
// bars, giant expanded numerals, YouTube's own policy lines as white paper slips that get marked in RED PEN, and a
// persistent DAMAGE LADDER (top right) that fills from "one video's ads" (mistake 1) to "whole channel" (mistake 10).
// RED = the mistake, GREEN = the fix, AMBER = limited ads. Type: Archivo (expanded, display) + Red Hat Mono (data).
// No backdropFilter / feTurbulence / blend modes (software GL).
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { EASE, ramp, mix } from '../../demos/_fixtures/Polish';
import wordsData from '../tm_words.json';
import slips from './slips.json';

export { EASE, ramp, mix };
export const FPS = 30;
export const C = {
  ground: '#E3E6E1', ground2: '#D3D8D1', ink: '#111214', ink2: '#2A2D30', red: '#E5262B', green: '#0E9F66', amber: '#F0A500',
  mute: '#6C726E', dim: '#9AA09B', line: 'rgba(17,18,20,.075)', white: '#FAFAF7', paper: '#FFFFFF',
};
export const F = { disp: 'TM Disp, sans-serif', mono: 'TM Mono, monospace' };
export const FontFaces: React.FC = () => (
  <style>{`
@font-face{font-family:'TM Disp';src:url(${staticFile('tm/Archivo.ttf')});font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:'TM Mono';src:url(${staticFile('tm/RedHatMono.ttf')});font-weight:300 700}
`}</style>
);
export const tm = (f: string) => staticFile(`tm/${f}`);
// expanded display style
export const X = (size: number, weight = 850, stretch = 125): React.CSSProperties => ({ fontFamily: F.disp, fontWeight: weight, fontStretch: `${stretch}%`, fontSize: size, lineHeight: 1.0, letterSpacing: -size * 0.02 });

// ── word cues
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
export const useShot = (t0: number) => {
  const f = useCurrentFrame();
  const at = (tAbs: number) => (tAbs - t0) * FPS;
  const p = (tAbs: number, dur = 0.45, ease = EASE.snappy) => ramp(f, at(tAbs), dur * FPS, ease);
  const w = (word: string, after = t0 - 0.3) => cue(word, after);
  return { f, at, p, w, t: f / FPS + t0 };
};
export type ShotP = { t0: number; t1: number };
export const hash = (i: number, k = 1) => { const x = Math.sin((i + 1) * 12.9898 * k + k * 78.233) * 43758.5453; return x - Math.floor(x); };

// ── ground: concrete grey with a 12-column Swiss grid and a slow drifting light; `dark` = ink version for contrast beats
export const Ground: React.FC<{ children?: React.ReactNode; dark?: boolean }> = ({ children, dark }) => {
  const f = useCurrentFrame();
  const lx = 40 + Math.sin(f / 160) * 8;
  const ln = dark ? 'rgba(255,255,255,.05)' : C.line;
  return (
    <AbsoluteFill style={{ background: dark ? C.ink : C.ground, overflow: 'hidden' }}>
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(90deg, ${ln} 1px, transparent 1px)`, backgroundSize: '160px 100%', backgroundPosition: '0 0' }} />
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(0deg, ${ln} 1px, transparent 1px)`, backgroundSize: '100% 90px' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 60% at ${lx}% 35%, ${dark ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.55)'}, transparent 70%)` }} />
      <AbsoluteFill>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SAY: words rise in as they are spoken
export const Say: React.FC<{ text: string; t0: number; from?: number; size?: number; col?: string; hot?: string[]; hotCol?: string; weight?: number; stretch?: number; style?: React.CSSProperties; lead?: number }> = (
  { text, t0, from, size = 88, col = C.ink, hot = [], hotCol = C.red, weight = 800, stretch = 112, style, lead = 0.06 }) => {
  const { p } = useShot(t0);
  let after = from ?? t0 - 0.3;
  const toks = text.split(' ');
  return (
    <div style={{ ...X(size, weight, stretch), lineHeight: 1.1, color: col, display: 'flex', flexWrap: 'wrap', columnGap: size * 0.28, ...style }}>
      {toks.map((tok, i) => {
        let ts = after;
        const hit = WORDS.find((x) => x.s >= after - 0.05 && norm(x.w) === norm(tok));
        if (hit && hit.s < after + 2.5) { ts = hit.s; after = ts + 0.05; } else { ts = after + 0.12; after = ts; }
        const k = p(ts - lead, 0.28, EASE.snappy);
        const isHot = hot.some((h) => norm(h) === norm(tok));
        return <span key={i} style={{ display: 'inline-block', whiteSpace: 'nowrap', color: isHot ? hotCol : col, opacity: k, transform: `translateY(${(1 - k) * size * 0.3}px)` }}>{tok}</span>;
      })}
    </div>
  );
};
export const Big: React.FC<{ children: React.ReactNode; at: number; t0: number; size?: number; col?: string; weight?: number; stretch?: number; style?: React.CSSProperties }> = ({ children, at, t0, size = 110, col = C.ink, weight = 850, stretch = 125, style }) => {
  const { p } = useShot(t0); const k = p(at, 0.42, EASE.snappy);
  return <div style={{ ...X(size, weight, stretch), color: col, opacity: k, transform: `translateY(${(1 - k) * 36}px)`, ...style }}>{children}</div>;
};
export const Mono: React.FC<{ children: React.ReactNode; size?: number; col?: string; style?: React.CSSProperties; weight?: number }> = ({ children, size = 24, col = C.mute, style, weight = 500 }) => (
  <div style={{ fontFamily: F.mono, fontWeight: weight, fontSize: size, color: col, lineHeight: 1.45, letterSpacing: 0.4, ...style }}>{children}</div>
);
export const Fade: React.FC<{ at: number; t0: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number; dx?: number; dur?: number; out?: number }> = ({ at, t0, children, style, dy = 24, dx = 0, dur = 0.4, out }) => {
  const { p } = useShot(t0); const k = p(at, dur, EASE.snappy) * (out !== undefined ? 1 - p(out, 0.3) : 1);
  return <div style={{ opacity: k, transform: `translate(${(1 - k) * dx}px, ${(1 - k) * dy}px)`, ...style }}>{children}</div>;
};
// pop: scale-in with overshoot (stamps, tags)
export const Pop: React.FC<{ at: number; t0: number; children: React.ReactNode; style?: React.CSSProperties; rot?: number; from?: number }> = ({ at, t0, children, style, rot = 0, from = 1.8 }) => {
  const { p } = useShot(t0); const k = p(at, 0.32, EASE.out);
  const s = mix(from, 1, k) + Math.sin(Math.min(1, k) * Math.PI) * 0.04;
  return <div style={{ opacity: Math.min(1, k * 2.5), transform: `scale(${s}) rotate(${rot}deg)`, ...style }}>{children}</div>;
};

// ── tags: MISTAKE (red), FIX (green), POLICY (ink), LIMITED (amber), NEW (red outline)
export const Tag: React.FC<{ kind: 'mistake' | 'fix' | 'policy' | 'limited' | 'new' | 'ok'; children?: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ kind, children, size = 26, style }) => {
  const bg = { mistake: C.red, fix: C.green, policy: C.ink, limited: C.amber, new: 'transparent', ok: C.green }[kind];
  const fg = kind === 'new' ? C.red : kind === 'limited' ? C.ink : C.white;
  const label = children ?? { mistake: 'THE MISTAKE', fix: 'THE FIX', policy: "YOUTUBE'S WORDING", limited: 'LIMITED ADS', new: 'NEW', ok: 'OK' }[kind];
  return <div style={{ display: 'inline-block', fontFamily: F.mono, fontWeight: 700, fontSize: size, letterSpacing: 2, padding: `${size * 0.28}px ${size * 0.6}px`, background: bg, color: fg, border: kind === 'new' ? `3px solid ${C.red}` : 'none', ...style }}>{label}</div>;
};

// ── the policy SLIP: a real capture of YouTube's help page on white paper, with a black header strip and red-pen marks
type Mark = { line: number; to?: number; at: number; kind?: 'under' | 'band' | 'bracket'; x0?: number; x1?: number };
type SlipInfo = { w: number; h: number; lines: number[][] };
export const SLIPS = slips as Record<string, SlipInfo>;
export const Slip: React.FC<{ src: string; x: number; y: number; w: number; at: number; t0: number; marks?: Mark[]; head?: string; url?: string; rot?: number; crop?: [number, number] }> = ({ src, x, y, w, at, t0, marks = [], head = 'YOUTUBE HELP', url, rot = -0.6, crop }) => {
  const { p } = useShot(t0);
  const k = p(at, 0.5, EASE.snappy);
  const info = SLIPS[src];
  const s = w / info.w;
  const [cy0, cy1] = crop ?? [0, info.h];
  const ih = (cy1 - cy0) * s;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, k * 1.6), transform: `translateY(${(1 - k) * 60}px) rotate(${rot * k}deg)` }}>
      <div style={{ background: C.ink, color: C.white, fontFamily: F.mono, fontWeight: 700, fontSize: 20, letterSpacing: 2, padding: '10px 18px', display: 'flex', justifyContent: 'space-between' }}>
        <span>{head}</span><span style={{ color: C.dim }}>{url ?? ''}</span>
      </div>
      <div style={{ position: 'relative', width: w, height: ih, overflow: 'hidden', background: C.paper, boxShadow: '0 26px 60px rgba(17,18,20,.22)' }}>
        <Img src={tm(`${src}.png`)} style={{ position: 'absolute', left: 0, top: -cy0 * s, width: w, height: info.h * s }} />
        {marks.map((m, i) => {
          const kind = m.kind ?? 'under';
          const L = info.lines;
          const l0 = L[m.line], l1 = L[m.to ?? m.line];
          if (kind === 'bracket') {
            const kk = p(m.at, 0.35, EASE.out);
            return <div key={i} style={{ position: 'absolute', left: 10 * s, top: (l0[0] - cy0 - 6) * s, width: 8, height: (l1[1] - l0[0] + 12) * s * kk, background: C.red }} />;
          }
          const rows = L.slice(m.line, (m.to ?? m.line) + 1);
          const n = rows.length;
          return rows.map((r, j) => {
            const kk = p(m.at + j * 0.35, 0.4, EASE.inOut);
            const xa = (j === 0 && m.x0 !== undefined ? m.x0 : r[2]) - 4, xb = (j === n - 1 && m.x1 !== undefined ? m.x1 : r[3]) + 4;
            const top = kind === 'band' ? (r[0] - cy0 - 4) * s : (r[1] - cy0 + 2) * s;
            const hgt = kind === 'band' ? (r[1] - r[0] + 8) * s : Math.max(4, 7 * s);
            return <div key={`${i}_${j}`} style={{ position: 'absolute', left: xa * s, top, width: (xb - xa) * s * kk, height: hgt, background: kind === 'band' ? 'rgba(229,38,43,.16)' : C.red, borderBottom: kind === 'band' ? `${Math.max(3, 5 * s)}px solid ${C.red}` : 'none', borderRadius: 2 }} />;
          });
        })}
      </div>
    </div>
  );
};

// ── red-pen ellipse drawn around a box
export const Circle: React.FC<{ at: number; t0: number; x: number; y: number; w: number; h: number; col?: string; sw?: number }> = ({ at, t0, x, y, w, h, col = C.red, sw = 7 }) => {
  const { p } = useShot(t0); const k = p(at, 0.55, EASE.inOut);
  const per = Math.PI * (1.5 * (w + h) / 2 - Math.sqrt((w / 2) * (h / 2))) * 1.08 + 40;
  return (
    <svg style={{ position: 'absolute', left: x - 20, top: y - 20, overflow: 'visible' }} width={w + 40} height={h + 40}>
      <ellipse cx={(w + 40) / 2} cy={(h + 40) / 2} rx={w / 2 + 6} ry={h / 2 + 4} fill="none" stroke={col} strokeWidth={sw} strokeLinecap="round"
        strokeDasharray={per} strokeDashoffset={per * (1 - k)} transform={`rotate(-3 ${(w + 40) / 2} ${(h + 40) / 2})`} />
    </svg>
  );
};
// cross-out line
export const Strike: React.FC<{ at: number; t0: number; col?: string; w?: number; style?: React.CSSProperties; rot?: number }> = ({ at, t0, col = C.red, w = 10, style, rot = -4 }) => {
  const { p } = useShot(t0); const k = p(at, 0.3, EASE.out);
  return <div style={{ position: 'absolute', left: '-3%', top: '50%', height: w, width: `${106 * k}%`, background: col, borderRadius: w, transform: `rotate(${rot}deg)`, transformOrigin: 'left center', ...style }} />;
};
// check / cross / warn icon in a square
export const Ico: React.FC<{ kind: 'ok' | 'no' | 'warn' | 'q'; size?: number }> = ({ kind, size = 56 }) => {
  const bg = { ok: C.green, no: C.red, warn: C.amber, q: C.ink }[kind];
  const ch = { ok: '✓', no: '✕', warn: '!', q: '?' }[kind];
  return <div style={{ width: size, height: size, flex: `0 0 ${size}px`, background: bg, color: kind === 'warn' ? C.ink : C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.disp, fontWeight: 900, fontSize: size * 0.62 }}>{ch}</div>;
};
// a row: icon + text, slides in from the left
export const Row: React.FC<{ kind: 'ok' | 'no' | 'warn' | 'q'; at: number; t0: number; children: React.ReactNode; size?: number; style?: React.CSSProperties; sub?: string }> = ({ kind, at, t0, children, size = 50, style, sub }) => {
  const { p } = useShot(t0); const k = p(at, 0.38, EASE.snappy);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.5, opacity: k, transform: `translateX(${(1 - k) * -50}px)`, ...style }}>
      <Ico kind={kind} size={size * 1.15} />
      <div>
        <div style={{ ...X(size, 800, 105), color: C.ink, lineHeight: 1.05 }}>{children}</div>
        {sub && <Mono size={size * 0.42} col={C.mute} style={{ marginTop: 4 }}>{sub}</Mono>}
      </div>
    </div>
  );
};

// ── mistake numbers + names (the HUD and the intros use these)
export const MIST = [
  'Swearing in the first seconds', 'Gore as the hook', "Reading someone else's words", '"But I had permission"', 'The slideshow',
  'Random AI clips stitched together', 'The AI money guru', 'Skipping the AI checkbox', 'The same video, fifty times', "Thinking it's only one video",
];
const ladderCol = (i: number) => { const r = i / 9; return `rgb(${Math.round(mix(240, 229, r))},${Math.round(mix(165, 38, r))},${Math.round(mix(0, 43, r))})`; };
// HUD: black strip top right: "MISTAKE 03/10" + the damage ladder (10 cells, the current one pulses)
export const Hud: React.FC<{ n: number; dark?: boolean }> = ({ n, dark }) => {
  const f = useCurrentFrame();
  const k = ramp(f, 4, 14, EASE.snappy);
  return (
    <div style={{ position: 'absolute', right: 0, top: 34, display: 'flex', alignItems: 'center', gap: 18, background: C.ink, padding: '12px 34px 12px 22px', transform: `translateX(${(1 - k) * 60}px)`, opacity: k, boxShadow: dark ? '0 0 0 2px rgba(255,255,255,.15)' : 'none' }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 20, color: C.white, letterSpacing: 2 }}>MISTAKE <span style={{ color: C.red }}>{String(n).padStart(2, '0')}</span>/10</div>
      <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end' }}>
        {Array.from({ length: 10 }, (_, i) => {
          const on = i < n, cur = i === n - 1;
          const kk = cur ? ramp(f, 10, 12, EASE.out) : 1;
          return <div key={i} style={{ width: 16, height: 10 + i * 2.4, background: on && kk > 0.5 ? ladderCol(i) : 'rgba(255,255,255,.16)', transform: cur ? `scaleY(${0.6 + 0.4 * kk})` : 'none', transformOrigin: 'bottom' }} />;
        })}
      </div>
      <div style={{ fontFamily: F.mono, fontSize: 15, color: C.dim, width: 120, lineHeight: 1.1 }}>{n < 4 ? "ONE VIDEO'S ADS" : n < 8 ? 'EVERY VIDEO LIKE IT' : 'THE WHOLE CHANNEL'}</div>
    </div>
  );
};

// ── mock video tile (our own, not anyone's real video)
export const Tile: React.FC<{ x: number; y: number; w: number; col: string; title: string; at?: number; t0: number; red?: number; glyph?: string; dur?: string }> = ({ x, y, w, col, title, at, t0, red, glyph = '▶', dur = '8:14' }) => {
  const { p } = useShot(t0); const k = at === undefined ? 1 : p(at, 0.35, EASE.snappy); const rk = red === undefined ? 0 : p(red, 0.35, EASE.out);
  const h = w * 9 / 16;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: k, transform: `scale(${0.9 + 0.1 * k})` }}>
      <div style={{ position: 'relative', width: w, height: h, background: col, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,.18), transparent 55%)' }} />
        <div style={{ position: 'absolute', left: w * 0.06, top: h * 0.12, ...X(w * 0.12, 900, 110), color: C.white, width: w * 0.8 }}>{glyph}</div>
        <div style={{ position: 'absolute', right: 6, bottom: 6, background: 'rgba(0,0,0,.75)', color: '#fff', fontFamily: F.mono, fontSize: Math.max(11, w * 0.045), padding: '1px 5px' }}>{dur}</div>
        <div style={{ position: 'absolute', inset: 0, background: C.red, opacity: rk * 0.82 }} />
        {rk > 0.5 && <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(w * 0.14, 900), color: C.white }}>$ ✕</div>}
      </div>
      <div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: Math.max(12, w * 0.062), color: C.ink, marginTop: 8, lineHeight: 1.15 }}>{title}</div>
    </div>
  );
};

// ── phone frame with a clip
export const Phone: React.FC<{ src: string; x: number; y: number; h: number; at: number; t0: number; from?: number; rot?: number }> = ({ src, x, y, h, at, t0, from = 0, rot = 0 }) => {
  const { p } = useShot(t0); const k = p(at, 0.5, EASE.snappy); const w = h * 9 / 16;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w + 24, height: h + 24, background: C.ink, borderRadius: 38, padding: 12, opacity: k, transform: `translateY(${(1 - k) * 80}px) rotate(${rot}deg)`, boxShadow: '0 30px 70px rgba(0,0,0,.3)' }}>
      <div style={{ width: w, height: h, borderRadius: 28, overflow: 'hidden', background: '#000' }}>
        <OffthreadVideo src={tm(src)} startFrom={Math.round(from * FPS)} muted style={{ width: w, height: h, objectFit: 'cover' }} />
      </div>
    </div>
  );
};
export const Clip: React.FC<{ src: string; x: number; y: number; w: number; h: number; from?: number; at: number; t0: number; style?: React.CSSProperties }> = ({ src, x, y, w, h, from = 0, at, t0, style }) => {
  const { p } = useShot(t0); const k = p(at, 0.45, EASE.snappy);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', background: '#000', opacity: k, transform: `scale(${0.94 + 0.06 * k})`, boxShadow: '0 26px 60px rgba(17,18,20,.28)', ...style }}>
      <OffthreadVideo src={tm(src)} startFrom={Math.round(from * FPS)} muted style={{ width: w, height: h, objectFit: 'cover' }} />
    </div>
  );
};
// mouse cursor that travels to (x,y) and clicks at `click`
export const Cursor: React.FC<{ t0: number; from: [number, number]; to: [number, number]; at: number; click?: number }> = ({ t0, from, to, at, click }) => {
  const { p } = useShot(t0); const k = p(at, 0.6, EASE.inOut); const c = click === undefined ? 0 : p(click, 0.12) * (1 - p(click + 0.15, 0.15));
  const x = mix(from[0], to[0], k), y = mix(from[1], to[1], k);
  return (
    <svg style={{ position: 'absolute', left: x, top: y, overflow: 'visible', transform: `scale(${1 - c * 0.15})` }} width={40} height={48}>
      {click !== undefined && <circle cx={4} cy={4} r={10 + 30 * p(click, 0.4, EASE.out)} fill="none" stroke={C.red} strokeWidth={4} opacity={1 - p(click + 0.1, 0.4)} />}
      <path d="M2 2 L2 36 L11 27 L18 43 L24 40 L17 25 L30 25 Z" fill={C.ink} stroke={C.white} strokeWidth={2.5} strokeLinejoin="round" />
    </svg>
  );
};
// "AI use" attribute panel: our own mock of the upload-screen question (generic look, not YouTube's UI)
export const AiToggle: React.FC<{ x: number; y: number; t0: number; at: number; yesAt?: number; scale?: number; no?: boolean }> = ({ x, y, t0, at, yesAt, scale = 1, no }) => {
  const { p } = useShot(t0); const k = p(at, 0.45, EASE.snappy); const yk = yesAt === undefined ? 0 : p(yesAt, 0.25, EASE.out);
  const Opt = ({ label, on }: { label: string; on: number }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginRight: 50 }}>
      <div style={{ width: 40, height: 40, borderRadius: 20, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 22 * on, height: 22 * on, borderRadius: 11, background: C.ink }} />
      </div>
      <div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 34 }}>{label}</div>
    </div>
  );
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 760, background: C.paper, padding: '34px 40px', opacity: k, transform: `translateY(${(1 - k) * 40}px) scale(${scale})`, transformOrigin: 'top left', boxShadow: '0 26px 60px rgba(17,18,20,.2)' }}>
      <Mono size={20} col={C.mute} weight={700} style={{ letterSpacing: 2 }}>UPLOAD · DETAILS · ATTRIBUTES</Mono>
      <div style={{ ...X(46, 850, 110), marginTop: 14 }}>AI use</div>
      <div style={{ fontFamily: F.disp, fontSize: 24, color: C.mute, marginTop: 10, lineHeight: 1.3 }}>Does this content include realistic altered or synthetic (AI) content?</div>
      <div style={{ display: 'flex', marginTop: 26 }}><Opt label="Yes" on={yk} /><Opt label="No" on={no ? 1 : 1 - yk} /></div>
    </div>
  );
};
// a black heading bar that wipes in from the left
export const Bar: React.FC<{ at: number; t0: number; children: React.ReactNode; x?: number; y: number; col?: string; fg?: string; size?: number }> = ({ at, t0, children, x = 0, y, col = C.ink, fg = C.white, size = 30 }) => {
  const { p } = useShot(t0); const k = p(at, 0.4, EASE.snappy);
  return (
    <div style={{ position: 'absolute', left: x, top: y, overflow: 'hidden', clipPath: `inset(0 ${(1 - k) * 100}% 0 0)` }}>
      <div style={{ background: col, color: fg, fontFamily: F.mono, fontWeight: 700, fontSize: size, letterSpacing: 2, padding: `${size * 0.4}px ${size * 0.9}px` }}>{children}</div>
    </div>
  );
};
export const Credit: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <Mono size={18} col={dark ? '#7C827E' : C.dim} style={{ position: 'absolute', left: 80, bottom: 30 }}>{children}</Mono>
);
