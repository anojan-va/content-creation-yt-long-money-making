// Video 3 master timeline: every shot starts on its first spoken word, searched in order through the transcript.
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import wordsData from '../wi_words.json';
import { FPS, FontFaces, cue, CUR } from './wi';
import { H1, H2, H3, Reel, M1, M2, M3, M4, M5, T1, T2, T3, T4, T5, T6 } from './A';
import type { ShotP } from './A';
import { N1, N2, I1, I2, I3, S1, S2, S3, S4, S5 } from './B';
import { V1, V2, SH1, SH2, SH3, B1, B2, B3, B4 } from './C';
import { R1, R2, RS1, RS2, MS1, MS2, MS3, MS4, MS5, RC1, RC2 } from './D';

type Sec = { id: string; start: number; end: number };
const SECS: Sec[] = (wordsData as unknown as { sections: Sec[] }).sections;
export const S = (id: string) => SECS.find((s) => s.id === id)!.start;
const DURATION = (wordsData as unknown as { duration?: number }).duration;
// spec: [section start] or [first word, lead seconds]
type Spec = { sec: string } | { w: string; lead?: number };
const PLAN: [Spec, React.FC<ShotP>][] = [
  [{ sec: 'hook' }, H1], [{ w: 'shorts', lead: 0.25 }, H2], [{ w: 'by', lead: 0.3 }, H3], [{ sec: 'reel' }, Reel],
  [{ sec: 'made' }, M1], [{ w: "didn't", lead: 0.35 }, M2], [{ w: 'kind', lead: 0.5 }, M3], [{ w: 'most', lead: 0.35 }, M4], [{ w: 'video', lead: 0.55 }, M5],
  [{ sec: 'trap' }, T1], [{ w: 'most', lead: 0.15 }, T2], [{ w: 'thing', lead: 0.3 }, T3], [{ w: 'viewers', lead: 0.3 }, T4], [{ w: 'going', lead: 0.5 }, T5], [{ w: 'way', lead: 0.3 }, T6],
  [{ sec: 'need' }, N1], [{ w: "don't", lead: 0.35 }, N2],
  [{ sec: 'install' }, I1], [{ w: 'copy', lead: 0.5 }, I2], [{ w: 'once', lead: 0.1 }, I3],
  [{ sec: 'script' }, S1], [{ w: 'now', lead: 0.1 }, S2], [{ w: 'part', lead: 0.4 }, S3], [{ w: 'example', lead: 0.4 }, S4], [{ w: 'before', lead: 0.55 }, S5],
  [{ sec: 'voice' }, V1], [{ w: 'either', lead: 0.1 }, V2],
  [{ sec: 'shots' }, SH1], [{ w: 'wind', lead: 0.6 }, SH2], [{ w: "you'll", lead: 0.1 }, SH3],
  [{ sec: 'build' }, B1], [{ w: "doesn't", lead: 0.45 }, B2], [{ w: 'text', lead: 0.9 }, B3], [{ w: 'looking', lead: 0.1 }, B4],
  [{ sec: 'render' }, R1], [{ w: 'when', lead: 0.1 }, R2],
  [{ sec: 'result' }, RS1], [{ w: 'because', lead: 0.5 }, RS2],
  [{ sec: 'missing' }, MS1], [{ w: 'help', lead: 0.9 }, MS2], [{ w: 'pay', lead: 1.0 }, MS3], [{ w: 'three', lead: 1.0 }, MS4], [{ w: 'skill', lead: 0.4 }, MS5],
  [{ sec: 'recap' }, RC1], [{ w: 'anyone', lead: 0.1 }, RC2],
];
const starts: number[] = [];
{
  let after = 0;
  for (const [sp] of PLAN) {
    let t: number;
    if ('sec' in sp) { t = sp.sec === 'hook' ? 0 : S(sp.sec) - (sp.sec === 'reel' ? 0 : 0.25); after = Math.max(t, 0) + 0.3; }
    else { const w = cue(sp.w, after); t = w - (sp.lead ?? 0.15); after = w + 0.05; }
    starts.push(t);
  }
}
export const WI_END = DURATION ?? SECS[SECS.length - 1].end + 1.2;
export const WI_SHOTS = PLAN.map(([, C], i) => [starts[i], C] as [number, React.FC<ShotP>]);
export const WI: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <FontFaces />
    {WI_SHOTS.map(([t, Comp], i) => {
      const t1 = i + 1 < WI_SHOTS.length ? WI_SHOTS[i + 1][0] : WI_END;
      const from = Math.round(t * FPS), dur = Math.round(t1 * FPS) - from;
      const Guard: React.FC = () => { CUR.t0 = t; CUR.t1 = t1; CUR.name = `#${i} ${Comp.name}`; return <Comp t0={t} t1={t1} />; };
      return <Sequence key={i} from={from} durationInFrames={dur}><Guard /></Sequence>;
    })}
  </AbsoluteFill>
);

// QC sheet: frame 2k = shot k at 30% of its length, frame 2k+1 = at 80%. Logs CUEWARN lines for cues outside a shot.
export const WIQ: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.floor(f / 2), frac = f % 2 ? 0.8 : 0.3;
  if (i >= WI_SHOTS.length) return null;
  const [t, Comp] = WI_SHOTS[i];
  const t1 = i + 1 < WI_SHOTS.length ? WI_SHOTS[i + 1][0] : WI_END;
  const L = Math.round((t1 - t) * frac * FPS);
  CUR.t0 = t; CUR.t1 = t1; CUR.name = `#${i}`;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <FontFaces />
      <Sequence from={f - L} durationInFrames={Math.round((t1 - t) * FPS) + 2}><Comp t0={t} t1={t1} /></Sequence>
      <div style={{ position: 'absolute', left: 10, top: 6, fontFamily: 'monospace', fontSize: 26, color: '#ff0', background: 'rgba(0,0,0,.6)', padding: '2px 8px' }}>#{i} {(t + L / FPS).toFixed(1)}s</div>
    </AbsoluteFill>
  );
};
export const WIQ_N = WI_SHOTS.length * 2;
