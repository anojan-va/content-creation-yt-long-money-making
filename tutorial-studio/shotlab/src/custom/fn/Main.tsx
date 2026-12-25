// Video 6 master timeline: every shot starts just before the word that introduces it (searched in order through the transcript).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import wordsData from '../fn_words.json';
import { C, F, FPS, EASE, ramp, NICHE, FontFaces, cue, CUR } from './fn';
import type { ShotP } from './fn';
import { K1, K2, K3, K4, K5, K6, K7, K8, K9, K10, K11, H1, H2, H3, H4 } from './A';
import { A1, A2, A3, A4, A5, A6, B1, B2, B3, B4, B5, C1, C2, C3, C4, C5, C6, C7, D1, D2, D3, D4 } from './B';
import { E1, E2, E3, E4, E5, F1, F2, F3, F4, F5, G1, G2, G3, G4, G5, T1, T2, T3, T4, T5, Z1, Z2, Z3, Z4 } from './C';

type Sec = { id: string; start: number; end: number };
const SECS: Sec[] = (wordsData as unknown as { sections: Sec[] }).sections;
const S = (id: string) => SECS.find((s) => s.id === id)!.start;
const DURATION = (wordsData as unknown as { duration: number }).duration;
type Spec = { sec: string } | { w: string; lead?: number };
const PLAN: [Spec, React.FC<ShotP>][] = [
  [{ sec: 'cold' }, K1], [{ w: "that's", lead: 0.3 }, K2], [{ w: 'viewers', lead: 0.3 }, K3], [{ w: 'and', lead: 0.3 }, K4], [{ w: 'but', lead: 0.25 }, K5],
  [{ w: 'this', lead: 0.2 }, K6], [{ w: 'horror', lead: 0.5 }, K7], [{ w: 'so', lead: 0.3 }, K8], [{ w: 'so', lead: 0.3 }, K9], [{ w: 'then', lead: 0.3 }, K10], [{ w: 'by', lead: 0.3 }, K11],
  [{ sec: 'how' }, H1], [{ w: 'slideshows', lead: 0.3 }, H2], [{ w: 'so', lead: 0.3 }, H3], [{ w: 'one', lead: 0.3 }, H4],
  [{ sec: 'n1' }, A1], [{ w: 'small', lead: 0.4 }, A2], [{ w: 'same', lead: 0.6 }, A3], [{ w: 'what', lead: 0.3 }, A4], [{ w: 'but', lead: 0.3 }, A5], [{ w: 'claude', lead: 0.3 }, A6],
  [{ sec: 'n2' }, B1], [{ w: 'a', lead: 0.3 }, B2], [{ w: 'why', lead: 0.3 }, B3], [{ w: 'where', lead: 0.3 }, B4], [{ w: 'and', lead: 0.3 }, B5],
  [{ sec: 'n3' }, C1], [{ w: "youtube's", lead: 0.3 }, C2], [{ w: 'now', lead: 0.3 }, C3], [{ w: 'trick', lead: 0.6 }, C4], [{ w: 'fear', lead: 0.5 }, C5], [{ w: 'trap', lead: 0.4 }, C6], [{ w: '10', lead: 0.3 }, C7],
  [{ sec: 'n4' }, D1], [{ w: 'urban', lead: 0.3 }, D2], [{ w: 'and', lead: 0.3 }, D3], [{ w: 'claude', lead: 0.3 }, D4],
  [{ sec: 'n5' }, E1], [{ w: 'jayce', lead: 0.3 }, E2], [{ w: 'people', lead: 0.3 }, E3], [{ w: 'trap', lead: 0.4 }, E4], [{ w: 'check', lead: 0.3 }, E5],
  [{ sec: 'n6' }, F1], [{ w: "that's", lead: 0.3 }, F2], [{ w: 'wizards', lead: 0.3 }, F3], [{ w: 'now', lead: 0.3 }, F4], [{ w: 'so', lead: 0.3 }, F5],
  [{ sec: 'n7' }, G1], [{ w: 'get', lead: 0.3 }, G2], [{ w: 'but', lead: 0.3 }, G3], [{ w: 'trap', lead: 0.5 }, G4], [{ w: 'a', lead: 0.3 }, G5],
  [{ sec: 'thread' }, T1], [{ w: 'every', lead: 0.3 }, T2], [{ w: 'template', lead: 0.5 }, T3], [{ w: 'and', lead: 0.3 }, T4], [{ w: 'if', lead: 0.3 }, T5],
  [{ sec: 'end' }, Z1], [{ w: 'give', lead: 0.3 }, Z2], [{ w: 'run', lead: 0.3 }, Z3], [{ w: 'pick', lead: 0.3 }, Z4],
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
export const FN_END = DURATION;
export const FN_SHOTS = PLAN.map(([, C2], i) => [starts[i], C2, secOf[i], first[i]] as [number, React.FC<ShotP>, string, boolean]);
// section change: the new table slides over the old one like a card pushed across felt (niche sections deal their own card)
const Push: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame();
  if (!on) return <>{children}</>;
  const k = ramp(f, 0, 0.4 * FPS, EASE.snappy);
  return <AbsoluteFill style={{ background: '#0A0C0E' }}><AbsoluteFill style={{ transform: `translateX(${(1 - k) * 1920}px)`, boxShadow: '-40px 0 80px rgba(0,0,0,.6)' }}>{children}</AbsoluteFill></AbsoluteFill>;
};
// progress pips (top right) during the 7 niches
const Pips: React.FC<{ sec: string }> = ({ sec }) => {
  const m = /^n(\d)$/.exec(sec); if (!m) return null; const cur = +m[1] - 1;
  return (
    <div style={{ position: 'absolute', right: 40, top: 30, display: 'flex', gap: 8, alignItems: 'center' }}>
      {NICHE.map((nc, i) => <div key={i} style={{ width: i === cur ? 46 : 16, height: 22, borderRadius: 5, background: i <= cur ? nc.col : 'rgba(255,255,255,.14)', opacity: i < cur ? 0.55 : 1 }} />)}
      <div style={{ fontFamily: F.mono, fontSize: 18, color: C.mute, marginLeft: 8 }}>{NICHE[cur].n}/07</div>
    </div>
  );
};
const Shot: React.FC<{ i: number }> = ({ i }) => {
  const [t, Comp, sec, isFirst] = FN_SHOTS[i];
  const t1 = i + 1 < FN_SHOTS.length ? FN_SHOTS[i + 1][0] : FN_END;
  CUR.t0 = t; CUR.t1 = t1; CUR.name = `#${i} ${sec}`;
  return (
    <Push on={isFirst && !/^n\d$/.test(sec)}>
      <AbsoluteFill><Comp t0={t} t1={t1} /><Pips sec={sec} /></AbsoluteFill>
    </Push>
  );
};
export const FN: React.FC = () => (
  <AbsoluteFill style={{ background: C.table }}>
    <FontFaces />
    {FN_SHOTS.map(([t], i) => {
      const t1 = i + 1 < FN_SHOTS.length ? FN_SHOTS[i + 1][0] : FN_END;
      const from = Math.round(t * FPS), dur = Math.round(t1 * FPS) - from;
      return <Sequence key={i} from={from} durationInFrames={dur}><Shot i={i} /></Sequence>;
    })}
  </AbsoluteFill>
);
// QC: frame 2k = shot k at 35 %, 2k+1 = at 85 %
export const FNQ: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.floor(f / 2), frac = f % 2 ? 0.85 : 0.35;
  if (i >= FN_SHOTS.length) return null;
  const [t] = FN_SHOTS[i];
  const t1 = i + 1 < FN_SHOTS.length ? FN_SHOTS[i + 1][0] : FN_END;
  const L = Math.round((t1 - t) * frac * FPS);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <FontFaces />
      <Sequence from={f - L} durationInFrames={Math.round((t1 - t) * FPS) + 2}><Shot i={i} /></Sequence>
      <div style={{ position: 'absolute', left: 10, bottom: 6, fontFamily: 'monospace', fontSize: 26, color: '#ff0', background: 'rgba(0,0,0,.6)', padding: '2px 8px' }}>#{i} {(t + L / FPS).toFixed(1)}s</div>
    </AbsoluteFill>
  );
};
export const FNQ_N = FN_SHOTS.length * 2;
