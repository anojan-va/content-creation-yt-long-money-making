// "Orbit Lab" design system for the 3D What-If tutorial (video 3). Deliberately unlike video 1 (HyperFrames layouts) and
// video 2 (Night Shift: letterbox, grain, Bebas/Playfair, crimson): deep-space blueprint grid, cyan/amber signal colours,
// Big Shoulders + Instrument Sans + JetBrains Mono, a persistent STEP rail, terminal + file windows, viewfinder brackets.
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { EASE, ramp, mix } from '../../demos/_fixtures/Polish';
import wordsData from '../wi_words.json';

export { EASE, ramp, mix };
export const FPS = 30;
export const C = {
  bg: '#050A14', bg2: '#0A1424', panel: '#0C1626', line: '#1B2B44', cyan: '#5EE7FF', amber: '#FFB13B', red: '#FF5A5A',
  mint: '#4ADE80', ink: '#E8F1FF', mute: '#7C8DA8', dim: '#3A4C68', violet: '#A78BFA',
};
export const F = {
  head: 'WI Shoulders, Anton, sans-serif',
  ui: 'WI Instrument, Inter, sans-serif',
  mono: 'WI Mono, monospace',
};
export const FontFaces: React.FC = () => (
  <style>{`
@font-face{font-family:'WI Shoulders';src:url(${staticFile('wi/BigShoulders-Bold.ttf')})}
@font-face{font-family:'WI Instrument';src:url(${staticFile('wi/InstrumentSans-Regular.ttf')});font-weight:400}
@font-face{font-family:'WI Instrument';src:url(${staticFile('wi/InstrumentSans-Bold.ttf')});font-weight:700}
@font-face{font-family:'WI Mono';src:url(${staticFile('wi/JetBrainsMono-Regular.ttf')});font-weight:400}
@font-face{font-family:'WI Mono';src:url(${staticFile('wi/JetBrainsMono-Bold.ttf')});font-weight:700}
`}</style>
);

// ── word cues on the full voice timeline (seconds)
type Wd = { w: string; s: number; e: number };
const WORDS: Wd[] = (wordsData as { words: Wd[] }).words;
const norm = (s: string) => s.toLowerCase().replace(/colour/g, 'color').replace(/kilometre/g, 'kilometer').replace(/[^a-z0-9$%]/g, '');
// QC: the active shot's window; a cue far outside it means the word was matched in a later section
export const CUR = { t0: -1, t1: 1e9, name: '' };
export const cue = (word: string, after = 0): number => {
  const k = norm(word);
  const hit = WORDS.find((w) => w.s >= after - 0.05 && norm(w.w) === k);
  if (!hit) throw new Error(`cue not found: ${word} after ${after}`);
  if (hit.s > CUR.t1 + 0.5 || hit.s < CUR.t0 - 3) console.warn(`CUEWARN ${CUR.name} [${CUR.t0.toFixed(2)}-${CUR.t1.toFixed(2)}] '${word}' at ${hit.s}`);
  return hit.s;
};
export const cueEnd = (word: string, after = 0): number => {
  const k = norm(word);
  const hit = WORDS.find((w) => w.s >= after - 0.05 && norm(w.w) === k);
  if (!hit) throw new Error(`cueEnd not found: ${word} after ${after}`);
  return hit.e;
};
export const useShot = (t0: number) => {
  const f = useCurrentFrame();
  const at = (tAbs: number) => (tAbs - t0) * FPS;
  const p = (tAbs: number, dur = 0.5, ease = EASE.snappy) => ramp(f, at(tAbs), dur * FPS, ease);
  return { f, at, p, t: f / FPS + t0 };
};

// ── background: navy space, blueprint grid drifting slowly, a few fixed stars, a soft glow
const STARS = [...Array(70)].map((_, i) => { const r = (k: number) => { const x = Math.sin((i + 1) * 12.9898 * k) * 43758.5453; return x - Math.floor(x); }; return [r(1) * 1920, r(2) * 1080, 0.6 + r(3) * 1.8, 0.2 + r(4) * 0.6]; });
export const Space: React.FC<{ glow?: string; gx?: number; gy?: number; grid?: number; children?: React.ReactNode }> = ({ glow = C.cyan, gx = 70, gy = 30, grid = 0.07, children }) => {
  const f = useCurrentFrame();
  const off = (f * 0.4) % 80;
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 55% at ${gx}% ${gy}%, ${glow}22 0%, rgba(0,0,0,0) 70%)` }} />
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${C.cyan} 1px, transparent 1px), linear-gradient(90deg, ${C.cyan} 1px, transparent 1px)`, backgroundSize: '80px 80px', backgroundPosition: `${off}px ${off * 0.5}px`, opacity: grid }} />
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {STARS.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={o * (0.7 + 0.3 * Math.sin(f / 20 + i))} />)}
      </svg>
      {children}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 100%)', pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

// slow push-in camera with a small settle on entry
export const Cam: React.FC<{ dur: number; push?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ dur, push = 0.04, dx = 0, dy = 0, children }) => {
  const f = useCurrentFrame();
  const t = Math.min(1, f / Math.max(1, dur * FPS));
  const k = mix(1.03, 1, ramp(f, 0, 12, EASE.out));
  return <AbsoluteFill style={{ transform: `translate(${dx * t}px, ${dy * t}px) scale(${(1 + push * EASE.smooth(t)) * k})` }}>{children}</AbsoluteFill>;
};

// ── the STEP rail: six segments across the top; `step` lights up (1..6); done steps get a tick
export const STEPS = ['INSTALL', 'ASK', 'VOICE', 'SHOTS', 'BUILD', 'RENDER'];
export const Rail: React.FC<{ step: number; t0: number; tIn: number }> = ({ step, t0, tIn }) => {
  const f = useCurrentFrame();
  const p = ramp(f, (tIn - t0) * FPS, 14, EASE.out);
  return (
    <div style={{ position: 'absolute', top: 44, left: 120, right: 120, display: 'flex', gap: 14, opacity: p, transform: `translateY(${mix(-24, 0, p)}px)` }}>
      {STEPS.map((s, i) => {
        const n = i + 1, on = n === step, done = n < step;
        const fill = on ? ramp(f, (tIn - t0) * FPS + 6, 20, EASE.out) : done ? 1 : 0;
        return (
          <div key={s} style={{ flex: 1 }}>
            <div style={{ height: 6, borderRadius: 3, background: C.line, overflow: 'hidden' }}>
              <div style={{ width: `${fill * 100}%`, height: '100%', background: on ? C.amber : C.cyan, boxShadow: on ? `0 0 14px ${C.amber}` : 'none' }} />
            </div>
            <div style={{ marginTop: 12, fontFamily: F.mono, fontSize: 19, letterSpacing: 3, color: on ? C.amber : done ? C.cyan : C.dim, fontWeight: 700 }}>
              {done ? '✓ ' : `0${n} `}{s}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// big step title: "STEP 02" (mono, amber) over a Big Shoulders headline
export const StepTitle: React.FC<{ n: number; title: string; t0: number; tIn: number; style?: React.CSSProperties }> = ({ n, title, t0, tIn, style }) => {
  const f = useCurrentFrame();
  const p = ramp(f, (tIn - t0) * FPS, 14, EASE.out), q = ramp(f, (tIn - t0) * FPS + 5, 16, EASE.snappy);
  return (
    <div style={{ ...style }}>
      <div style={{ fontFamily: F.mono, fontSize: 30, letterSpacing: 8, color: C.amber, fontWeight: 700, opacity: p }}>STEP 0{n} / 06</div>
      <div style={{ overflow: 'hidden' }}>
        <div style={{ fontFamily: F.head, fontSize: 150, lineHeight: 1, color: C.ink, textTransform: 'uppercase', transform: `translateY(${mix(100, 0, q)}%)` }}>{title}</div>
      </div>
    </div>
  );
};

// words revealed one by one (mask slide-up); times = absolute seconds per word
export const Reveal: React.FC<{ text: string; t0: number; times: number[] | number; size?: number; font?: string; color?: string; accent?: Record<string, string>; gap?: number; style?: React.CSSProperties; line?: number; upper?: boolean }> = ({ text, t0, times, size = 130, font = F.head, color = C.ink, accent = {}, gap = 0.25, style, line = 1, upper = true }) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * gap, lineHeight: line, ...style }}>
      {words.map((w, i) => {
        if (w === '/') return <div key={i} style={{ flexBasis: '100%', height: 0 }} />;
        const ti = Array.isArray(times) ? times[Math.min(i, times.length - 1)] : times + i * 0.07;
        const p = ramp(f, (ti - t0) * FPS, 10, EASE.snappy);
        const clean = w.replace(/[*]/g, '');
        const col = w.includes('*') ? accent[clean] || C.amber : color;
        return (
          <div key={i} style={{ overflow: 'hidden', paddingBottom: size * 0.05 }}>
            <div style={{ fontFamily: font, fontSize: size, color: col, transform: `translateY(${mix(105, 0, p)}%)`, opacity: p > 0 ? 1 : 0, whiteSpace: 'nowrap', textTransform: upper ? 'uppercase' : 'none' }}>{clean}</div>
          </div>
        );
      })}
    </div>
  );
};

export const Kicker: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({ children, color = C.cyan, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: 28, letterSpacing: 6, fontWeight: 700, color, textTransform: 'uppercase', ...style }}>{children}</div>
);
export const Chip: React.FC<{ children: React.ReactNode; color?: string; p?: number; style?: React.CSSProperties }> = ({ children, color = C.cyan, p = 1, style }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '12px 22px', borderRadius: 40, border: `2px solid ${color}`, background: `${color}1A`, fontFamily: F.mono, fontSize: 26, fontWeight: 700, color, letterSpacing: 2, opacity: p, transform: `scale(${mix(0.85, 1, p)})`, ...style }}>{children}</div>
);
export const Source: React.FC<{ text: string; p?: number; style?: React.CSSProperties }> = ({ text, p = 1, style }) => (
  <div style={{ position: 'absolute', left: 70, bottom: 54, display: 'flex', alignItems: 'center', gap: 12, opacity: p, ...style }}>
    <div style={{ width: 9, height: 9, borderRadius: 2, background: C.amber, transform: 'rotate(45deg)' }} />
    <div style={{ fontFamily: F.mono, fontSize: 22, color: C.mute, letterSpacing: 1.5 }}>{text}</div>
  </div>
);

// ── window: rounded panel with a title bar; kind sets the icon colour
export const Win: React.FC<{ title: string; w: number; h: number; children?: React.ReactNode; style?: React.CSSProperties; accent?: string; p?: number; pad?: number }> = ({ title, w, h, children, style, accent = C.cyan, p = 1, pad = 0 }) => (
  <div style={{ position: 'absolute', width: w, height: h, borderRadius: 18, background: C.panel, border: `1.5px solid ${C.line}`, boxShadow: `0 30px 80px rgba(0,0,0,.55), 0 0 0 1px rgba(94,231,255,.04)`, overflow: 'hidden', opacity: p, transform: `translateY(${mix(40, 0, p)}px) scale(${mix(0.96, 1, p)})`, ...style }}>
    <div style={{ height: 50, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', borderBottom: `1.5px solid ${C.line}`, background: '#0E1A2D' }}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c, opacity: 0.85 }} />)}
      <div style={{ marginLeft: 14, fontFamily: F.mono, fontSize: 20, color: C.mute, letterSpacing: 1 }}>{title}</div>
      <div style={{ marginLeft: 'auto', width: 10, height: 10, borderRadius: 5, background: accent, boxShadow: `0 0 10px ${accent}` }} />
    </div>
    <div style={{ position: 'relative', height: h - 50, padding: pad }}>{children}</div>
  </div>
);

// terminal: lines appear at absolute times; 'you' lines type out character by character
export type TLine = { t: number; text: string; k?: 'you' | 'claude' | 'tool' | 'out' | 'ok' | 'warn' | 'dim' };
const KCOL: Record<string, string> = { you: C.ink, claude: C.ink, tool: C.cyan, out: C.mute, ok: C.mint, warn: C.amber, dim: C.dim };
export const Term: React.FC<{ lines: TLine[]; t0: number; size?: number; style?: React.CSSProperties; typeCps?: number; maxLines?: number }> = ({ lines, t0, size = 25, style, typeCps = 38, maxLines = 99 }) => {
  const f = useCurrentFrame();
  const now = f / FPS + t0;
  const vis = lines.filter((l) => now >= l.t);
  const shown = vis.slice(-maxLines);
  return (
    <div style={{ fontFamily: F.mono, fontSize: size, lineHeight: 1.55, padding: '22px 28px', ...style }}>
      {shown.map((l, i) => {
        const k = l.k || 'out';
        let txt = l.text;
        if (k === 'you') { const n = Math.floor((now - l.t) * typeCps); txt = l.text.slice(0, n); }
        const pre = k === 'you' ? '> ' : k === 'tool' ? '● ' : k === 'claude' ? '⏺ ' : k === 'ok' ? '✓ ' : '  ';
        const typing = k === 'you' && txt.length < l.text.length;
        const p = ramp(f, (l.t - t0) * FPS, 6, EASE.out);
        return (
          <div key={i} style={{ color: KCOL[k], opacity: k === 'you' ? 1 : p, whiteSpace: 'pre-wrap', fontWeight: k === 'you' || k === 'tool' ? 700 : 400, background: k === 'you' ? 'rgba(94,231,255,.06)' : 'none', borderRadius: 8, padding: k === 'you' ? '4px 10px' : 0, margin: k === 'you' ? '6px 0' : 0 }}>
            <span style={{ color: k === 'you' ? C.amber : KCOL[k] }}>{pre}</span>{txt}{typing || (k === 'you' && i === shown.length - 1 && Math.floor(f / 15) % 2 === 0) ? <span style={{ color: C.amber }}>▍</span> : null}
          </div>
        );
      })}
    </div>
  );
};

// viewfinder brackets around a box
export const Brackets: React.FC<{ color?: string; size?: number; thick?: number; p?: number; inset?: number }> = ({ color = C.cyan, size = 46, thick = 4, p = 1, inset = -14 }) => {
  const o = mix(30, 0, p);
  const b = (pos: React.CSSProperties, bt: string, bl: string) => <div style={{ position: 'absolute', width: size, height: size, ...pos, [bt]: `${thick}px solid ${color}`, [bl]: `${thick}px solid ${color}`, opacity: p }} />;
  return (
    <>
      {b({ top: inset - o, left: inset - o }, 'borderTop', 'borderLeft')}
      {b({ top: inset - o, right: inset - o }, 'borderTop', 'borderRight')}
      {b({ bottom: inset - o, left: inset - o }, 'borderBottom', 'borderLeft')}
      {b({ bottom: inset - o, right: inset - o }, 'borderBottom', 'borderRight')}
    </>
  );
};
// framed media (image or video) with brackets and an optional label
export const Framed: React.FC<{ src: string; w: number; h: number; video?: boolean; startFrom?: number; fit?: 'cover' | 'contain'; pos?: string; label?: string; color?: string; p?: number; style?: React.CSSProperties; muted?: boolean; volume?: number }> = ({ src, w, h, video, startFrom = 0, fit = 'cover', pos = '50% 50%', label, color = C.cyan, p = 1, style, muted = true, volume = 1 }) => (
  <div style={{ position: 'relative', width: w, height: h, opacity: p, transform: `scale(${mix(0.94, 1, p)})`, ...style }}>
    <div style={{ width: '100%', height: '100%', borderRadius: 10, overflow: 'hidden', background: '#000', boxShadow: '0 30px 80px rgba(0,0,0,.6)' }}>
      {video ? <OffthreadVideo src={staticFile(src)} startFrom={startFrom} muted={muted} volume={volume} style={{ width: '100%', height: '100%', objectFit: fit, objectPosition: pos }} />
        : <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: fit, objectPosition: pos }} />}
    </div>
    <Brackets color={color} p={p} />
    {label ? <div style={{ position: 'absolute', top: -58, left: 0, fontFamily: F.mono, fontSize: 22, letterSpacing: 3, color, fontWeight: 700 }}>{label}</div> : null}
  </div>
);

// page crop: shows a captured page around one quoted line, then sweeps a highlight over it
export type Page = { png: string; w: number; h: number; y0?: number; boxes: number[][] }; // boxes in CSS px (page coords), png at 2x
export const PageQuote: React.FC<{ page: Page; t0: number; tIn: number; tHi: number; w?: number; h?: number; zoom?: number; style?: React.CSSProperties; color?: string }> = ({ page, t0, tIn, tHi, w = 1200, h = 560, zoom = 1.25, style, color = C.amber }) => {
  const f = useCurrentFrame();
  const p = ramp(f, (tIn - t0) * FPS, 14, EASE.out), hi = ramp(f, (tHi - t0) * FPS, 18, EASE.smooth);
  const y0 = page.y0 || 0;
  const b0 = page.boxes[0], bl = page.boxes[page.boxes.length - 1];
  const cy = ((b0[1] + bl[1] + bl[3]) / 2 - y0); // CSS px within the png
  const xs = page.boxes.map((b) => b[0]), xe = page.boxes.map((b) => b[0] + b[2]);
  const cx = (Math.min(...xs) + Math.max(...xe)) / 2;
  const s = zoom * mix(0.96, 1, p) * mix(1, 1.04, (f - (tIn - t0) * FPS) / (8 * FPS));
  return (
    <div style={{ position: 'absolute', width: w, height: h, borderRadius: 16, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 90px rgba(0,0,0,.6)', opacity: p, transform: `translateY(${mix(40, 0, p)}px)`, ...style }}>
      <div style={{ position: 'absolute', left: w / 2 - cx * s, top: h / 2 - cy * s, width: 1440 * s, transformOrigin: '0 0' }}>
        <Img src={staticFile(page.png)} style={{ width: 1440 * s, display: 'block' }} />
        {page.boxes.map((b, i) => {
          const k = clamp01(hi * page.boxes.length - i);
          return <div key={i} style={{ position: 'absolute', left: (b[0] - 6) * s, top: (b[1] - y0 - 3) * s, width: (b[2] + 12) * s * k, height: (b[3] + 8) * s, background: color, opacity: 0.38, borderRadius: 4, mixBlendMode: 'multiply' }} />;
        })}
      </div>
    </div>
  );
};
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const clampI = (v: number, a: number, b: number) => interpolate(v, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
export const Counter: React.FC<{ from?: number; to: number; tA: number; tB: number; t0: number; dec?: number; prefix?: string; suffix?: string; style?: React.CSSProperties; sep?: boolean }> = ({ from = 0, to, tA, tB, t0, dec = 0, prefix = '', suffix = '', style, sep = true }) => {
  const f = useCurrentFrame();
  const p = ramp(f, (tA - t0) * FPS, Math.max(1, (tB - tA) * FPS), EASE.out);
  const v = mix(from, to, p);
  return <div style={style}>{prefix}{sep ? Math.round(v).toLocaleString('en-US') : v.toFixed(dec)}{suffix}</div>;
};
export const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}><FontFaces />{children}</AbsoluteFill>;
