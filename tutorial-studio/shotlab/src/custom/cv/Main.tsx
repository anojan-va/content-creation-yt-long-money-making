// Video 5 master timeline: every shot starts just before the word that introduces it (searched in order through the transcript).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import wordsData from '../cv_words.json';
import { C, FPS, EASE, ramp, FontFaces, cue, CUR, Plate } from './cv';
import type { ShotP } from './cv';
import { K1, K2, K3, K4, K5, K6, K7, K8, K9, L1, L2, L3, L4, L5, L6, L7, L8, L9 } from './A';
import { D1, D2, D3, D4, D5, D6, D7, F1, F2, F3, F4, F5, F6, T1, T2, T3, T4, T5, T6, T7, B1, B2, B3, B4, B5 } from './B';
import { R1, R2, R3, R4, R5, X1, X2, X3, X4, S1, U1, U2, U3, U4, U5, U6, U7, U8, E1, E2, E3, E4, E5, E6 } from './C';

type Sec = { id: string; start: number; end: number };
const SECS: Sec[] = (wordsData as unknown as { sections: Sec[] }).sections;
const S = (id: string) => SECS.find((s) => s.id === id)!.start;
const DURATION = (wordsData as unknown as { duration: number }).duration;
type Spec = { sec: string } | { w: string; lead?: number };
const PLAN: [Spec, React.FC<ShotP>][] = [
  [{ sec: 'cold' }, K1], [{ w: 'cuts', lead: 0.25 }, K2], [{ w: 'but', lead: 0.25 }, K3], [{ w: 'my', lead: 0.25 }, K4], [{ w: "that's", lead: 0.25 }, K5],
  [{ w: 'and', lead: 0.3 }, K6], [{ w: 'so', lead: 0.3 }, K7], [{ w: 'skill', lead: 0.45 }, K8], [{ w: 'oh', lead: 0.3 }, K9],
  [{ sec: 'lazy' }, L1], [{ w: 'really', lead: 0.5 }, L2], [{ w: 'if', lead: 0.3 }, L3], [{ w: 'technically', lead: 0.3 }, L4], [{ w: 'that', lead: 0.25 }, L5],
  [{ w: 'but', lead: 0.25 }, L6], [{ w: 'it', lead: 0.25 }, L7], [{ w: 'ran', lead: 0.4 }, L8], [{ w: "wasn't", lead: 0.7 }, L9],
  [{ sec: 'card' }, D1], [{ w: 'claude', lead: 0.3 }, D2], [{ w: 'there', lead: 0.3 }, D3], [{ w: 'but', lead: 0.25 }, D4], [{ w: 'voice', lead: 0.5 }, D5],
  [{ w: 'whole', lead: 0.5 }, D6], [{ w: "that's", lead: 0.3 }, D7],
  [{ sec: 'fingerprint' }, F1], [{ w: 'card', lead: 0.4 }, F2], [{ w: 'none', lead: 0.3 }, F3], [{ w: 'so', lead: 0.3 }, F4], [{ w: 'keep', lead: 0.4 }, F5], [{ w: 'change', lead: 0.5 }, F6],
  [{ sec: 'topic' }, T1], [{ w: 'remember', lead: 0.3 }, T2], [{ w: 'when', lead: 0.3 }, T3], [{ w: 'pick', lead: 0.5 }, T4], [{ w: 'mine', lead: 0.3 }, T5],
  [{ w: 'turns', lead: 0.5 }, T6], [{ w: 'chain', lead: 1.0 }, T7],
  [{ sec: 'build' }, B1], [{ w: 'hand', lead: 0.5 }, B2], [{ w: 'characters', lead: 0.4 }, B3], [{ w: 'label', lead: 0.4 }, B4], [{ w: 'every', lead: 0.3 }, B5],
  [{ sec: 'rhythm' }, R1], [{ w: 'cut', lead: 0.3 }, R2], [{ w: 'their', lead: 0.3 }, R3], [{ w: 'so', lead: 0.3 }, R4], [{ w: 'our', lead: 0.3 }, R5],
  [{ sec: 'check' }, X1], [{ w: 'when', lead: 0.3 }, X2], [{ w: 'so', lead: 0.3 }, X3], [{ w: 'lazy', lead: 0.5 }, X4],
  [{ sec: 'showcase' }, S1],
  [{ sec: 'rules' }, U1], [{ w: 'what', lead: 0.3 }, U2], [{ w: 'its', lead: 0.3 }, U3], [{ w: "there's", lead: 0.3 }, U4], [{ w: 'clone', lead: 0.6 }, U5],
  [{ w: 'one', lead: 0.3 }, U6], [{ w: 'two', lead: 0.3 }, U7], [{ w: 'if', lead: 0.4 }, U8],
  [{ sec: 'end' }, E1], [{ w: 'running', lead: 0.5 }, E2], [{ w: 'even', lead: 0.5 }, E3], [{ w: 'in', lead: 0.3 }, E4], [{ w: 'best', lead: 0.5 }, E5], [{ w: 'just', lead: 0.5 }, E6],
];
const starts: number[] = []; const secOf: string[] = []; const first: boolean[] = [];
{
  let after = 0;
  for (const [sp] of PLAN) {
    let t: number;
    if ('sec' in sp) {
      t = sp.sec === 'cold' ? 0 : sp.sec === 'showcase' ? S('showcase') : S(sp.sec) - 0.3;
      after = Math.max(t, 0) + 0.3; secOf.push(sp.sec); first.push(sp.sec !== 'cold');
    } else { const w = cue(sp.w, after); t = w - (sp.lead ?? 0.15); after = w + 0.12; secOf.push(secOf[secOf.length - 1]); first.push(false); }
    starts.push(t);
  }
}
const LABEL: Record<string, [string, string]> = {
  lazy: ['01', 'THE LAZY WAY'], card: ['02', 'THE STYLE CARD'], fingerprint: ['03', 'KEEP / CHANGE'], topic: ['04', 'YOUR TOPIC'], build: ['05', 'THE BUILD'],
  rhythm: ['06', 'THE RHYTHM'], check: ['07', 'THE CHECKER'], showcase: ['', ''], rules: ['08', 'THE RULES'], end: ['09', 'THE SECRET'],
};
export const CV_END = DURATION;
export const CV_SHOTS = PLAN.map(([, C2], i) => [starts[i], C2, secOf[i], first[i]] as [number, React.FC<ShotP>, string, boolean]);
// paper feed: the first shot of a chapter rolls in over the press bed
const Feed: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame();
  if (!on) return <>{children}</>;
  const k = ramp(f, 0, 0.42 * FPS, EASE.snappy);
  return (
    <AbsoluteFill style={{ background: C.bed }}>
      <AbsoluteFill style={{ transform: `translateY(${(1 - k) * 1080}px)` }}>{children}</AbsoluteFill>
      {k < 1 && <div style={{ position: 'absolute', left: 0, right: 0, top: (1 - k) * 1080 - 30, height: 60, background: 'linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,.35), rgba(0,0,0,0))' }} />}
    </AbsoluteFill>
  );
};
const Shot: React.FC<{ i: number }> = ({ i }) => {
  const [t, Comp, sec, isFirst] = CV_SHOTS[i];
  const t1 = i + 1 < CV_SHOTS.length ? CV_SHOTS[i + 1][0] : CV_END;
  CUR.t0 = t; CUR.t1 = t1; CUR.name = `#${i} ${sec}`;
  const lab = LABEL[sec];
  return (
    <Feed on={isFirst && sec !== 'showcase'}>
      <AbsoluteFill>
        <Comp t0={t} t1={t1} />
        {lab && lab[0] && <Plate n={lab[0]} label={lab[1]} />}
      </AbsoluteFill>
    </Feed>
  );
};
export const CV: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <FontFaces />
    {CV_SHOTS.map(([t], i) => {
      const t1 = i + 1 < CV_SHOTS.length ? CV_SHOTS[i + 1][0] : CV_END;
      const from = Math.round(t * FPS), dur = Math.round(t1 * FPS) - from;
      return <Sequence key={i} from={from} durationInFrames={dur}><Shot i={i} /></Sequence>;
    })}
  </AbsoluteFill>
);
// QC: frame 2k = shot k at 35 %, 2k+1 = at 85 %
export const CVQ: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.floor(f / 2), frac = f % 2 ? 0.85 : 0.35;
  if (i >= CV_SHOTS.length) return null;
  const [t] = CV_SHOTS[i];
  const t1 = i + 1 < CV_SHOTS.length ? CV_SHOTS[i + 1][0] : CV_END;
  const L = Math.round((t1 - t) * frac * FPS);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <FontFaces />
      <Sequence from={f - L} durationInFrames={Math.round((t1 - t) * FPS) + 2}><Shot i={i} /></Sequence>
      <div style={{ position: 'absolute', left: 10, bottom: 6, fontFamily: 'monospace', fontSize: 26, color: '#ff0', background: 'rgba(0,0,0,.6)', padding: '2px 8px' }}>#{i} {(t + L / FPS).toFixed(1)}s</div>
    </AbsoluteFill>
  );
};
export const CVQ_N = CV_SHOTS.length * 2;
