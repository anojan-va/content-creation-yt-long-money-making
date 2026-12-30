// Video 8 master timeline: every shot starts just before the word that introduces it (searched in order through the transcript).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import wordsData from '../sp_words.json';
import { C, FPS, EASE, ramp, mix, FontFaces, cue, CUR, Strip } from './sp';
import type { ShotP } from './sp';
import { Intro, K1, K2, K3, K4, K5, K6, K7, K8, K9, K10, A2, A3, A4, A5, A6, B2, B3, B4, B5, B6, B7, B8 } from './A';
import { C2, C3, C4, C5, D2, D3, D4, D5, D6, D7, E2, E3, E4, E5, E6, F2, F3, F4, F5, F6, G2, G3, G4, G5, Z1, Z2, Z3, Z4, Z5, Z6 } from './B';

type Sec = { id: string; start: number; end: number };
const SECS: Sec[] = (wordsData as unknown as { sections: Sec[] }).sections;
const S = (id: string) => SECS.find((s) => s.id === id)!.start;
const DURATION = (wordsData as unknown as { duration: number }).duration;
const SUB = ['find the topic', 'the story', 'the hook', 'the one that caught me', 'every claim gets a source', 'the edit', 'before you hit publish'];
const intro = (n: number): React.FC<ShotP> => (p) => <Intro {...p} n={n} sub={SUB[n - 1]} />;
type Spec = { sec: string } | { w: string; lead?: number };
const PLAN: [Spec, React.FC<ShotP>][] = [
  [{ sec: 'cold' }, K1], [{ w: "that's" }, K2], [{ w: 'it', lead: -0.6 }, K3], [{ w: 'every' }, K4], [{ w: 'not' }, K5], [{ w: 'from' }, K6],
  [{ w: "i'm" }, K7], [{ w: 'one' }, K8], [{ w: 'and' }, K9], [{ w: "they're" }, K10],
  [{ sec: 'p1' }, intro(1)], [{ w: 'but' }, A2], [{ w: 'so' }, A3], [{ w: "that's" }, A4], [{ w: 'not' }, A5], [{ w: "that's" }, A6],
  [{ sec: 'p2' }, intro(2)], [{ w: 'ask' }, B2], [{ w: 'so' }, B3], [{ w: 'six' }, B4], [{ w: 'then' }, B5], [{ w: 'for' }, B6], [{ w: 'small,' }, B7], [{ w: 'claude' }, B8],
  [{ sec: 'p3' }, intro(3)], [{ w: 'more' }, C2], [{ w: 'line' }, C3], [{ w: 'no' }, C4], [{ w: 'and' }, C5],
  [{ sec: 'p4' }, intro(4)], [{ w: 'you' }, D2], [{ w: 'when' }, D3], [{ w: 'different' }, D4], [{ w: "youtube's" }, D5], [{ w: 'so,' }, D6], [{ w: "it's" }, D7],
  [{ sec: 'p5' }, intro(5)], [{ w: 'for' }, E2], [{ w: 'ai' }, E3], [{ w: "it's" }, E4], [{ w: 'views' }, E5], [{ w: 'wrong' }, E6],
  [{ sec: 'p6' }, intro(6)], [{ w: 'the' , lead: 0.15 }, F2], [{ w: 'so' }, F3], [{ w: 'start' }, F4], [{ w: "that's" }, F5], [{ w: "it's" }, F6],
  [{ sec: 'p7' }, intro(7)], [{ w: 'check' }, G2], [{ w: 'swearing' }, G3], [{ w: 'i' }, G4], [{ w: 'because' }, G5],
  [{ sec: 'end' }, Z1], [{ w: "it's", lead: 0.15 }, Z2], [{ w: 'because' }, Z3], [{ w: 'all' }, Z4], [{ w: 'copy' }, Z5], [{ w: 'the' }, Z6],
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
export const SP_END = DURATION;
export const SP_SHOTS = PLAN.map(([, C2], i) => [starts[i], C2, secOf[i], first[i]] as [number, React.FC<ShotP>, string, boolean]);
// section change: the old frame slides down like a card going back into the box; the new one comes up from below
const Deal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame(); const k = ramp(f, 0, 0.5 * FPS, EASE.out);
  return <AbsoluteFill style={{ transform: `translateY(${(1 - k) * 1080}px) rotate(${(1 - k) * 3}deg)`, transformOrigin: '50% 100%' }}>{children}</AbsoluteFill>;
};
// in-section cut: a short slide-settle plus a slow push-in, so a frame never sits still
const Settle: React.FC<{ children: React.ReactNode; dur: number; cut?: boolean; dir: number }> = ({ children, dur, cut = true, dir }) => {
  const f = useCurrentFrame(); const k = cut ? ramp(f, 0, 8, EASE.out) : 1;
  const drift = 0.03 * Math.min(1, f / Math.max(1, dur));
  return <AbsoluteFill style={{ transform: `translateX(${(1 - k) * 40 * dir}px) scale(${1 + drift})`, transformOrigin: '50% 45%', opacity: mix(0.4, 1, k) }}>{children}</AbsoluteFill>;
};
const Shot: React.FC<{ i: number }> = ({ i }) => {
  const [t, Comp, sec, isFirst] = SP_SHOTS[i];
  const t1 = i + 1 < SP_SHOTS.length ? SP_SHOTS[i + 1][0] : SP_END;
  CUR.t0 = t; CUR.t1 = t1; CUR.name = `#${i} ${sec}`;
  const m = /^p(\d)$/.exec(sec);
  const dur = Math.round((t1 - t) * FPS);
  const comp = <AbsoluteFill style={{ background: C.ground }}><Settle dur={dur} cut={!isFirst && i > 0} dir={i % 2 ? 1 : -1}><Comp t0={t} t1={t1} /></Settle>{m && !isFirst && <Strip n={+m[1]} />}</AbsoluteFill>;
  return isFirst ? <Deal>{comp}</Deal> : comp;
};
export const SP: React.FC = () => (
  <AbsoluteFill style={{ background: C.deep }}>
    <FontFaces />
    {SP_SHOTS.map(([t], i) => {
      const t1 = i + 1 < SP_SHOTS.length ? SP_SHOTS[i + 1][0] : SP_END;
      const from = Math.round(t * FPS), dur = Math.round(t1 * FPS) - from;
      // section intros overlap the previous shot by their slide-in, so keep the previous one underneath
      const tail = i + 1 < SP_SHOTS.length && SP_SHOTS[i + 1][3] ? 15 : 0;
      return <Sequence key={i} from={from} durationInFrames={dur + tail}><Shot i={i} /></Sequence>;
    })}
  </AbsoluteFill>
);
// QC: frame 2k = shot k at 35 %, 2k+1 = at 85 %
export const SPQ: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.floor(f / 2), frac = f % 2 ? 0.85 : 0.35;
  if (i >= SP_SHOTS.length) return null;
  const [t] = SP_SHOTS[i];
  const t1 = i + 1 < SP_SHOTS.length ? SP_SHOTS[i + 1][0] : SP_END;
  const L = Math.round((t1 - t) * frac * FPS);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <FontFaces />
      <Sequence from={f - L} durationInFrames={Math.round((t1 - t) * FPS) + 2}><Shot i={i} /></Sequence>
      <div style={{ position: 'absolute', left: 10, bottom: 6, fontFamily: 'monospace', fontSize: 26, color: '#ff0', background: 'rgba(0,0,0,.6)', padding: '2px 8px' }}>#{i} {(t + L / FPS).toFixed(1)}s</div>
    </AbsoluteFill>
  );
};
export const SPQ_N = SP_SHOTS.length * 2;
