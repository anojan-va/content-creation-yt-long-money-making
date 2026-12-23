// Video 4, shots for "setup", "prompt" (the six beats) and "read" (the voice).
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, F, FPS, EASE, mix, cue, useShot, Board, Paper, Polaroid, Typed, Scrawl, Stamp, Marker, Ring, Str, Crt, FileCard } from './hs';
import type { ShotP } from './hs';
import { Sheet } from './A';
import waveData from '../hs_wave.json';
import wordsData from '../hs_words.json';

const sk = (t: string) => `hs/sk_${t}.jpg`;

// ── setup
export const SU1: React.FC<ShotP> = ({ t0 }) => (
  <Board><FileCard t0={t0} n="00" title="Setup, out of the way." sub="2 minutes · free" /></Board>
);
export const SU2: React.FC<ShotP> = ({ t0 }) => {
  const sk2 = cue('skill', t0), ln = cue("link's", t0);
  return (
    <Board lx={700}>
      <Crt x={90} y={170} w={1050} h={700} t0={t0} size={30} tilt={8} lines={[
        { at: t0 + 0.1, pre: '$ ', text: 'claude', cps: 20 },
        { at: t0 + 0.6, text: '✻ Welcome to Claude Code', col: '#ffe3b8' },
        { at: t0 + 1.0, text: '' },
        { at: t0 + 1.1, text: 'cwd: ~/horror' },
      ]} />
      <Paper x={1220} y={260} w={600} h={420} rot={3} at={sk2 - 0.2} t0={t0} pin style={{ padding: '40px 44px' }}>
        <div style={{ fontFamily: F.mono, fontSize: 22, color: 'rgba(28,24,19,.6)' }}>THE SKILL</div>
        <div style={{ marginTop: 12, fontFamily: F.serif, fontSize: 62, lineHeight: 1.02, color: C.ink }}>2D Animation Studio</div>
        <div style={{ marginTop: 18, fontFamily: F.type, fontSize: 30, color: C.ink }}>stick figures · night sets · camera moves</div>
        <Stamp text="free" x={430} y={330} at={cue('free', t0)} t0={t0} size={64} rot={-10} />
      </Paper>
      <Scrawl text="link in the description ↓" x={1180} y={760} at={ln} t0={t0} size={62} col={C.bone} />
    </Board>
  );
};
export const SU3: React.FC<ShotP> = ({ t0 }) => {
  const ins = cue('install', t0);
  return (
    <Board lx={960}>
      <Crt x={230} y={130} w={1460} h={820} t0={t0} size={36} lines={[
        { at: t0 + 0.1, pre: '> ', text: '/plugin', cps: 18 },
        { at: t0 + 0.8, text: '  + aitrends-2d-studio   added', col: '#ffe3b8' },
        { at: t0 + 1.4, text: '' },
        { at: ins - 0.1, pre: '> ', text: 'install the 2D studio', cps: 16 },
      ]} />
    </Board>
  );
};
export const SU4: React.FC<ShotP> = ({ t0 }) => {
  const c1 = cue('copies', t0), c2 = cue('checks', t0), c3 = cue('fixes', t0);
  return (
    <Board lx={960}>
      <Crt x={230} y={130} w={1460} h={820} t0={t0} size={34} lines={[
        { at: c1, text: '● copying studio → ./aitrends-2d-studio' },
        { at: c1 + 0.7, text: '  ✓ engine, sets, sounds' },
        { at: c2, text: '● checking your computer' },
        { at: c2 + 0.5, text: '  ✓ Node 22   ✓ FFmpeg   ✓ Chromium' },
        { at: c3, text: '● fixing what is missing' },
        { at: c3 + 0.6, text: '  ✓ npm install   ✓ test render OK', col: '#ffe3b8' },
      ]} />
    </Board>
  );
};
export const SU5: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const items = [['drawing', cue('drawing', t0)], ['animation app', cue('app', t0)], ['code to write', cue('code', t0)]] as [string, number][];
  const nd = cue('node', t0), ff = cue('ffmpeg', t0), dr = cue('drawing', t0);
  const away = p(dr - 0.6, 0.4);
  return (
    <Board>
      <div style={{ position: 'absolute', left: 300, top: 300, opacity: 1 - away }}>
        <div style={{ fontFamily: F.type, fontSize: 40, color: 'rgba(243,236,221,.7)', opacity: p(t0 + 0.2, 0.4) }}>in the background (free):</div>
        {[['Node.js', nd], ['FFmpeg', ff]].map(([t, at], i) => (
          <div key={t as string} style={{ display: 'inline-block', marginTop: 40, marginRight: 30, padding: '22px 40px', border: `3px solid ${C.amber}`, borderRadius: 14, fontFamily: F.mono, fontSize: 64, color: C.amber, opacity: p((at as number) - 0.15, 0.3), transform: `translateY(${mix(30, 0, p((at as number) - 0.15, 0.3))}px)` }}>{t as string}</div>
        ))}
        <Scrawl text="…you never touch them" x={0} y={330} at={cue('touch', t0) - 0.4} t0={t0} size={66} col={C.bone} />
      </div>
      <div style={{ position: 'absolute', left: 300, top: 160, fontFamily: F.type, fontSize: 40, color: 'rgba(243,236,221,.7)', opacity: away }}>you will never need:</div>
      {items.map(([t, at], i) => (
        <div key={t} style={{ position: 'absolute', left: 300, top: 270 + i * 200, fontFamily: F.serif, fontSize: 130, color: C.bone, opacity: p(at - 0.3, 0.3) }}>
          {t}
          <div style={{ position: 'absolute', left: -10, right: -10, top: '52%', height: 12, background: C.rust, transformOrigin: 'left', transform: `scaleX(${p(at + 0.15, 0.3)}) rotate(-1.5deg)` }} />
        </div>
      ))}
    </Board>
  );
};

// ── prompt: the six beats as a tension line on the board, one polaroid per beat
export const P1: React.FC<ShotP> = ({ t0 }) => {
  const sh = cue('shape', t0);
  const { p } = useShot(t0);
  return (
    <Board>
      <FileCard t0={t0} n="01" title="What I actually asked for." />
      <div style={{ position: 'absolute', left: 1180, top: 840, opacity: p(sh - 0.2, 0.3) }}><Scrawl text="not a story. a shape." x={0} y={0} at={sh - 0.2} t0={t0} size={74} col={C.bone} /></div>
    </Board>
  );
};
const BEATS: [string, string, string][] = [
  ['ordinary', 'a real place, a real time', '2.0'], ['small wrong', 'three knocks, nobody there', '16.5'], ['explain it away', '"it\'s the pipes"', '19.4'],
  ['it comes back', 'closer: inside the closet', '27.8'], ['someone confirms', 'Mrs. Ortiz: "don\'t open it"', '41.8'], ['one image', 'no explanation', '62.0'],
];
// tension curve points (x, y) for the six beats
const PTS: [number, number][] = [[200, 820], [480, 740], [760, 790], [1040, 590], [1320, 440], [1640, 200]];
const curve = PTS.map(([x, y], i) => (i ? `L${x} ${y}` : `M${x} ${y}`)).join(' ');
export const Beats: React.FC<{ t0: number; on: number[]; big?: number; extra?: React.ReactNode }> = ({ t0, on, big, extra }) => {
  const { p } = useShot(t0);
  const n = on.filter((a) => a <= t0 + 999).length;
  const lit = (i: number) => p(on[i] ?? 1e9, 0.4);
  const drawn = Math.max(0, ...on.map((a, i) => (lit(i) > 0 ? i + lit(i) : 0))) / (PTS.length - 1);
  return (
    <Board lx={1000} ly={560}>
      <svg style={{ position: 'absolute', inset: 0 }} width={1920} height={1080}>
        <path d={curve} stroke="rgba(243,236,221,.15)" strokeWidth={5} fill="none" strokeDasharray="10 12" />
        <path d={curve} stroke={C.rust} strokeWidth={7} fill="none" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - Math.min(1, drawn))} strokeLinecap="round" />
      </svg>
      {PTS.map(([x, y], i) => {
        const q = lit(i);
        return (
          <div key={i} style={{ position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, background: q > 0 ? C.rust : '#2a241d', border: `3px solid ${q > 0 ? '#f3d9c9' : 'rgba(243,236,221,.25)'}`, transform: `scale(${1 + 0.4 * Math.sin(Math.min(1, q) * Math.PI)})`, fontFamily: F.type, fontSize: 32, color: C.bone, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</div>
        );
      })}
      {PTS.map(([x, y], i) => {
        const q = lit(i); if (q <= 0) return null;
        const above = i < 3;
        return (
          <div key={'l' + i} style={{ position: 'absolute', left: x - 140, top: above ? y - 150 : y + 50, width: 280, textAlign: 'center', opacity: q }}>
            <div style={{ fontFamily: F.serif, fontSize: 40, color: C.bone, lineHeight: 1 }}>{BEATS[i][0]}</div>
            <div style={{ fontFamily: F.hand, fontSize: 34, color: C.amber, marginTop: 6 }}>{BEATS[i][1]}</div>
          </div>
        );
      })}
      {big != null && <Polaroid x={110} y={80} w={780} rot={big % 2 ? 2.5 : -2} at={on[big]} t0={t0} src={sk(BEATS[big][2])} pin />}
      {extra}
    </Board>
  );
};
export const P2: React.FC<ShotP> = ({ t0 }) => {
  const a = cue('first', t0);
  return <Beats t0={t0} on={[a]} big={0} extra={<Scrawl text="4th floor · clanking heating" x={1000} y={600} at={cue('heating', t0)} t0={t0} size={56} col={C.bone} />} />;
};
export const P3: React.FC<ShotP> = ({ t0 }) => { const a = cue('then', t0); return <Beats t0={t0} on={[t0 - 9, a]} big={1} />; };
export const P4: React.FC<ShotP> = ({ t0 }) => { const a = cue('then', t0); return <Beats t0={t0} on={[t0 - 9, t0 - 9, a]} big={2} />; };
export const P5: React.FC<ShotP> = ({ t0 }) => { const a = cue('then', t0); return <Beats t0={t0} on={[t0 - 9, t0 - 9, t0 - 9, a]} big={3} />; };
export const P6: React.FC<ShotP> = ({ t0 }) => { const a = cue('then', t0); return <Beats t0={t0} on={[t0 - 9, t0 - 9, t0 - 9, t0 - 9, a]} big={4} />; };
export const P7: React.FC<ShotP> = ({ t0 }) => {
  const a = cue('last', t0);
  return <Beats t0={t0} on={[t0 - 9, t0 - 9, t0 - 9, t0 - 9, t0 - 9, a]} big={5} extra={<Stamp text="no explanation" x={1400} y={900} at={cue('explanation', t0)} t0={t0} size={60} rot={-4} />} />;
};
// P8: honest tip: one detail Claude would never come up with
export const P8: React.FC<ShotP> = ({ t0 }) => {
  const d = cue('detail', t0);
  return (
    <Board>
      <Paper x={460} y={230} w={1000} h={560} rot={-2} at={t0 + 0.1} t0={t0} tone="#efe3a8" style={{ padding: '70px 80px' }}>
        <div style={{ fontFamily: F.type, fontSize: 32, color: 'rgba(28,24,19,.6)' }}>HONEST TIP</div>
        <div style={{ marginTop: 30, fontFamily: F.hand, fontWeight: 700, fontSize: 96, lineHeight: 1.05, color: C.ink }}><Typed text="Give Claude one detail it would never invent." at={d - 0.6} t0={t0} cps={26} caret={false} /></div>
      </Paper>
    </Board>
  );
};
// P9: the two details from this story
export const P9: React.FC<ShotP> = ({ t0 }) => {
  const c = cue('closet', t0), n = cue('neighbor', t0);
  return (
    <Board>
      <Polaroid x={130} y={180} w={780} rot={-2.5} at={c - 0.2} t0={t0} src={sk('29.7')} cap="a closet that never quite shuts" />
      <Polaroid x={1000} y={300} w={780} rot={2} at={n - 0.2} t0={t0} src={sk('37.5')} cap="her TV, through the floor" />
      <Str a={[760, 200]} b={[1340, 320]} at={n + 0.3} t0={t0} />
    </Board>
  );
};
// P10: small, boring, real
export const P10: React.FC<ShotP> = ({ t0 }) => (
  <Board>
    {[['small', 'small', 520, 380, -7], ['boring', 'boring', 960, 560, 4], ['real', 'real', 1400, 380, -3]].map(([w, t, x, y, r]) => <Stamp key={w as string} text={t as string} x={x as number} y={y as number} at={cue(w as string, t0)} t0={t0} size={110} rot={r as number} />)}
    <Scrawl text="that's what makes a listener believe you" x={330} y={820} at={cue('believe', t0) - 0.8} t0={t0} size={64} col={C.bone} />
  </Board>
);
// P11: two of the four started at 2:13 a.m.
export const P11: React.FC<ShotP> = ({ t0 }) => {
  const tw = cue('two', t0) + 2.3;
  return (
    <Board>
      {[0, 1, 2, 3].map((i) => <Sheet key={i} i={i} t0={t0} at={t0 - 5} hiTime={tw + (i === 2 ? 0.35 : 0)} />)}
      <Scrawl text="2 of 4 → 2:13 a.m." x={640} y={890} at={tw + 0.5} t0={t0} size={76} under />
    </Board>
  );
};
// P12: my draft did too: the clock flips 2:13 → 4:40
export const P12: React.FC<ShotP> = ({ t0 }) => {
  const { f, at, p } = useShot(t0);
  const flip = cue('20', t0);
  const k = p(flip, 0.35, EASE.smooth);
  const val = k < 0.5 ? '2:13' : '4:40';
  return (
    <Board warm={0.5}>
      <div style={{ position: 'absolute', left: 560, top: 300, width: 800, height: 380, borderRadius: 40, background: '#0c0b10', boxShadow: '0 40px 80px rgba(0,0,0,.8), inset 0 2px 0 rgba(255,255,255,.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: F.mono, fontSize: 250, color: '#ff6a4a', textShadow: '0 0 40px rgba(255,80,50,.8)', transform: `scaleY(${Math.abs(Math.cos(k * Math.PI))})`, letterSpacing: 6 }}>{val}</div>
      </div>
      <Scrawl text="my first draft" x={560} y={190} at={cue('draft', t0) - 0.2} t0={t0} size={64} col={C.bone} />
      {f > at(flip) && <Scrawl text="twenty to five. stopped sounding like everyone else." x={300} y={760} at={cue('stopped', t0) - 0.3} t0={t0} size={58} col={C.amber} />}
    </Board>
  );
};

// ── read
export const R1: React.FC<ShotP> = ({ t0 }) => {
  const fv = cue('narrator', t0), ph = cue('phone', t0);
  return (
    <Board>
      <FileCard t0={t0} n="02" title="Reading it like a secret." at={t0 + 0.05} />
      <Paper x={140} y={720} w={640} h={220} rot={-3} at={fv - 0.3} t0={t0} pin style={{ padding: '30px 40px' }}><div style={{ fontFamily: F.serif, fontSize: 52, color: C.ink }}>free narrator voice</div><div style={{ fontFamily: F.type, fontSize: 26, color: 'rgba(28,24,19,.6)', marginTop: 8 }}>built into the skill</div></Paper>
      <Paper x={1140} y={730} w={640} h={220} rot={2.5} at={ph - 0.3} t0={t0} pin style={{ padding: '30px 40px' }}><div style={{ fontFamily: F.serif, fontSize: 52, color: C.ink }}>or your own phone</div><div style={{ fontFamily: F.type, fontSize: 26, color: 'rgba(28,24,19,.6)', marginTop: 8 }}>record yourself</div></Paper>
    </Board>
  );
};
// R2: don't perform it: two dials go down: VOLUME → quiet, PACE → slower
const Dial: React.FC<{ x: number; t0: number; at: number; label: string; to: string; from?: number; end?: number }> = ({ x, t0, at, label, to, from = 0.75, end = 0.25 }) => {
  const { p } = useShot(t0);
  const v = mix(from, end, p(at, 1.2, EASE.smooth)), a = -120 + v * 240;
  return (
    <div style={{ position: 'absolute', left: x, top: 220, width: 560, height: 560 }}>
      <svg width={560} height={420} viewBox="-280 -300 560 420">
        <path d="M -240 0 A 240 240 0 1 1 240 0" stroke="rgba(243,236,221,.2)" strokeWidth={26} fill="none" transform="rotate(0)" />
        {[...Array(13)].map((_, i) => { const r = ((-120 + i * 20) * Math.PI) / 180; return <line key={i} x1={Math.sin(r) * 200} y1={-Math.cos(r) * 200} x2={Math.sin(r) * 228} y2={-Math.cos(r) * 228} stroke={C.bone} strokeWidth={4} />; })}
        <line x1={0} y1={0} x2={Math.sin((a * Math.PI) / 180) * 210} y2={-Math.cos((a * Math.PI) / 180) * 210} stroke={C.rust} strokeWidth={12} strokeLinecap="round" />
        <circle r={22} fill={C.rust} />
      </svg>
      <div style={{ textAlign: 'center', fontFamily: F.type, fontSize: 40, color: C.bone, letterSpacing: 6 }}>{label}</div>
      <div style={{ textAlign: 'center', fontFamily: F.hand, fontSize: 62, color: C.amber, opacity: p(at + 0.6, 0.4) }}>{to}</div>
    </div>
  );
};
export const R2: React.FC<ShotP> = ({ t0 }) => (
  <Board warm={0.6}>
    <Stamp text="don't perform it" x={960} y={140} at={cue('perform', t0)} t0={t0} size={64} rot={-3} />
    <Dial x={300} t0={t0} at={cue('quietly', t0)} label="VOLUME" to="quiet" />
    <Dial x={1060} t0={t0} at={cue('slower', t0)} label="PACE" to="a little slower" from={0.6} end={0.38} />
    <Scrawl text="like a secret, at night" x={620} y={920} at={cue('secret', t0) - 0.3} t0={t0} size={64} col={C.bone} />
  </Board>
);
// R3: the real waveform of "Three slow knocks." and the silence after it
const KV = (waveData as { knockVoice: { t0: number; t1: number; env: number[] } }).knockVoice;
export const R3: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const g = cue('gaps', t0), w = cue('wait', t0), s = cue('silence', t0);
  const W = 1500, H = 300, n = KV.env.length, mx = Math.max(...KV.env);
  // real gap in the story voice after "knocks." (seconds, from the story's own word timings)
  const gapX0 = ((12.32 - KV.t0) / (KV.t1 - KV.t0)) * W, gapX1 = ((13.02 - KV.t0) / (KV.t1 - KV.t0)) * W;
  const sweep = p(t0 + 0.2, 2.2, EASE.smooth);
  return (
    <Board warm={0.5}>
      <div style={{ position: 'absolute', left: 210, top: 160, fontFamily: F.mono, fontSize: 24, color: 'rgba(243,236,221,.6)' }}>THE SECOND KNOCK · voice · 0:10.8 – 0:15.2</div>
      <svg style={{ position: 'absolute', left: 210, top: 300 }} width={W} height={H}>
        {KV.env.map((v, i) => { const h = Math.max(2, (v / mx) * H * 0.95); const x = (i / n) * W; return <rect key={i} x={x} y={H / 2 - h / 2} width={W / n - 1.5} height={h} fill={x / W < sweep ? C.amber : 'rgba(243,236,221,.18)'} />; })}
        <rect x={gapX0} y={-20} width={gapX1 - gapX0} height={H + 40} fill="rgba(169,184,255,.16)" stroke={C.moon} strokeWidth={3} strokeDasharray="10 8" opacity={p(w - 0.2, 0.4)} />
      </svg>
      {[['three slow knocks.', 0.08], ['I looked through the peephole.', 0.56]].map(([t, x]) => <div key={t as string} style={{ position: 'absolute', left: 210 + (x as number) * W, top: 640, fontFamily: F.type, fontSize: 34, color: C.bone }}>{t}</div>)}
      <Scrawl text="the gap" x={210 + gapX0 - 20} y={210} at={g} t0={t0} size={64} col={C.moon} />
      <Scrawl text="← that's where they get scared" x={210 + gapX1 + 30} y={770} at={s - 0.2} t0={t0} size={58} col={C.amber} />
    </Board>
  );
};
// R4: every word on the timeline, every cut on a word (the story's real word timings)
type Wd = { w: string; s: number; e: number };
export const R4: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const words: Wd[] = [['Three', 11.54], ['slow', 11.72], ['knocks.', 12.02], ['I', 13.02], ['looked', 13.38], ['through', 13.58], ['the', 13.88], ['peephole.', 14.02], ['The', 15.16], ['hallway', 15.32], ['light', 15.6], ['was', 15.9], ['on.', 16.08]].map(([w, s]) => ({ w: w as string, s: s as number, e: 0 }));
  const X = (s: number) => 160 + ((s - 11.3) / (16.6 - 11.3)) * 1600;
  const cuts = [[11.35, 's04'], [12.85, 's05'], [15.0, 's06']] as [number, string][];
  const m = cue('matches', t0), pic = cue('picture', t0);
  return (
    <Board warm={0.5}>
      <div style={{ position: 'absolute', left: 160, right: 160, top: 470, height: 4, background: 'rgba(243,236,221,.35)' }} />
      {words.map((w, i) => { const q = p(Math.min(m - 0.3, t0 + 0.15) + i * 0.09, 0.3); return (
        <div key={i} style={{ position: 'absolute', left: X(w.s), top: 170 + (i % 3) * 95, opacity: q, transform: `translateY(${mix(-20, 0, q)}px)` }}>
          <div style={{ fontFamily: F.type, fontSize: 30, color: C.bone, whiteSpace: 'nowrap' }}>{w.w}</div>
          <div style={{ fontFamily: F.mono, fontSize: 18, color: C.amber }}>{w.s.toFixed(2)}</div>
          <div style={{ position: 'absolute', left: 0, top: 62, width: 2, height: 300 - 62 - (i % 3) * 95, background: 'rgba(255,180,92,.45)' }} />
        </div>); })}
      {cuts.map(([s, id], i) => { const q = p(pic - 0.2 + i * 0.25, 0.35); return (
        <div key={id} style={{ position: 'absolute', left: X(s) - 4, top: 500, opacity: q }}>
          <div style={{ width: 8, height: 120, background: C.rust }} />
          <Img src={staticFile(sk(['12.0', '13.9', '16.5'][i]))} style={{ width: 300, height: 169, marginTop: 10, boxShadow: '0 10px 20px rgba(0,0,0,.6)', border: `4px solid ${C.bone}` }} />
          <div style={{ fontFamily: F.mono, fontSize: 20, color: C.bone, marginTop: 6 }}>cut {id} @ {s.toFixed(2)}</div>
        </div>); })}
    </Board>
  );
};
