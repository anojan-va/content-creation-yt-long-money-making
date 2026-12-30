// "Recipe Box" design system for video 8 (7 Claude prompts). Deliberately unlike videos 1-7 (HyperFrames layouts, Night Shift
// letterbox, Orbit Lab blueprint, Night File case board, Riso Press cream paper, Scout Deck graphite table, Swiss Audit grey):
// a deep bottle-teal ground with a soft paper grain of dots, cream INDEX CARDS (ruled lines, a tangerine header rule, a
// numbered tab) that hold the prompts, prompt text typed in DM Mono with [BLANKS] as tangerine chips, Fraunces (soft,
// wonky serif) for display, Kalam handwriting for the creator's own notes in the margin. Cards slide out of a recipe box.
// TANGERINE = the prompt / what you type, MINT = what it produced (real results), BERRY = a problem.
// No backdropFilter / feTurbulence / blend modes (software GL).
import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { EASE, ramp, mix } from '../../demos/_fixtures/Polish';
import wordsData from '../sp_words.json';

export { EASE, ramp, mix };
export const FPS = 30;
export const C = {
  ground: '#0F2E2A', ground2: '#143A35', deep: '#0A211E', card: '#F7F0E1', card2: '#EFE5CF', ink: '#1E2421', ink2: '#4A524D',
  tan: '#FF7A2F', tanSoft: '#FFD9BF', mint: '#7DE0B4', mintD: '#1F8F62', berry: '#E2405B', rule: 'rgba(60,110,160,.22)',
  cream: '#F7F0E1', mute: '#93A8A2', line: 'rgba(247,240,225,.06)',
};
export const F = { disp: 'SP Disp, serif', mono: 'SP Mono, monospace', hand: 'SP Hand, cursive' };
export const FontFaces: React.FC = () => (
  <style>{`
@font-face{font-family:'SP Disp';src:url(${staticFile('sp/Fraunces.woff2')}) format('woff2');font-weight:100 900;font-style:normal}
@font-face{font-family:'SP Disp';src:url(${staticFile('sp/FrauncesI.woff2')}) format('woff2');font-weight:100 900;font-style:italic}
@font-face{font-family:'SP Mono';src:url(${staticFile('sp/DMMono.woff2')}) format('woff2');font-weight:500}
@font-face{font-family:'SP Hand';src:url(${staticFile('sp/Kalam.woff2')}) format('woff2');font-weight:700}
`}</style>
);
export const sp = (f: string) => staticFile(`sp/${f}`);
// display serif (Fraunces: SOFT + WONK axes give it a friendly, hand-set feel)
export const D = (size: number, weight = 700, italic = false): React.CSSProperties => ({
  fontFamily: F.disp, fontWeight: weight, fontSize: size, lineHeight: 1.02, letterSpacing: -size * 0.015, fontStyle: italic ? 'italic' : 'normal',
  fontVariationSettings: `'SOFT' 100, 'WONK' 1, 'opsz' ${Math.min(144, size)}`,
});

// ── word cues
type Wd = { w: string; s: number; e: number };
export const WORDS: Wd[] = (wordsData as { words: Wd[] }).words;
export const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '').replace(/'$/, '');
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

// ── ground: bottle teal, dotted paper grain, a slow warm lamp from the top left
export const Ground: React.FC<{ children?: React.ReactNode; tone?: 'teal' | 'deep' | 'cream' }> = ({ children, tone = 'teal' }) => {
  const f = useCurrentFrame();
  const lx = 28 + Math.sin(f / 170) * 6;
  const bg = tone === 'cream' ? C.card : tone === 'deep' ? C.deep : C.ground;
  const dot = tone === 'cream' ? 'rgba(30,36,33,.07)' : 'rgba(247,240,225,.055)';
  return (
    <AbsoluteFill style={{ background: bg, overflow: 'hidden' }}>
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${dot} 1.6px, transparent 1.8px)`, backgroundSize: '26px 26px' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 65% 70% at ${lx}% 18%, ${tone === 'cream' ? 'rgba(255,255,255,.6)' : 'rgba(255,190,130,.10)'}, transparent 70%)` }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 120% 90% at 50% 50%, transparent 55%, rgba(0,0,0,.35))' }} />
      <AbsoluteFill>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SAY: words rise in as they are spoken
export const Say: React.FC<{ text: string; t0: number; from?: number; size?: number; col?: string; hot?: string[]; hotCol?: string; weight?: number; italic?: boolean; style?: React.CSSProperties; lead?: number }> = (
  { text, t0, from, size = 84, col = C.cream, hot = [], hotCol = C.tan, weight = 650, italic, style, lead = 0.06 }) => {
  const { p } = useShot(t0);
  let after = from ?? t0 - 0.3;
  const toks = text.split(' ');
  return (
    <div style={{ ...D(size, weight, italic), lineHeight: 1.12, color: col, display: 'flex', flexWrap: 'wrap', columnGap: size * 0.26, ...style }}>
      {toks.map((tok, i) => {
        let ts = after;
        const hit = WORDS.find((x) => x.s >= after - 0.05 && norm(x.w) === norm(tok));
        if (hit && hit.s < after + 2.5) { ts = hit.s; after = ts + 0.05; } else { ts = after + 0.12; after = ts; }
        const k = p(ts - lead, 0.3, EASE.snappy);
        const isHot = hot.some((h) => norm(h) === norm(tok));
        return <span key={i} style={{ display: 'inline-block', whiteSpace: 'nowrap', color: isHot ? hotCol : col, opacity: k, transform: `translateY(${(1 - k) * size * 0.28}px)`, fontStyle: isHot ? 'italic' : undefined }}>{tok}</span>;
      })}
    </div>
  );
};
export const Fade: React.FC<{ at: number; t0: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number; dx?: number; dur?: number; out?: number }> = ({ at, t0, children, style, dy = 24, dx = 0, dur = 0.4, out }) => {
  const { p } = useShot(t0); const k = p(at, dur, EASE.snappy) * (out !== undefined ? 1 - p(out, 0.3) : 1);
  return <div style={{ opacity: k, transform: `translate(${(1 - k) * dx}px, ${(1 - k) * dy}px)`, ...style }}>{children}</div>;
};
export const Pop: React.FC<{ at: number; t0: number; children: React.ReactNode; style?: React.CSSProperties; rot?: number; from?: number }> = ({ at, t0, children, style, rot = 0, from = 1.7 }) => {
  const { p } = useShot(t0); const k = p(at, 0.32, EASE.out);
  const s = mix(from, 1, k) + Math.sin(Math.min(1, k) * Math.PI) * 0.04;
  return <div style={{ opacity: Math.min(1, k * 2.5), transform: `scale(${s}) rotate(${rot}deg)`, ...style }}>{children}</div>;
};
export const Mono: React.FC<{ children: React.ReactNode; size?: number; col?: string; style?: React.CSSProperties }> = ({ children, size = 26, col = C.ink2, style }) => (
  <div style={{ fontFamily: F.mono, fontWeight: 500, fontSize: size, color: col, lineHeight: 1.5, letterSpacing: 0.2, ...style }}>{children}</div>
);
// handwritten margin note (Kalam) that writes itself on left to right
export const Note: React.FC<{ at: number; t0: number; children: string; size?: number; col?: string; rot?: number; style?: React.CSSProperties; dur?: number; under?: boolean }> = ({ at, t0, children, size = 48, col = C.tan, rot = -3, style, dur, under }) => {
  const { p } = useShot(t0); const d = dur ?? Math.min(1.1, 0.25 + children.length * 0.03);
  const k = p(at, d, EASE.inOut);
  return (
    <div style={{ position: 'absolute', transform: `rotate(${rot}deg)`, ...style }}>
      <div style={{ fontFamily: F.hand, fontWeight: 700, fontSize: size, color: col, lineHeight: 1.1, whiteSpace: 'pre', clipPath: `inset(-20% ${(1 - k) * 100}% -20% -6%)` }}>{children}</div>
      {under && <svg width="100%" height={18} viewBox="0 0 100 18" preserveAspectRatio="none" style={{ display: 'block', marginTop: -4 }}><path d="M2 12 Q 30 4 55 10 T 98 8" stroke={col} strokeWidth={4} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p(at + d * 0.6, 0.4)} vectorEffect="non-scaling-stroke" /></svg>}
    </div>
  );
};
// hand-drawn circle / underline / arrow / tick / cross (SVG strokes that draw on)
export const Loop: React.FC<{ x: number; y: number; w: number; h: number; at: number; t0: number; col?: string; sw?: number }> = ({ x, y, w, h, at, t0, col = C.tan, sw = 6 }) => {
  const { p } = useShot(t0); const k = p(at, 0.55, EASE.inOut);
  return (
    <svg style={{ position: 'absolute', left: x, top: y, overflow: 'visible' }} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <path d={`M ${w * 0.55} ${h * 0.03} C ${w * 1.02} ${h * 0.0}, ${w * 1.04} ${h * 0.96}, ${w * 0.5} ${h * 0.98} C ${w * -0.02} ${h * 1.0}, ${w * -0.04} ${h * 0.06}, ${w * 0.62} ${h * 0.1}`}
        stroke={col} strokeWidth={sw} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
    </svg>
  );
};
export const Strike: React.FC<{ at: number; t0: number; col?: string; sw?: number; style?: React.CSSProperties }> = ({ at, t0, col = C.berry, sw = 7, style }) => {
  const { p } = useShot(t0); const k = p(at, 0.3, EASE.inOut);
  return <svg style={{ position: 'absolute', left: -8, right: -8, top: '50%', height: 24, marginTop: -12, overflow: 'visible', ...style }} width="100%" height={24} viewBox="0 0 100 24" preserveAspectRatio="none"><path d="M0 14 L100 9" stroke={col} strokeWidth={sw} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} vectorEffect="non-scaling-stroke" /></svg>;
};
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; t0: number; col?: string; bend?: number }> = ({ x1, y1, x2, y2, at, t0, col = C.tan, bend = 0.25 }) => {
  const { p } = useShot(t0); const k = p(at, 0.5, EASE.inOut);
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const h = (a: number) => `${x2 - 26 * Math.cos(ang + a)},${y2 - 26 * Math.sin(ang + a)}`;
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1920} height={1080}>
      <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} stroke={col} strokeWidth={6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      {k > 0.95 && <polyline points={`${h(0.5)} ${x2},${y2} ${h(-0.5)}`} stroke={col} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};
export const Tick: React.FC<{ at: number; t0: number; size?: number; col?: string; cross?: boolean }> = ({ at, t0, size = 48, col, cross }) => {
  const { p } = useShot(t0); const k = p(at, 0.3, EASE.inOut);
  const c = col ?? (cross ? C.berry : C.mint);
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      {cross ? <path d="M10 10 L38 38 M38 10 L10 38" stroke={c} strokeWidth={7} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
        : <path d="M8 26 L19 37 L41 11" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />}
    </svg>
  );
};

// ── the INDEX CARD: cream, ruled, tangerine header rule, a numbered tab on top
export const Card: React.FC<{ w: number; h: number; n?: number | string; title?: string; children?: React.ReactNode; style?: React.CSSProperties; tabX?: number; tabCol?: string; ruled?: boolean; dim?: number }> = (
  { w, h, n, title, children, style, tabX = 40, tabCol = C.tan, ruled = true, dim = 0 }) => (
  <div style={{ position: 'absolute', width: w, height: h, ...style }}>
    {n !== undefined && (
      <div style={{ position: 'absolute', left: tabX, top: -46, height: 56, padding: '0 22px', borderRadius: '12px 12px 0 0', background: tabCol, display: 'flex', alignItems: 'center', ...D(34, 800), color: C.ink }}>{typeof n === 'number' ? `No.\u00a0${n}` : n}</div>
    )}
    <div style={{ position: 'absolute', inset: 0, background: C.card, borderRadius: 10, boxShadow: '0 30px 60px rgba(0,0,0,.35), 0 4px 10px rgba(0,0,0,.25)', overflow: 'hidden' }}>
      {ruled && <div style={{ position: 'absolute', inset: 0, top: 110, backgroundImage: `linear-gradient(0deg, ${C.rule} 2px, transparent 2px)`, backgroundSize: '100% 52px' }} />}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 96, height: 4, background: C.berry, opacity: 0.55 }} />
      {title && <div style={{ position: 'absolute', left: 44, top: 22, right: 40, ...D(50, 750), color: C.ink, whiteSpace: 'nowrap' }}>{title}</div>}
      <div style={{ position: 'absolute', left: 44, right: 44, top: title ? 124 : 40, bottom: 30 }}>{children}</div>
      {dim > 0 && <div style={{ position: 'absolute', inset: 0, background: C.ground, opacity: dim }} />}
    </div>
  </div>
);
// prompt text typed in mono; [BLANKS] render as tangerine chips; `hi` = lines to highlight (index → time)
export const Typed: React.FC<{ lines: string[]; t0: number; at: number; cps?: number; size?: number; hi?: Record<number, number>; col?: string }> = ({ lines, t0, at, cps = 70, size = 30, hi = {}, col = C.ink }) => {
  const { f, at: A, p } = useShot(t0);
  let n = Math.max(0, (f - A(at)) / FPS * cps);
  const total = lines.join('').length;
  return (
    <div style={{ fontFamily: F.mono, fontWeight: 500, fontSize: size, lineHeight: `${size * 1.72}px`, color: col }}>
      {lines.map((ln, i) => {
        const show = ln.slice(0, Math.max(0, Math.min(ln.length, Math.floor(n))));
        n -= ln.length;
        const typing = show.length < ln.length && show.length > 0;
        const hk = hi[i] !== undefined ? p(hi[i], 0.4, EASE.inOut) : 0;
        const parts = show.split(/(\[[^\]]*\]?)/g);
        return (
          <div key={i} style={{ position: 'relative', minHeight: size * 1.72, whiteSpace: 'pre-wrap' }}>
            {hk > 0 && <div style={{ position: 'absolute', left: -10, top: 6, bottom: 6, width: `calc(${hk * 100}% + 20px)`, background: C.tanSoft, borderRadius: 6, opacity: 0.85 }} />}
            <span style={{ position: 'relative' }}>
              {parts.map((pt, j) => pt.startsWith('[') ? <span key={j} style={{ background: C.tan, color: C.ink, borderRadius: 6, padding: '0 8px' }}>{pt}</span> : <span key={j}>{pt}</span>)}
              {typing && <span style={{ display: 'inline-block', width: size * 0.55, height: size * 1.05, background: C.tan, verticalAlign: 'middle', marginLeft: 2 }} />}
            </span>
          </div>
        );
      })}
      {Math.floor((f - A(at)) / FPS * cps) >= total && <span style={{ display: 'inline-block', width: size * 0.55, height: size * 1.05, background: C.tan, opacity: Math.floor(f / 15) % 2 ? 1 : 0 }} />}
    </div>
  );
};
// a small white sheet of paper (scripts, reports)
export const Sheet: React.FC<{ w: number; h: number; children?: React.ReactNode; style?: React.CSSProperties; head?: string; headCol?: string }> = ({ w, h, children, style, head, headCol = C.ink }) => (
  <div style={{ position: 'absolute', width: w, height: h, background: '#FFFDF7', borderRadius: 6, boxShadow: '0 24px 50px rgba(0,0,0,.35)', overflow: 'hidden', ...style }}>
    {head && <div style={{ padding: '14px 22px', background: headCol, color: C.cream, fontFamily: F.mono, fontSize: 22, letterSpacing: 1 }}>{head}</div>}
    <div style={{ padding: '18px 22px' }}>{children}</div>
  </div>
);
// rounded label chip
export const Chip: React.FC<{ children: React.ReactNode; bg?: string; fg?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg = C.tan, fg = C.ink, size = 26, style }) => (
  <div style={{ display: 'inline-block', fontFamily: F.mono, fontWeight: 500, fontSize: size, padding: `${size * 0.3}px ${size * 0.7}px`, borderRadius: 999, background: bg, color: fg, letterSpacing: 0.5, ...style }}>{children}</div>
);
// gray "text line" placeholders for documents
export const Lines: React.FC<{ n: number; w?: number; col?: string; gap?: number; seed?: number }> = ({ n, w = 100, col = 'rgba(30,36,33,.16)', gap = 18, seed = 1 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap }}>
    {Array.from({ length: n }, (_, i) => <div key={i} style={{ height: 12, borderRadius: 6, background: col, width: `${w * (0.6 + 0.4 * hash(i, seed))}%` }} />)}
  </div>
);
// rolling number
export const Count: React.FC<{ to: number; at: number; t0: number; dur?: number; fmt?: (n: number) => string; style?: React.CSSProperties }> = ({ to, at, t0, dur = 1.1, fmt = (n) => Math.round(n).toLocaleString('en-US'), style }) => {
  const { p } = useShot(t0); const k = p(at, dur, EASE.out);
  return <span style={style}>{fmt(to * k)}</span>;
};

// ── the recipe-box index strip (bottom left): seven tabs, the current one raised
export const Strip: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: 'absolute', left: 60, bottom: 0, display: 'flex', gap: 8 }}>
    {Array.from({ length: 7 }, (_, i) => {
      const on = i + 1 === n, done = i + 1 < n;
      return <div key={i} style={{ width: 54, height: on ? 54 : 34, borderRadius: '10px 10px 0 0', background: on ? C.tan : done ? C.card2 : 'rgba(247,240,225,.16)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 6, ...D(24, 800), color: on || done ? C.ink : C.cream }}>{i + 1}</div>;
    })}
  </div>
);
export const TITLES = ['The Outlier Finder', 'The Detail Only You Know', 'First Line Is the Plot', 'The Template Detector', 'Receipts', 'Shot List on the Words', 'The Upload Check'];
