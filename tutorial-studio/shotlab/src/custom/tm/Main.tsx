// Video 7 master timeline: every shot starts just before the word that introduces it (searched in order through the transcript).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import wordsData from '../tm_words.json';
import { C, FPS, EASE, ramp, FontFaces, cue, CUR, Hud } from './tm';
import type { ShotP } from './tm';
import { K1, K2, K3, K4, K5, K6, K7, K8, K9, K10, A1, A2, A3, A4, A5, B1, B2, B3, B4, B5, C1, C2, C3, C4, C5 } from './A';
import { D1, D2, D3, D4, D5, D6, E0, E1, E2, E3, E4, F1, F2, F3, F4, G1, G2, G3, G4, G5 } from './B';
import { H1, H2, H3, H4, H5, I1, I2, I3, I4, J1, J2, J3, J4, J5, Z1, Z2, Z3, Z4, Z5, Z6 } from './C';

type Sec = { id: string; start: number; end: number };
const SECS: Sec[] = (wordsData as unknown as { sections: Sec[] }).sections;
const S = (id: string) => SECS.find((s) => s.id === id)!.start;
const DURATION = (wordsData as unknown as { duration: number }).duration;
type Spec = { sec: string } | { w: string; lead?: number };
const PLAN: [Spec, React.FC<ShotP>][] = [
  [{ sec: 'cold' }, K1], [{ w: "that's" }, K2], [{ w: 'but' }, K3], [{ w: 'most' }, K4], [{ w: 'and' }, K5], [{ w: 'so' }, K6],
  [{ w: 'found', lead: 0.5 }, K7], [{ w: 'they' }, K8], [{ w: 'for' }, K9], [{ w: 'number', lead: 0.3 }, K10],
  [{ sec: 'm1' }, A1], [{ w: 'youtube' }, A2], [{ w: 'and' }, A3], [{ w: 'a' }, A4], [{ w: 'fix', lead: 0.5 }, A5],
  [{ sec: 'm2' }, B1], [{ w: 'rule', lead: 0.4 }, B2], [{ w: 'these', lead: 0.35 }, B3], [{ w: 'so' }, B4], [{ w: 'fear' }, B5],
  [{ sec: 'm3' }, C1], [{ w: 'voice', lead: 0.3 }, C2], [{ w: "youtube's" }, C3], [{ w: 'key', lead: 0.5 }, C4], [{ w: 'use' }, C5],
  [{ sec: 'm4' }, D1], [{ w: 'compile', lead: 0.35 }, D2], [{ w: 'policy', lead: 0.35 }, D3], [{ w: "it's" }, D4], [{ w: 'same' }, D5], [{ w: 'fix.', lead: 0.9 }, D6],
  [{ sec: 'm5' }, E0], [{ w: 'image' }, E1], [{ w: "that's" }, E2], [{ w: 'you' }, E3], [{ w: 'you' }, E4],
  [{ sec: 'm6' }, F1], [{ w: 'videos' }, F2], [{ w: 'so' }, F3], [{ w: 'fix', lead: 0.6 }, F4],
  [{ sec: 'm7' }, G1], [{ w: 'youtube' }, G2], [{ w: 'their' }, G3], [{ w: 'fix.', lead: 0.5 }, G4], [{ w: "here's" }, G5],
  [{ sec: 'm8' }, H1], [{ w: 'youtube' }, H2], [{ w: 'need', lead: 0.6 }, H3], [{ w: 'but' }, H4], [{ w: 'creators' }, H5],
  [{ sec: 'm9' }, I1], [{ w: 'test', lead: 0.4 }, I2], [{ w: 'so' }, I3], [{ w: 'change' }, I4],
  [{ sec: 'm10' }, J1], [{ w: 'most' }, J2], [{ w: 'policy', lead: 0.45 }, J3], [{ w: 'starting', lead: 0.4 }, J4], [{ w: 'so' }, J5],
  [{ sec: 'end' }, Z1], [{ w: 'you' }, Z2], [{ w: 'swearing' }, Z3], [{ w: 'each' }, Z4], [{ w: 'it' }, Z5], [{ w: "it's" }, Z6],
];
const starts: number[] = []; const secOf: string[] = []; const first: boolean[] = [];
{
  let after = 0;
  for (const [sp] of PLAN) {
    let t: number;
    if ('sec' in sp) { t = sp.sec === 'cold' ? 0 : S(sp.sec) - 0.3; after = Math.max(t, 0) + 0.3; secOf.push(sp.sec); first.push(sp.sec !== 'cold'); }
    else { const w = cue(sp.w, after); t = w - (sp.lead ?? 0.15); after = w + 0.12; secOf.push(secOf[secOf.length - 1]); first.push(false); }
    starts.push(t);
  }
}
export const TM_END = DURATION;
export const TM_SHOTS = PLAN.map(([, C2], i) => [starts[i], C2, secOf[i], first[i]] as [number, React.FC<ShotP>, string, boolean]);
// section change: a red band sweeps across and reveals the (dark) intro card behind it
const Sweep: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame();
  if (!on) return <>{children}</>;
  const k = ramp(f, 0, 0.42 * FPS, EASE.inOut);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - k) * 100}% 0 0)` }}>{children}</AbsoluteFill>
      {k < 1 && <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${k * 100}%`, width: 70, marginLeft: -35, background: C.red }} />}
    </AbsoluteFill>
  );
};
// in-section cut: a 5-frame settle so cuts land with weight
// plus a slow push-in across the whole shot, so a frame never sits still once its animations finish
const Settle: React.FC<{ children: React.ReactNode; dur: number; cut?: boolean }> = ({ children, dur, cut = true }) => {
  const f = useCurrentFrame(); const k = cut ? ramp(f, 0, 6, EASE.out) : 1;
  const drift = 0.035 * Math.min(1, f / Math.max(1, dur));
  return <AbsoluteFill style={{ transform: `scale(${1.025 - 0.025 * k + drift})`, transformOrigin: '50% 45%' }}>{children}</AbsoluteFill>;
};
const Shot: React.FC<{ i: number }> = ({ i }) => {
  const [t, Comp, sec, isFirst] = TM_SHOTS[i];
  const t1 = i + 1 < TM_SHOTS.length ? TM_SHOTS[i + 1][0] : TM_END;
  CUR.t0 = t; CUR.t1 = t1; CUR.name = `#${i} ${sec}`;
  const m = /^m(\d+)$/.exec(sec);
  const dur = Math.round((t1 - t) * FPS);
  const comp = <AbsoluteFill><Settle dur={dur} cut={!isFirst && i > 0}><Comp t0={t} t1={t1} /></Settle>{m && !isFirst && <Hud n={+m[1]} />}</AbsoluteFill>;
  return isFirst ? <Sweep on>{comp}</Sweep> : comp;
};
export const TM: React.FC = () => (
  <AbsoluteFill style={{ background: C.ground }}>
    <FontFaces />
    {TM_SHOTS.map(([t], i) => {
      const t1 = i + 1 < TM_SHOTS.length ? TM_SHOTS[i + 1][0] : TM_END;
      const from = Math.round(t * FPS), dur = Math.round(t1 * FPS) - from;
      return <Sequence key={i} from={from} durationInFrames={dur}><Shot i={i} /></Sequence>;
    })}
  </AbsoluteFill>
);
// QC: frame 2k = shot k at 35 %, 2k+1 = at 85 %
export const TMQ: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.floor(f / 2), frac = f % 2 ? 0.85 : 0.35;
  if (i >= TM_SHOTS.length) return null;
  const [t] = TM_SHOTS[i];
  const t1 = i + 1 < TM_SHOTS.length ? TM_SHOTS[i + 1][0] : TM_END;
  const L = Math.round((t1 - t) * frac * FPS);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <FontFaces />
      <Sequence from={f - L} durationInFrames={Math.round((t1 - t) * FPS) + 2}><Shot i={i} /></Sequence>
      <div style={{ position: 'absolute', left: 10, bottom: 6, fontFamily: 'monospace', fontSize: 26, color: '#ff0', background: 'rgba(0,0,0,.6)', padding: '2px 8px' }}>#{i} {(t + L / FPS).toFixed(1)}s</div>
    </AbsoluteFill>
  );
};
export const TMQ_N = TM_SHOTS.length * 2;
