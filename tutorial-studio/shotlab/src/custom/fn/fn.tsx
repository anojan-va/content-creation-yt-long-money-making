// "Scout Deck" design system for video 6 (7 faceless niches that still get paid). Deliberately unlike video 1 (HyperFrames
// layouts), 2 (Night Shift letterbox), 3 (Orbit Lab blueprint), 4 (Night File case board) and 5 (Riso Press cream paper):
// a dark graphite card table under one warm light. Each niche is a collectible scouting card that is DEALT from the deck
// (it flies in face down and flips), with a colour band, stat bars (this video vs the channel's normal) and a lime score
// badge. LIME = hot (beats its normal), HAZARD ORANGE = the trap in that niche, SKY = the channel's normal.
// Type: Unbounded (display) + Martian Mono (data). No backdropFilter / feTurbulence / blend modes (software GL).
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { EASE, ramp, mix } from '../../demos/_fixtures/Polish';
import wordsData from '../fn_words.json';

export { EASE, ramp, mix };
export const FPS = 30;
export const C = {
  table: '#121518', table2: '#1B2025', card: '#F2EEE4', card2: '#E6E0D2', ink: '#121417', lime: '#C8F542', orange: '#FF6A2B',
  sky: '#7FC7FF', mute: '#8C949C', dim: '#5A626A', line: 'rgba(255,255,255,.07)', white: '#F7F5EF',
};
// one band colour per niche
export const NICHE = [
  { n: '01', name: 'Business case studies', col: '#F5C542' },
  { n: '02', name: 'History mysteries in 3D', col: '#E8804A' },
  { n: '03', name: 'Rule-based horror', col: '#E5484D' },
  { n: '04', name: 'Places, explained with maps', col: '#2EC4B6' },
  { n: '05', name: 'Space and cosmology', col: '#8B7CF6' },
  { n: '06', name: 'Mythology, retold', col: '#C9A06A' },
  { n: '07', name: 'Sleep stories', col: '#5B8DEF' },
];
export const F = { disp: 'FN Disp, sans-serif', mono: 'FN Mono, monospace' };
export const FontFaces: React.FC = () => (
  <style>{`
@font-face{font-family:'FN Disp';src:url(${staticFile('fn/Unbounded.ttf')});font-weight:200 900}
@font-face{font-family:'FN Mono';src:url(${staticFile('fn/MartianMono.ttf')});font-weight:100 800;font-stretch:75% 112.5%}
`}</style>
);
export const fn = (f: string) => staticFile(`fn/${f}`);
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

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

// ── the table: graphite, a fine dot grid, one warm overhead light that drifts very slowly
export const Table: React.FC<{ children?: React.ReactNode; light?: string; tone?: string }> = ({ children, light = 'rgba(255,214,150,.10)', tone = C.table }) => {
  const f = useCurrentFrame();
  const lx = 50 + Math.sin(f / 140) * 6, ly = 30 + Math.cos(f / 170) * 4;
  return (
    <AbsoluteFill style={{ background: tone, overflow: 'hidden' }}>
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.075) 1.4px, transparent 1.6px)', backgroundSize: '34px 34px' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 55% at ${lx}% ${ly}%, ${light}, transparent 70%)` }} />
      <AbsoluteFill>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 85% 80% at 50% 45%, transparent 55%, rgba(0,0,0,.45))' }} />
    </AbsoluteFill>
  );
};

// ── SAY: a line whose words light up as they are spoken (cue each word in order from the line's start)
export const Say: React.FC<{ text: string; t0: number; from?: number; size?: number; col?: string; hot?: string[]; hotCol?: string; weight?: number; style?: React.CSSProperties; dim?: string; lead?: number }> = (
  { text, t0, from, size = 96, col = C.white, hot = [], hotCol = C.lime, weight = 700, style, dim = 'rgba(247,245,239,.0)', lead = 0.06 }) => {
  const { p } = useShot(t0);
  let after = from ?? t0 - 0.3;
  const toks = text.split(' ');
  return (
    <div style={{ fontFamily: F.disp, fontWeight: weight, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.025, color: col, display: 'flex', flexWrap: 'wrap', columnGap: size * 0.26, ...style }}>
      {toks.map((tok, i) => {
        let ts = after;
        const hit = WORDS.find((x) => x.s >= after - 0.05 && norm(x.w) === norm(tok));
        if (hit && hit.s < after + 2.5) { ts = hit.s; after = ts + 0.05; } else { ts = after + 0.12; after = ts; }
        const k = p(ts - lead, 0.3, EASE.snappy);
        const isHot = hot.some((h) => norm(h) === norm(tok));
        return <span key={i} style={{ display: 'inline-block', color: k > 0 ? (isHot ? hotCol : col) : dim, opacity: Math.max(0.0, k), transform: `translateY(${(1 - k) * size * 0.28}px)` }}>{tok}</span>;
      })}
    </div>
  );
};
// a block of display text that rises in at one time
export const Big: React.FC<{ children: React.ReactNode; at: number; t0: number; size?: number; col?: string; weight?: number; style?: React.CSSProperties }> = ({ children, at, t0, size = 110, col = C.white, weight = 800, style }) => {
  const { p } = useShot(t0); const k = p(at, 0.45, EASE.snappy);
  return <div style={{ fontFamily: F.disp, fontWeight: weight, fontSize: size, lineHeight: 1.04, letterSpacing: -size * 0.03, color: col, opacity: k, transform: `translateY(${(1 - k) * 40}px)`, ...style }}>{children}</div>;
};
export const Mono: React.FC<{ children: React.ReactNode; size?: number; col?: string; style?: React.CSSProperties }> = ({ children, size = 24, col = C.mute, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: size, color: col, lineHeight: 1.5, letterSpacing: 0.5, ...style }}>{children}</div>
);
export const Fade: React.FC<{ at: number; t0: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number; dur?: number }> = ({ at, t0, children, style, dy = 24, dur = 0.4 }) => {
  const { p } = useShot(t0); const k = p(at, dur, EASE.snappy);
  return <div style={{ opacity: k, transform: `translateY(${(1 - k) * dy}px)`, ...style }}>{children}</div>;
};
export const Count: React.FC<{ to: number; at: number; t0: number; dur?: number; from?: number; style?: React.CSSProperties; suffix?: string; dec?: number }> = ({ to, at, t0, dur = 1, from = 0, style, suffix = '', dec = 0 }) => {
  const { p } = useShot(t0); const v = mix(from, to, p(at, dur, EASE.out));
  return <span style={style}>{dec ? v.toFixed(dec) : fmt(v)}{suffix}</span>;
};
// chip / pill
export const Chip: React.FC<{ children: React.ReactNode; at: number; t0: number; col?: string; fg?: string; size?: number; style?: React.CSSProperties }> = ({ children, at, t0, col = C.lime, fg = C.ink, size = 28, style }) => {
  const { p } = useShot(t0); const k = p(at, 0.35, EASE.snappy);
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: col, color: fg, fontFamily: F.mono, fontWeight: 600, fontSize: size, padding: `${size * 0.32}px ${size * 0.62}px`,
      borderRadius: 999, opacity: k, transform: `scale(${mix(0.85, 1, k)})`, whiteSpace: 'nowrap', ...style }}>{children}</div>
  );
};
// the lime score badge ("252×"): a round sticker that slaps on
export const Score: React.FC<{ v: string; at: number; t0: number; x: number; y: number; size?: number; col?: string; label?: string }> = ({ v, at, t0, x, y, size = 230, col = C.lime, label = "its normal" }) => {
  const { p } = useShot(t0); const k = p(at, 0.28, EASE.out);
  if (k <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', background: col, color: C.ink,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${mix(1.9, 1, k)}) rotate(${mix(-30, -8, k)}deg)`, opacity: Math.min(1, k * 1.5),
      boxShadow: '0 18px 40px rgba(0,0,0,.45)' }}>
      <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: size * 0.3, letterSpacing: -size * 0.012 }}>{v}</div>
      <div style={{ fontFamily: F.mono, fontSize: size * 0.075, fontWeight: 600, marginTop: 2 }}>{label}</div>
    </div>
  );
};
// stat bars: this video vs the channel's normal (bars on a shared scale, so a 252× reads as a wall vs a sliver)
export const Bars: React.FC<{ x: number; y: number; w: number; a: number; b: number; atA: number; atB: number; t0: number; la?: string; lb?: string; colA?: string }> = ({ x, y, w, a, b, atA, atB, t0, la = 'this video', lb = "channel's normal", colA = C.lime }) => {
  const { p } = useShot(t0); const max = Math.max(a, b);
  const ka = p(atA, 0.9, EASE.out), kb = p(atB, 0.7, EASE.out);
  const row = (lab: string, v: number, k: number, col: string, yy: number) => (
    <div style={{ position: 'absolute', left: x, top: y + yy, width: w, opacity: Math.min(1, k * 3) }}>
      <Mono size={22} col={C.mute}>{lab}</Mono>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 8 }}>
        <div style={{ height: 46, width: Math.max(6, (w - 260) * (v / max) * k), background: col, borderRadius: 8 }} />
        <div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 42, color: C.white }}>{fmt(v * k)}</div>
      </div>
    </div>
  );
  return <>{row(la, a, ka, colA, 0)}{row(lb, b, kb, C.sky, 120)}</>;
};
// a real YouTube thumbnail, framed, with its credit line (channel, title, numbers, when checked)
export const Thumb: React.FC<{ id: string; x: number; y: number; w: number; at: number; t0: number; channel: string; title?: string; note?: string; rot?: number; small?: boolean }> = ({ id, x, y, w, at, t0, channel, title, note, rot = 0, small }) => {
  const { p } = useShot(t0); const k = p(at, 0.5, EASE.snappy); const h = w * 9 / 16;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: k, transform: `translateY(${(1 - k) * 50}px) rotate(${rot * k}deg)` }}>
      <div style={{ width: w, height: h, borderRadius: 16, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.55)', outline: '3px solid rgba(255,255,255,.12)' }}>
        <Img src={fn(`yt_${id}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ marginTop: 16, fontFamily: F.mono, fontSize: small ? 18 : 21, color: C.mute, lineHeight: 1.45 }}>
        <span style={{ color: C.white, fontWeight: 600 }}>{channel}</span>{title ? <> · {title}</> : null}
        {note ? <div style={{ color: C.dim }}>{note}</div> : null}
      </div>
    </div>
  );
};
// hazard strip: the trap in this niche
export const Hazard: React.FC<{ text: string; at: number; t0: number; y?: number; size?: number; left?: number }> = ({ text, at, t0, y = 80, size = 52, left = 0 }) => {
  const { p } = useShot(t0); const k = p(at, 0.45, EASE.snappy);
  return (
    <div style={{ position: 'absolute', left, right: 0, top: y, height: size * 2.1, transform: `translateX(${(1 - k) * -1920}px)`, display: 'flex', alignItems: 'center',
      background: C.orange, boxShadow: '0 16px 40px rgba(0,0,0,.4)' }}>
      <div style={{ width: 260, height: '100%', background: `repeating-linear-gradient(-45deg, ${C.ink} 0 26px, ${C.orange} 26px 52px)` }} />
      <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: size, color: C.ink, marginLeft: 40, letterSpacing: -1 }}>
        <span style={{ fontFamily: F.mono, fontWeight: 700, fontSize: size * 0.55, marginRight: 26, verticalAlign: 'middle' }}>THE TRAP</span>{text}</div>
    </div>
  );
};
// the niche card. face-up content goes in children. `deal` = fly in face down from the deck (top right) and flip.
export const NicheCard: React.FC<{ i: number; x: number; y: number; w?: number; h?: number; at: number; t0: number; deal?: boolean; rot?: number; children?: React.ReactNode; scale?: number }> = ({ i, x, y, w = 640, h = 880, at, t0, deal = true, rot = -3, children, scale = 1 }) => {
  const { p } = useShot(t0); const nc = NICHE[i];
  const fly = deal ? p(at, 0.55, EASE.out) : 1, flip = deal ? p(at + 0.42, 0.5, EASE.snappy) : 1;
  const dx = mix(1500, 0, fly), dy = mix(-700, 0, fly), r = mix(38, rot, fly);
  const ry = mix(180, 0, flip); const face = ry < 90;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `translate(${dx}px,${dy}px) rotate(${r}deg) scale(${scale})`, perspective: 2200 }}>
      <div style={{ position: 'absolute', inset: 0, transform: `rotateY(${face ? ry : ry - 180}deg)`, borderRadius: 30, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,.6)' }}>
        {face ? (
          <div style={{ position: 'absolute', inset: 0, background: C.card }}>
            <div style={{ height: 150, background: nc.col, padding: '28px 40px', boxSizing: 'border-box' }}>
              <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: C.ink, letterSpacing: 3 }}>NICHE {nc.n} / 07</div>
              <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 40, color: C.ink, marginTop: 14, letterSpacing: -1, lineHeight: 1.05 }}>{nc.name}</div>
            </div>
            <div style={{ position: 'absolute', right: 24, bottom: -40, fontFamily: F.disp, fontWeight: 900, fontSize: 340, color: 'rgba(18,20,23,.06)', letterSpacing: -20 }}>{nc.n}</div>
            <div style={{ position: 'absolute', left: 40, right: 40, top: 190, bottom: 40 }}>{children}</div>
          </div>
        ) : <CardBack />}
      </div>
    </div>
  );
};
export const CardBack: React.FC<{ mini?: boolean }> = ({ mini }) => (
  <div style={{ position: 'absolute', inset: 0, background: C.table2, border: `${mini ? 4 : 6}px solid ${C.lime}`, borderRadius: mini ? 14 : 30, boxSizing: 'border-box',
    backgroundImage: `repeating-linear-gradient(45deg, rgba(200,245,66,.14) 0 3px, transparent 3px 22px), repeating-linear-gradient(-45deg, rgba(200,245,66,.14) 0 3px, transparent 3px 22px)`,
    display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    {!mini && <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: 46, color: C.lime, textAlign: 'center', lineHeight: 1.1, background: C.table2, padding: '18px 26px', borderRadius: 16 }}>SCOUT<br />DECK</div>}
  </div>
);
// a small question tag on the card / table
export const Q: React.FC<{ text: string; at: number; t0: number; size?: number; col?: string; bg?: string; style?: React.CSSProperties }> = ({ text, at, t0, size = 40, col = C.ink, bg = C.card, style }) => {
  const { p } = useShot(t0); const k = p(at, 0.4, EASE.snappy);
  return (
    <div style={{ display: 'inline-block', background: bg, color: col, fontFamily: F.disp, fontWeight: 700, fontSize: size, padding: `${size * 0.4}px ${size * 0.6}px`, borderRadius: size * 0.45,
      opacity: k, transform: `translateX(${(1 - k) * -40}px)`, boxShadow: '0 14px 30px rgba(0,0,0,.35)', letterSpacing: -0.5, ...style }}>{text}</div>
  );
};
// our own footage in a frame (16:9 or 9:16)
export const Clip: React.FC<{ src: string; x: number; y: number; w: number; h: number; from?: number; at: number; t0: number; label?: string; rot?: number; radius?: number }> = ({ src, x, y, w, h, from = 0, at, t0, label, rot = 0, radius = 22 }) => {
  const { p } = useShot(t0); const k = p(at, 0.5, EASE.snappy);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: k, transform: `translateY(${(1 - k) * 60}px) rotate(${rot}deg)` }}>
      <div style={{ width: w, height: h, borderRadius: radius, overflow: 'hidden', background: '#000', boxShadow: '0 30px 70px rgba(0,0,0,.6)', outline: `4px solid ${C.lime}` }}>
        <OffthreadVideo src={fn(src)} startFrom={Math.round(from * FPS)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      {label && <Mono size={21} col={C.lime} style={{ marginTop: 14 }}>{label}</Mono>}
    </div>
  );
};
// policy capture panel with highlighter boxes (coords in the image's own pixels)
export const Policy: React.FC<{ src: string; x: number; y: number; w: number; iw: number; ih: number; at: number; t0: number; hl?: { x: number; y: number; w: number; h: number; at: number }[]; src2?: string; caption?: string }> = ({ src, x, y, w, iw, ih, at, t0, hl = [], caption }) => {
  const { p } = useShot(t0); const k = p(at, 0.5, EASE.snappy); const s = w / iw;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <div style={{ position: 'relative', width: w, height: ih * s, borderRadius: 14, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 70px rgba(0,0,0,.55)' }}>
        <Img src={fn(src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        {hl.map((b, i) => { const kk = p(b.at, 0.5, EASE.out); return <div key={i} style={{ position: 'absolute', left: b.x * s, top: b.y * s, width: b.w * s * kk, height: b.h * s, background: 'rgba(200,245,66,.42)', borderBottom: `${Math.max(3, 5 * s)}px solid #7DA80F`, borderRadius: 3 }} />; })}
      </div>
      {caption && <Mono size={20} col={C.dim} style={{ marginTop: 12 }}>{caption}</Mono>}
    </div>
  );
};
// cross-out line drawn over something
export const Strike: React.FC<{ at: number; t0: number; col?: string; w?: number; style?: React.CSSProperties }> = ({ at, t0, col = C.orange, w = 10, style }) => {
  const { p } = useShot(t0); const k = p(at, 0.3, EASE.out);
  return <div style={{ position: 'absolute', left: '-4%', top: '50%', height: w, width: `${108 * k}%`, background: col, borderRadius: w, transform: 'rotate(-6deg)', ...style }} />;
};
export const Credit: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Mono size={19} col={C.dim} style={{ position: 'absolute', left: 80, bottom: 36 }}>{children}</Mono>
);
