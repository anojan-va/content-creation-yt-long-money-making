// Video 4, shots for "ads" (does YouTube pay for horror?) and "end".
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, F, FPS, EASE, mix, cue, useShot, Board, Paper, Polaroid, Typed, Scrawl, Stamp, Marker, Ring, Str, Quote, FileCard } from './hs';
import type { ShotP } from './hs';
import { Sheet, Wall } from './A';

const sk = (t: string) => `hs/sk_${t}.jpg`;
const SRC = 'support.google.com/youtube/answer/6162278 · Advertiser-friendly content guidelines';

export const A1: React.FC<ShotP> = ({ t0 }) => {
  const y = cue('yes', t0), st = cue('strict', t0);
  return (
    <Board>
      <FileCard t0={t0} n="05" title="Does YouTube even pay for horror?" />
      <Stamp text="yes" x={1500} y={860} at={y} t0={t0} size={110} rot={-8} col="#3f8f5a" />
      <Scrawl text="…but it's strict" x={300} y={880} at={st - 0.2} t0={t0} size={66} col={C.bone} />
    </Board>
  );
};
// A2: the help page itself, then the full-ads line, typed with its source
export const A2: React.FC<ShotP> = ({ t0 }) => {
  const d = cue('dramatized', t0);
  const { p } = useShot(t0);
  return (
    <Board>
      <div style={{ position: 'absolute', left: 260, top: 70, width: 1400, transform: `rotate(-1deg) translateY(${mix(40, 0, p(t0, 0.5))}px)`, opacity: p(t0, 0.4) * (1 - 0.6 * p(d - 0.3, 0.5)), boxShadow: '0 30px 60px rgba(0,0,0,.6)' }}>
        <Img src={staticFile('hs/pol_top.jpg')} style={{ width: 1400 }} />
      </div>
      <Quote t0={t0} at={d - 0.4} x={250} y={560} w={1420} size={48} text="Dramatized content depicting non-graphic violence or graphic violence." mark={d + 0.2} src={`${SRC} · can earn ad revenue`} />
      <Stamp text="full ads" x={1480} y={900} at={cue('full', t0)} t0={t0} size={64} rot={8} col="#3f8f5a" />
    </Board>
  );
};
// A3: but a focus on blood and gore: no ads
export const A3: React.FC<ShotP> = ({ t0 }) => {
  const g = cue('gore', t0);
  return (
    <Board>
      <Quote t0={t0} at={t0} x={250} y={280} w={1420} size={48} text="Focus on blood, guts, gore, bodily fluids (human or animal), crime scenes or accident photos with little to no context." mark={g - 0.3} src={`${SRC} · no ad revenue`} />
      <Stamp text="no ads" x={1380} y={820} at={cue('no', g)} t0={t0} size={110} rot={-6} />
    </Board>
  );
};
// A4: the rules cover your thumbnail and title too
export const A4: React.FC<ShotP> = ({ t0 }) => {
  const th = cue('thumbnail', t0), ti = cue('title', t0);
  return (
    <Board>
      <Quote t0={t0} at={t0} x={250} y={150} w={1420} size={42} text="Our policies apply to all portions of your content (video, Short, or live stream, thumbnail, title, description, and tags)." mark={th - 0.4} src={SRC} />
      <Paper x={420} y={620} w={560} h={330} rot={-3} at={th} t0={t0} pin tone="#2a241d" style={{ padding: 26 }}>
        <div style={{ width: '100%', height: '100%', background: '#0e0c0a', border: `3px dashed ${C.bone}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.type, fontSize: 44, color: C.bone }}>THUMBNAIL</div>
      </Paper>
      <Paper x={1060} y={690} w={600} h={180} rot={2} at={ti} t0={t0} pin style={{ padding: '40px 40px' }}>
        <div style={{ fontFamily: F.type, fontSize: 44, color: C.ink }}>TITLE</div>
      </Paper>
    </Board>
  );
};
// A5: notice something? the two rules on two cards slide together into one
export const A5: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const same = cue('same', t0), sc = cue('scary', t0);
  const m = p(same, 0.8, EASE.smooth);
  const Card = ({ side, title, sub }: { side: number; title: string; sub: string }) => (
    <div style={{ position: 'absolute', left: 960 - 380 + side * mix(470, 0, m), top: 300, width: 760, height: 420, transform: `rotate(${side * mix(4, 0, m)}deg)`, opacity: side > 0 ? 1 - m * 0.95 : 1, background: `linear-gradient(170deg, ${C.paper}, ${C.paper2})`, boxShadow: '0 30px 60px rgba(0,0,0,.6)', padding: '60px 60px' }}>
      <div style={{ fontFamily: F.type, fontSize: 32, color: 'rgba(28,24,19,.6)' }}>{sub}</div>
      <div style={{ marginTop: 20, fontFamily: F.serif, fontSize: 96, lineHeight: 1, color: C.ink }}>{title}</div>
    </div>
  );
  return (
    <Board>
      <Card side={-1} title="Don't show it." sub="KEEPS YOUR ADS" />
      <Card side={1} title="Don't show it." sub="MAKES IT SCARY" />
      <Stamp text="same rule" x={960} y={830} at={sc - 0.3} t0={t0} size={100} rot={-5} />
    </Board>
  );
};
// A6: the other problem: the four baby monitors again
export const A6: React.FC<ShotP> = ({ t0 }) => (
  <Board>
    {[0, 1, 2, 3].map((i) => <Sheet key={i} i={i} t0={t0} at={t0 + 0.2 + i * 0.35} hiTitle={cue('monitors', t0) - 0.3 + i * 0.1} />)}
  </Board>
);
// A7: the monetization policy, by name (captured page; the line is highlighted where it really is)
export const A7: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const ms = cue('mass', t0);
  const sc = 1500 / 1900;
  return (
    <Board>
      <Paper x={210} y={250} w={1500} h={430 * sc + 110} rot={-0.8} at={t0} t0={t0} tone="#fff" style={{ padding: 0 }}>
        <div style={{ position: 'relative' }}>
          <Img src={staticFile('hs/pol_mass_crop.jpg')} style={{ width: 1500, display: 'block' }} />
          <div style={{ position: 'absolute', left: 118 * sc, top: 78 * sc, width: 726 * sc * p(ms - 0.2, 0.6, EASE.out), height: 36 * sc + 6, background: 'rgba(255,180,92,.55)' }} />
        </div>
        <div style={{ padding: '18px 26px', fontFamily: F.mono, fontSize: 22, color: 'rgba(28,24,19,.6)' }}>support.google.com/youtube/answer/1311392 · YouTube channel monetization policies</div>
      </Paper>
      <Scrawl text="mass-produced · repetitive" x={560} y={820} at={ms + 0.3} t0={t0} size={76} under />
    </Board>
  );
};
export const A8: React.FC<ShotP> = ({ t0 }) => <Wall t0={t0} zoomFrom={1.1} stamp={{ text: 'exactly that', at: cue('exactly', t0) }} />;
// A9: reading out someone else's Reddit story (a mock post, labelled as an example)
export const A9: React.FC<ShotP> = ({ t0 }) => {
  const th = cue('theirs', t0);
  return (
    <Board>
      <Paper x={400} y={170} w={1120} h={640} rot={-1.5} at={t0} t0={t0} tone="#f6f7f8" style={{ padding: '44px 54px' }}>
        <div style={{ fontFamily: F.sans, fontSize: 26, color: '#787c7e' }}>Posted by a stranger · 3 yr. ago <span style={{ marginLeft: 20, padding: '2px 10px', border: '2px solid #787c7e', borderRadius: 6, fontSize: 20 }}>EXAMPLE</span></div>
        <div style={{ marginTop: 18, fontFamily: F.sans, fontWeight: 700, fontSize: 52, color: '#1a1a1b' }}>Something kept knocking on my wall every night</div>
        <div style={{ marginTop: 18, height: 280, background: 'repeating-linear-gradient(180deg, rgba(26,26,27,.16) 0 4px, transparent 4px 40px)' }} />
      </Paper>
      <Stamp text="theirs, not yours" x={960} y={560} at={th - 0.3} t0={t0} size={90} rot={-7} />
    </Board>
  );
};
// A10: write your own (handwritten checklist)
export const A10: React.FC<ShotP> = ({ t0 }) => {
  const a = cue('write', t0), b = cue('details', t0), c = cue('true', t0);
  return (
    <Board>
      <Paper x={460} y={140} w={1000} h={780} rot={1.2} at={t0} t0={t0} tone="#efe3a8" style={{ padding: '60px 70px' }}>
        <div style={{ fontFamily: F.type, fontSize: 32, color: 'rgba(28,24,19,.6)' }}>BEFORE YOU UPLOAD</div>
      </Paper>
      <Scrawl text="☐ write your own story" x={560} y={330} at={a - 0.2} t0={t0} size={84} col={C.ink} rot={1} />
      <Scrawl text="☐ your own small details" x={560} y={500} at={b - 0.4} t0={t0} size={84} col={C.ink} rot={1} />
      <Scrawl text="☐ not “true” if it isn't" x={560} y={670} at={c - 0.4} t0={t0} size={84} col={C.rust} rot={1} />
    </Board>
  );
};

// ── end: the board with everything on it, then the last line over the closet door, then the door shuts
export const E1: React.FC<ShotP> = ({ t0 }) => {
  const items: [string, string, number][] = [
    ['one shape', '2.0', cue('shape', t0)], ['one detail only you would know', '29.7', cue('detail', t0)],
    ['a quiet voice', '19.4', cue('quiet', t0)], ['a camera that looks away', '27.8', cue('camera', t0)], ['one sound in the silence', '41.8', cue('sound', t0)],
  ];
  const pos: [number, number, number][] = [[90, 110, -3], [700, 80, 2], [1310, 130, -1.5], [330, 560, 2.5], [1000, 580, -2]];
  return (
    <Board>
      {items.map(([cap, s, at], i) => <Polaroid key={i} x={pos[i][0]} y={pos[i][1]} w={520} rot={pos[i][2]} at={at - 0.25} t0={t0} src={sk(s)} cap={cap} pin />)}
      {[[0, 1], [1, 2], [2, 4], [4, 3], [3, 0]].map(([a, b], k) => <Str key={k} a={[pos[a][0] + 260, pos[a][1]]} b={[pos[b][0] + 260, pos[b][1]]} at={items[Math.max(a, b)][2] + 0.2} t0={t0} sag={70} />)}
    </Board>
  );
};
export const E2: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const sh = cue('show', t0);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Img src={staticFile(sk('27.8'))} style={{ width: 1920, height: 1080, opacity: 0.55, transform: `scale(${mix(1.05, 1.18, p(t0, 4.5, EASE.smooth))})` }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 60% 50%, rgba(0,0,0,0) 30%, rgba(0,0,0,.85) 85%)' }} />
      <div style={{ position: 'absolute', left: 140, top: 360, width: 1100, fontFamily: F.serif, fontSize: 92, lineHeight: 1.08, color: C.bone }}>
        <Typed text="The scariest thing in a horror story" at={t0 + 0.1} t0={t0} cps={24} caret={false} /><br />
        <span style={{ fontFamily: F.serifI, color: C.amber }}><Typed text="is the thing you don't show." at={sh - 1.0} t0={t0} cps={26} caret={false} /></span>
      </div>
    </AbsoluteFill>
  );
};
// E3: and that keeps it monetized: the door crack closes to a single line of light
export const E3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const close = p(cue('monetized', t0) + 0.4, 1.2, EASE.smooth);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ clipPath: `inset(0 ${close * 49.8}% 0 ${close * 49.8}%)` }}>
        <Img src={staticFile(sk('27.8'))} style={{ width: 1920, height: 1080, opacity: 0.45, transform: 'scale(1.18)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: F.serif, fontSize: 96, color: C.bone }}><Typed text="And that's exactly what keeps it monetized." at={t0 + 0.1} t0={t0} cps={30} caret={false} /></div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 958, top: 0, bottom: 0, width: 4, background: `rgba(255,190,110,${close})`, boxShadow: `0 0 30px rgba(255,180,100,${0.8 * close})`, opacity: 1 - p(t1 - 0.9, 0.8) }} />
    </AbsoluteFill>
  );
};
