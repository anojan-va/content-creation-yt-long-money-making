// "Night Shift" design system for the AI micro-dramas video (video 2). Deliberately unlike video 1's HyperFrames layouts:
// cinematic letterbox, film grain, drama-poster type (Bebas / Playfair italic), phone + app mockups, crimson/cyan night palette.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { EASE, ramp, mix } from '../../demos/_fixtures/Polish';
import wordsData from '../md_words.json';

export { EASE, ramp, mix };
export const FPS = 30;
export const C = {
  bg: '#07080C', bg2: '#0C0F16', panel: '#121620', teal: '#0E2B31', cyan: '#5CE1E6', crimson: '#E11D48', blood: '#9F1239',
  amber: '#FFB547', bone: '#EFE7DA', mute: '#8A93A6', yt: '#FF0033', green: '#34D399',
};
export const F = {
  bebas: 'NS Bebas, Anton, Impact, sans-serif',
  serif: 'NS Playfair, Georgia, serif',
  serifI: 'NS PlayfairI, Georgia, serif',
  ui: 'NS Grotesk, Inter, sans-serif',
  mono: 'JetBrains Mono, monospace',
};
export const FontFaces: React.FC = () => (
  <style>{`
@font-face{font-family:'NS Bebas';src:url(${staticFile('md/bebas.ttf')})}
@font-face{font-family:'NS Playfair';src:url(${staticFile('md/playfair.ttf')});font-weight:400 900}
@font-face{font-family:'NS PlayfairI';src:url(${staticFile('md/playfair_i.ttf')});font-weight:400 900;font-style:normal}
@font-face{font-family:'NS Grotesk';src:url(${staticFile('md/grotesk.ttf')});font-weight:300 700}
`}</style>
);

// ── word cues: cue('billions') = start time (s) of the first "billions" at or after `after` seconds
type Wd = { w: string; s: number; e: number };
const WORDS: Wd[] = (wordsData as { words: Wd[] }).words;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$%.]/g, '').replace(/\.$/, '');
export const cue = (word: string, after = 0): number => {
  const k = norm(word);
  const hit = WORDS.find((w) => w.s >= after - 0.05 && norm(w.w) === k);
  if (!hit) throw new Error(`cue not found: ${word} after ${after}`);
  return hit.s;
};
export const cueEnd = (word: string, after = 0): number => {
  const k = norm(word);
  const hit = WORDS.find((w) => w.s >= after - 0.05 && norm(w.w) === k);
  return hit ? hit.e : after;
};

// local-frame helpers inside a shot that starts at t0 (seconds, absolute)
export const useShot = (t0: number) => {
  const f = useCurrentFrame();
  const at = (tAbs: number) => (tAbs - t0) * FPS; // absolute seconds -> local frame
  const p = (tAbs: number, dur = 0.5, ease = EASE.snappy) => ramp(f, at(tAbs), dur * FPS, ease);
  return { f, at, p, t: f / FPS + t0 };
};

// ── film look
export const Grain: React.FC<{ o?: number }> = ({ o = 0.09 }) => {
  const f = useCurrentFrame();
  const x = (f * 137) % 384, y = (f * 251) % 384;
  return <AbsoluteFill style={{ backgroundImage: `url(${staticFile('md/noise.png')})`, backgroundPosition: `${x}px ${y}px`, opacity: o, pointerEvents: 'none' }} />;
};
export const Vig: React.FC<{ s?: number }> = ({ s = 0.75 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,${s}) 100%)`, pointerEvents: 'none' }} />
);
// 2.39:1 bars; open=1 → bars at cinema height, 0 → no bars, 2 → closed to black
export const Letterbox: React.FC<{ open?: number }> = ({ open = 1 }) => {
  const h = open <= 1 ? mix(0, 138, open) : mix(138, 540, open - 1);
  return (
    <>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: h, background: '#000' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: h, background: '#000' }} />
    </>
  );
};
export const Leak: React.FC<{ color?: string; x?: number; y?: number; o?: number; r?: number }> = ({ color = C.crimson, x = 80, y = 20, o = 0.35, r = 55 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at ${x}% ${y}%, ${color} 0%, rgba(0,0,0,0) ${r}%)`, opacity: o, pointerEvents: 'none' }} />
);
// background stage: dark gradient with a coloured glow, slow drift
export const Stage: React.FC<{ tint?: string; glow?: [number, number]; children?: React.ReactNode; base?: string }> = ({ tint = C.teal, glow = [50, 40], children, base = C.bg }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 80% at ${glow[0]}% ${glow[1]}%, ${tint} 0%, ${base} 70%)` }}>{children}</AbsoluteFill>
);
// camera: slow push + a little kick on entry
export const Cam: React.FC<{ dur: number; push?: number; dx?: number; dy?: number; kick?: boolean; children: React.ReactNode }> = ({ dur, push = 0.05, dx = 0, dy = 0, kick = true, children }) => {
  const f = useCurrentFrame();
  const t = Math.min(1, f / Math.max(1, dur * FPS));
  const k = kick ? mix(1.035, 1, ramp(f, 0, 9, EASE.snappy)) : 1;
  const s = (1 + push * EASE.smooth(t)) * k;
  return <AbsoluteFill style={{ transform: `translate(${dx * t}px, ${dy * t}px) scale(${s})` }}>{children}</AbsoluteFill>;
};

// ── type
export const Kicker: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({ children, color = C.cyan, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: 32, letterSpacing: 5, fontWeight: 700, color, textTransform: 'uppercase', ...style }}>{children}</div>
);
// words revealed one by one (mask slide-up); times = absolute seconds per word (or one time for all)
export const Reveal: React.FC<{ text: string; t0: number; times: number[] | number; size?: number; font?: string; color?: string; accent?: Record<string, string>; gap?: number; style?: React.CSSProperties; line?: number }> = ({ text, t0, times, size = 150, font = F.bebas, color = C.bone, accent = {}, gap = 0.28, style, line = 0.95 }) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * gap, rowGap: 0, lineHeight: line, ...style }}>
      {words.map((w, i) => {
        if (w === '/') return <div key={i} style={{ flexBasis: '100%', height: 0 }} />;
        const ti = Array.isArray(times) ? times[Math.min(i, times.length - 1)] : times + i * 0.06;
        const p = ramp(f, (ti - t0) * FPS, 10, EASE.snappy);
        const clean = w.replace(/[*]/g, '');
        const col = w.includes('*') ? accent[clean] || C.crimson : color;
        return (
          <div key={i} style={{ overflow: 'hidden', paddingBottom: size * 0.04 }}>
            <div style={{ fontFamily: font, fontSize: size, color: col, transform: `translateY(${mix(105, 0, p)}%)`, opacity: p > 0 ? 1 : 0, whiteSpace: 'nowrap' }}>{clean}</div>
          </div>
        );
      })}
    </div>
  );
};
// source chip: small, bottom-left, mono
export const Source: React.FC<{ text: string; t?: number; style?: React.CSSProperties }> = ({ text, t = 0, style }) => {
  const f = useCurrentFrame();
  const p = ramp(f, t * FPS, 12, EASE.out);
  return (
    <div style={{ position: 'absolute', left: 70, bottom: 160, display: 'flex', alignItems: 'center', gap: 12, opacity: p, transform: `translateY(${mix(14, 0, p)}px)`, ...style }}>
      <div style={{ width: 10, height: 10, borderRadius: 5, background: C.crimson }} />
      <div style={{ fontFamily: F.mono, fontSize: 24, color: C.bone, opacity: 0.9, letterSpacing: 1.5 }}>{text}</div>
    </div>
  );
};
export const Counter: React.FC<{ from?: number; to: number; tA: number; tB: number; t0: number; dec?: number; prefix?: string; suffix?: string; style?: React.CSSProperties }> = ({ from = 0, to, tA, tB, t0, dec = 0, prefix = '', suffix = '', style }) => {
  const f = useCurrentFrame();
  const p = ramp(f, (tA - t0) * FPS, Math.max(1, (tB - tA) * FPS), EASE.out);
  return <div style={style}>{prefix}{mix(from, to, p).toFixed(dec)}{suffix}</div>;
};

// ── devices
export const Phone: React.FC<{ w?: number; children?: React.ReactNode; style?: React.CSSProperties; glow?: string }> = ({ w = 360, children, style, glow }) => (
  <div style={{ width: w, height: w * 2.08, borderRadius: w * 0.13, background: '#0A0A0C', padding: w * 0.035, boxShadow: `0 40px 90px rgba(0,0,0,.7), 0 0 0 2px #2A2D36${glow ? `, 0 0 80px ${glow}` : ''}`, position: 'relative', ...style }}>
    <div style={{ width: '100%', height: '100%', borderRadius: w * 0.1, overflow: 'hidden', position: 'relative', background: '#000' }}>{children}</div>
    <div style={{ position: 'absolute', top: w * 0.055, left: '50%', width: w * 0.28, height: w * 0.07, marginLeft: -w * 0.14, borderRadius: 40, background: '#000' }} />
  </div>
);
export const Cover: React.FC<{ src: string; pos?: string; style?: React.CSSProperties }> = ({ src, pos = '50% 50%', style }) => (
  <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, ...style }} />
);

// red brush slash across a box (p 0..1)
export const Slash: React.FC<{ p: number; color?: string; thick?: number; angle?: number }> = ({ p, color = C.crimson, thick = 22, angle = -18 }) => (
  <div style={{ position: 'absolute', left: '-6%', top: '50%', width: `${112 * p}%`, height: thick, marginTop: -thick / 2, background: color, transform: `rotate(${angle}deg)`, transformOrigin: 'left center', borderRadius: thick, boxShadow: `0 0 24px ${color}88` }} />
);

export const Shell: React.FC<{ children: React.ReactNode; lb?: number; grain?: number; vig?: number }> = ({ children, lb = 1, grain = 0.08, vig = 0.75 }) => (
  <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
    {children}
    <Vig s={vig} />
    <Grain o={grain} />
    <Letterbox open={lb} />
  </AbsoluteFill>
);

export const clampI = (v: number, a: number, b: number) => interpolate(v, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
export const useDur = () => useVideoConfig().durationInFrames;
