// Video 4 master timeline: every shot starts on its first spoken word (searched in order through the transcript).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import wordsData from '../hs_words.json';
import { FPS, FontFaces, cue, CUR, Hud, DoorCrack } from './hs';
import type { ShotP } from './hs';
import { C1, C2, C3, C4, C5, C6, C7, C8, C9, Story, T1, T2, T3, T4, T5, T6, T7, T8, T9 } from './A';
import { SU1, SU2, SU3, SU4, SU5, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, R1, R2, R3, R4 } from './B';
import { H1, H2, H3, H4, H5, H6, D1, D2, D3, D4, D5, SI1, SI2, SI3, SI4 } from './C';
import { A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, E1, E2, E3 } from './D';

type Sec = { id: string; start: number; end: number };
const SECS: Sec[] = (wordsData as unknown as { sections: Sec[] }).sections;
const S = (id: string) => SECS.find((s) => s.id === id)!.start;
const DURATION = (wordsData as unknown as { duration: number }).duration;
type Spec = { sec: string } | { w: string; lead?: number };
const PLAN: [Spec, React.FC<ShotP>][] = [
  [{ sec: 'cold' }, C1], [{ w: 'then', lead: 0.3 }, C2], [{ w: 'called', lead: 1.6 }, C3], [{ w: 'same', lead: 0.3 }, C4], [{ w: 'three', lead: 0.3 }, C5],
  [{ w: "that's", lead: 0.3 }, C6], [{ w: 'wearing', lead: 1.4 }, C7], [{ w: 'so', lead: 0.35 }, C8], [{ w: 'this', lead: 0.3 }, C9],
  [{ sec: 'story' }, Story],
  [{ sec: 'turn' }, T1], [{ w: 'was', lead: 0.4 }, T2], [{ w: 'that', lead: 0.3 }, T3], [{ w: 'no', lead: 0.5 }, T4], [{ w: 'claude', lead: 0.3 }, T5],
  [{ w: 'kind', lead: 0.6 }, T6], [{ w: 'people', lead: 0.3 }, T7], [{ w: 'upload', lead: 0.6 }, T8], [{ w: "i'll", lead: 0.7 }, T9],
  [{ sec: 'setup' }, SU1], [{ w: 'runs', lead: 0.4 }, SU2], [{ w: 'add', lead: 0.3 }, SU3], [{ w: 'copies', lead: 0.3 }, SU4], [{ w: 'background', lead: 0.4 }, SU5],
  [{ sec: 'prompt' }, P1], [{ w: 'first', lead: 0.3 }, P2], [{ w: 'then', lead: 0.3 }, P3], [{ w: 'then', lead: 0.3 }, P4], [{ w: 'then', lead: 0.3 }, P5],
  [{ w: 'then', lead: 0.3 }, P6], [{ w: 'last', lead: 1.0 }, P7], [{ w: "here's", lead: 0.3 }, P8], [{ w: 'closet', lead: 0.5 }, P9], [{ w: 'small', lead: 0.4 }, P10],
  [{ w: 'oh', lead: 0.3 }, P11], [{ w: 'my', lead: 0.3 }, P12],
  [{ sec: 'read' }, R1], [{ w: 'either', lead: 0.3 }, R2], [{ w: 'and', lead: 0.3 }, R3], [{ w: 'claude', lead: 0.3 }, R4],
  [{ sec: 'hide' }, H1], [{ w: 'claude', lead: 0.3 }, H2], [{ w: 'when', lead: 0.3 }, H3], [{ w: 'when', lead: 0.3 }, H4], [{ w: 'handprints', lead: 0.5 }, H5], [{ w: 'whatever', lead: 0.3 }, H6],
  [{ sec: 'dark' }, D1], [{ w: 'and', lead: 0.3 }, D2], [{ w: 'so', lead: 0.3 }, D3], [{ w: 'story', lead: 0.7 }, D4], [{ w: 'fixing', lead: 0.3 }, D5],
  [{ sec: 'silence' }, SI1], [{ w: "there's", lead: 0.3 }, SI2], [{ w: 'right', lead: 0.3 }, SI3], [{ w: 'skill', lead: 0.6 }, SI4],
  [{ sec: 'ads' }, A1], [{ w: 'advertiser', lead: 0.5 }, A2], [{ w: 'but', lead: 0.3 }, A3], [{ w: 'those', lead: 0.5 }, A4], [{ w: 'notice', lead: 0.3 }, A5],
  [{ w: 'other', lead: 0.9 }, A6], [{ w: "youtube's", lead: 0.3 }, A7], [{ w: 'channel', lead: 0.5 }, A8], [{ w: 'goes', lead: 0.8 }, A9], [{ w: 'write', lead: 0.5 }, A10],
  [{ sec: 'end' }, E1], [{ w: 'scariest', lead: 0.4 }, E2], [{ w: "that's", lead: 0.5 }, E3],
];
const starts: number[] = []; const secOf: string[] = [];
{
  let after = 0, sec = 'cold';
  for (const [sp] of PLAN) {
    let t: number;
    if ('sec' in sp) { sec = sp.sec; t = sp.sec === 'cold' ? 0 : S(sp.sec) - (sp.sec === 'story' ? 0 : 0.25); after = Math.max(t, 0) + 0.3; }
    else { const w = cue(sp.w, after); t = w - (sp.lead ?? 0.15); after = w + 0.12; }
    starts.push(t); secOf.push(sec);
  }
}
const LABEL: Record<string, string> = { cold: 'CASE · THE BABY MONITOR', turn: 'DEBRIEF · THE SECOND KNOCK', setup: 'FILE 00 · SETUP', prompt: 'FILE 01 · THE PROMPT', read: 'FILE 02 · THE VOICE', hide: 'FILE 03 · THE CAMERA', dark: 'FILE 03 · THE CHECK', silence: 'FILE 04 · THE SOUND', ads: 'FILE 05 · THE RULES', end: 'CASE CLOSED' };
const NO_HUD = new Set([C8, C9, Story, H6, E2, E3] as React.FC<ShotP>[]);
const CRACK = new Set([SU1, P1, R1, H1, D1, SI1, A1, E1, T1] as React.FC<ShotP>[]);
export const HS_END = DURATION;
export const HS_SHOTS = PLAN.map(([, C], i) => [starts[i], C, secOf[i]] as [number, React.FC<ShotP>, string]);
const Shot: React.FC<{ i: number }> = ({ i }) => {
  const [t, Comp, sec] = HS_SHOTS[i];
  const t1 = i + 1 < HS_SHOTS.length ? HS_SHOTS[i + 1][0] : HS_END;
  CUR.t0 = t; CUR.t1 = t1; CUR.name = `#${i} ${sec}`;
  return (
    <AbsoluteFill>
      <Comp t0={t} t1={t1} />
      {!NO_HUD.has(Comp) && <Hud label={LABEL[sec]} />}
      {CRACK.has(Comp) && <DoorCrack t0={t} />}
    </AbsoluteFill>
  );
};
export const HS: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <FontFaces />
    {HS_SHOTS.map(([t], i) => {
      const t1 = i + 1 < HS_SHOTS.length ? HS_SHOTS[i + 1][0] : HS_END;
      const from = Math.round(t * FPS), dur = Math.round(t1 * FPS) - from;
      return <Sequence key={i} from={from} durationInFrames={dur}><Shot i={i} /></Sequence>;
    })}
  </AbsoluteFill>
);
// QC: frame 2k = shot k at 30 %, 2k+1 = at 80 %
export const HSQ: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.floor(f / 2), frac = f % 2 ? 0.8 : 0.3;
  if (i >= HS_SHOTS.length) return null;
  const [t] = HS_SHOTS[i];
  const t1 = i + 1 < HS_SHOTS.length ? HS_SHOTS[i + 1][0] : HS_END;
  const L = Math.round((t1 - t) * frac * FPS);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <FontFaces />
      <Sequence from={f - L} durationInFrames={Math.round((t1 - t) * FPS) + 2}><Shot i={i} /></Sequence>
      <div style={{ position: 'absolute', left: 10, bottom: 6, fontFamily: 'monospace', fontSize: 26, color: '#ff0', background: 'rgba(0,0,0,.6)', padding: '2px 8px' }}>#{i} {(t + L / FPS).toFixed(1)}s</div>
    </AbsoluteFill>
  );
};
export const HSQ_N = HS_SHOTS.length * 2;
