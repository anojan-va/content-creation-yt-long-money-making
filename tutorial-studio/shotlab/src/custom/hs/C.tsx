// Video 4, shots for "hide" (the camera never opens the closet), "dark" (contact-sheet QC) and "silence" (sound).
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, F, FPS, EASE, mix, cue, useShot, Board, Paper, Polaroid, Typed, Scrawl, Stamp, Marker, Ring, Str, Crt, FileCard } from './hs';
import type { ShotP } from './hs';
import waveData from '../hs_wave.json';

const sk = (t: string) => `hs/sk_${t}.jpg`;

// ── hide
export const H1: React.FC<ShotP> = ({ t0 }) => {
  const k = cue('knocking', t0);
  return (
    <Board>
      <FileCard t0={t0} n="03" title="The camera never opens the closet." />
      <Stamp text="you never see what's knocking" x={960} y={930} at={k - 0.1} t0={t0} size={50} rot={-2} />
    </Board>
  );
};
// H2: the real shot list (story/shots.json) with the "off screen" lines marked
export const H2: React.FC<ShotP> = ({ t0 }) => {
  const off = cue('off', t0);
  const L = [
    '{ "id": "s10", "line": "Three slow knocks. But not from the front door.",',
    '  "scene": "front door, knocks heard, door does NOT move" },',
    '{ "id": "s11", "line": "From inside my closet.",',
    '  "scene": "slow push on the closet door" },',
    '{ "id": "s12", "line": "The one that never quite shuts.",',
    '  "scene": "macro on the closet gap, it drifts" },',
  ];
  return (
    <Board>
      <Crt x={120} y={120} w={1680} h={720} t0={t0} size={29} title="story/shots.json" lines={L.map((t, i) => ({ at: t0 + 0.15 + i * 0.25, text: t, cps: 160, col: i % 2 ? '#ffe3b8' : undefined }))} />
      <Scrawl text="what we see — never what's inside" x={430} y={880} at={off - 0.3} t0={t0} size={64} col={C.bone} under />
    </Board>
  );
};
export const H3: React.FC<ShotP> = ({ t0 }) => (
  <Board>
    <Polaroid x={300} y={90} w={1320} rot={-0.8} at={t0} t0={t0} src="hs/sk.mp4" video={{ from: 26.3 }} cap="the camera stays on the door" />
  </Board>
);
export const H4: React.FC<ShotP> = ({ t0 }) => {
  const ph = cue('phone', t0), wi = cue('window', t0);
  return (
    <Board>
      <Polaroid x={110} y={200} w={820} rot={-2.5} at={t0 + 0.2} t0={t0} src={sk('41.8')} cap="a phone screen" />
      <Polaroid x={990} y={260} w={820} rot={2} at={wi - 0.5} t0={t0} src={sk('49.5')} cap="a dark window" />
      <Stamp text="never her face" x={960} y={900} at={wi + 0.6} t0={t0} size={72} rot={-4} />
    </Board>
  );
};
export const H5: React.FC<ShotP> = ({ t0 }) => {
  const sm = cue('small', t0);
  const { p } = useShot(t0);
  return (
    <Board warm={0.7}>
      <AbsoluteFill style={{ transform: `scale(${mix(1, 1.12, p(t0, 4, EASE.smooth))})` }}>
        <Polaroid x={340} y={110} w={1240} rot={1} at={t0} t0={t0} src={sk('62.0')} cap="the only thing shown clearly" />
      </AbsoluteFill>
      <Scrawl text="…and they're small" x={1260} y={880} at={sm - 0.4} t0={t0} size={64} col={C.bone} />
    </Board>
  );
};
// H6: let them: darkness, a flashlight sweeping an empty space
export const H6: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const x = mix(300, 1600, p(t0 + 0.3, t1 - t0 - 1, EASE.smooth)), y = 520 + Math.sin(f / 20) * 40;
  const lt = cue('let', t0);
  return (
    <AbsoluteFill style={{ background: '#050403' }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle 260px at ${x}px ${y}px, rgba(255,220,170,.22), rgba(255,200,140,.05) 60%, rgba(0,0,0,0) 100%)` }} />
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('md/noise.png')})`, opacity: 0.18, backgroundPosition: `${(f * 37) % 512}px ${(f * 53) % 512}px` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontFamily: F.serif, fontSize: 200, color: C.bone, opacity: p(lt - 0.1, 0.6) }}>Let them.</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: F.type, fontSize: 44, color: 'rgba(243,236,221,.6)', opacity: p(cue('worse', t0) - 0.6, 0.5) * (1 - p(lt - 0.3, 0.3)) }}>their imagination draws something worse</div>
    </AbsoluteFill>
  );
};

// ── dark
export const D1: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const d = cue('dark', t0);
  return (
    <Board warm={0.4}>
      <Polaroid x={360} y={140} w={1200} rot={-1} at={t0} t0={t0} src="hs/closet_before.jpg" cap="your frames get dark" />
      <AbsoluteFill style={{ background: '#000', opacity: 0.55 * p(d - 0.2, 1.0, EASE.smooth) }} />
    </Board>
  );
};
// D2: on a phone at night: the frame becomes a black rectangle
export const D2: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const b = cue('black', t0);
  const dim = p(b - 1.2, 1.4, EASE.smooth);
  return (
    <Board warm={0.3} lx={960} ly={540}>
      <div style={{ position: 'absolute', left: 360, top: 250, width: 1200, height: 590, borderRadius: 70, background: '#060608', boxShadow: '0 40px 90px rgba(0,0,0,.8), inset 0 0 0 3px rgba(255,255,255,.07)', padding: '28px 34px' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 40, overflow: 'hidden', background: '#000' }}>
          <Img src={staticFile('hs/closet_before.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: `brightness(${mix(0.8, 0.12, dim)})` }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 360, top: 170, fontFamily: F.type, fontSize: 34, color: 'rgba(243,236,221,.6)' }}>phone · night mode · low brightness</div>
      <Scrawl text="= a black rectangle" x={1180} y={860} at={b} t0={t0} size={66} />
    </Board>
  );
};
// D3: the real contact sheet, a magnifier walks the tiles
export const D3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const q = p(cue('every', t0), t1 - t0 - 1.2, EASE.smooth);
  const k = Math.min(23, Math.floor(q * 23.99)), col = k % 4, row = Math.floor(k / 4);
  const ox = 22, tw = 956 / 4, th = 909 / 6;
  return (
    <Board warm={0.8}>
      <Paper x={460} y={60} w={1000} h={953} rot={-0.6} at={t0} t0={t0} tone={C.bone} style={{ padding: 22 }}>
        <Img src={staticFile('hs/sheet.jpg')} style={{ width: 956, height: 909, display: 'block' }} />
        <div style={{ position: 'absolute', left: ox + col * tw + 4, top: 22 + row * th + 4, width: tw - 6, height: th - 22, border: `6px solid ${C.amber}`, boxShadow: '0 0 30px rgba(255,180,92,.6)', opacity: q > 0 ? 1 : 0 }} />
      </Paper>
      <Scrawl text="every shot · one sheet" x={1490} y={880} at={cue('sheet', t0)} t0={t0} size={56} col={C.bone} />
    </Board>
  );
};
// D4: before / after the fix, with a wipe on "moonlight" and the real code comment
export const D4: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const m = cue('moonlight', t0), dis = cue('disappeared', t0), ed = cue('edge', t0);
  const w = p(m - 0.25, 0.9, EASE.smooth);
  return (
    <Board warm={0.5}>
      <Paper x={230} y={70} w={1460} h={850} rot={0.4} at={t0} t0={t0} tone={C.bone} style={{ padding: 24 }}>
        <div style={{ position: 'relative', width: 1412, height: 794, overflow: 'hidden', background: '#000' }}>
          <Img src={staticFile('hs/closet_after.jpg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${w * 100}%)` }}><Img src={staticFile('hs/closet_before.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
          <div style={{ position: 'absolute', left: `${w * 100}%`, top: 0, bottom: 0, width: 6, marginLeft: -3, background: C.amber, opacity: w > 0 && w < 1 ? 1 : 0 }} />
          <div style={{ position: 'absolute', left: 24, top: 20, fontFamily: F.type, fontSize: 34, color: C.bone, opacity: w > 0.5 ? 1 : 0.3 }}>AFTER</div>
          <div style={{ position: 'absolute', right: 24, top: 20, fontFamily: F.type, fontSize: 34, color: C.bone, opacity: w < 0.5 ? 1 : 0.3 }}>BEFORE</div>
        </div>
      </Paper>
      <Ring x={760} y={240} w={420} h={560} at={dis} t0={t0} />
      <div style={{ position: 'absolute', left: 250, bottom: 40, right: 250, fontFamily: F.mono, fontSize: 25, color: C.amber, background: 'rgba(11,9,6,.85)', padding: '14px 22px', opacity: p(ed - 0.3, 0.4) }}>
        <Typed text="// QC fix: the door vanished into the wall -> a slanted shaft of moonlight across it + a lit frame edge" at={ed - 0.3} t0={t0} cps={70} />
      </div>
    </Board>
  );
};
// D5: seconds vs the whole render: two tickets with the real numbers from this story
export const D5: React.FC<ShotP> = ({ t0 }) => {
  const s = cue('seconds', t0), wh = cue('whole', t0);
  return (
    <Board>
      <Paper x={180} y={220} w={720} h={520} rot={-3} at={Math.min(s - 0.6, t0 + 0.2)} t0={t0} pin style={{ padding: '50px 56px' }}>
        <div style={{ fontFamily: F.type, fontSize: 32, color: 'rgba(28,24,19,.6)' }}>FIX ON A STILL</div>
        <div style={{ fontFamily: F.serif, fontSize: 150, color: C.ink, lineHeight: 1.1 }}>1 frame</div>
        <div style={{ fontFamily: F.hand, fontSize: 60, color: C.rust }}>seconds</div>
      </Paper>
      <Paper x={1020} y={250} w={720} h={520} rot={2.5} at={wh - 1.2} t0={t0} pin style={{ padding: '50px 56px' }}>
        <div style={{ fontFamily: F.type, fontSize: 32, color: 'rgba(28,24,19,.6)' }}>FIND IT AFTER A RENDER</div>
        <div style={{ fontFamily: F.serif, fontSize: 150, color: C.ink, lineHeight: 1.1 }}>1,668</div>
        <div style={{ fontFamily: F.hand, fontSize: 60, color: C.rust }}>frames, all again</div>
      </Paper>
    </Board>
  );
};

// ── silence: the real mix of the story
const WV = waveData as { dur: number; env: number[] };
const Wave: React.FC<{ t0: number; x0?: number; x1?: number; hiFrom?: number; marks?: [number, string, string][]; sweepAt?: number; sweepDur?: number }> = ({ t0, x0 = 0, x1 = WV.dur, marks = [], sweepAt, sweepDur = 3 }) => {
  const { p } = useShot(t0);
  const W = 1640, H = 360, n = WV.env.length;
  const i0 = Math.floor((x0 / WV.dur) * n), i1 = Math.ceil((x1 / WV.dur) * n), seg = WV.env.slice(i0, i1), mx = Math.max(...WV.env);
  const sw = sweepAt != null ? p(sweepAt, sweepDur, EASE.smooth) : 1;
  const X = (t: number) => ((t - x0) / (x1 - x0)) * W;
  return (
    <div style={{ position: 'absolute', left: 140, top: 330 }}>
      <svg width={W} height={H} style={{ overflow: 'visible' }}>
        {seg.map((v, i) => { const h = Math.max(2, (v / mx) * H); const x = (i / seg.length) * W; return <rect key={i} x={x} y={H / 2 - h / 2} width={Math.max(1, W / seg.length - 1)} height={h} fill={x / W <= sw ? C.amber : 'rgba(243,236,221,.15)'} />; })}
        {marks.map(([t, lab, col], i) => <g key={i} opacity={p(t0 + 0.6 + i * 0.4, 0.3)}><line x1={X(t)} x2={X(t)} y1={-40} y2={H + 40} stroke={col} strokeWidth={4} strokeDasharray="8 8" /><text x={X(t) + 10} y={-20} fill={col} fontFamily="HS Type" fontSize={30}>{lab}</text></g>)}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: W, fontFamily: F.mono, fontSize: 20, color: 'rgba(243,236,221,.5)', marginTop: 20 }}><span>{x0.toFixed(1)} s</span><span>THE SECOND KNOCK · final mix</span><span>{x1.toFixed(1)} s</span></div>
    </div>
  );
};
export const SI1: React.FC<ShotP> = ({ t0 }) => (
  <Board><FileCard t0={t0} n="04" title="The loudest part is silence." /></Board>
);
export const SI2: React.FC<ShotP> = ({ t0 }) => (
  <Board warm={0.5}>
    <Wave t0={t0} sweepAt={t0 + 0.1} sweepDur={2.2} marks={[[40.25, 'music stops', C.moon], [51.5, 'back at dawn', 'rgba(243,236,221,.7)']]} />
    <Scrawl text="a low hum, under everything" x={160} y={180} at={cue('hum', t0) - 0.3} t0={t0} size={62} col={C.bone} />
  </Board>
);
export const SI3: React.FC<ShotP> = ({ t0 }) => (
  <Board warm={0.5}>
    <Wave t0={t0} x0={36} x1={50} sweepAt={t0} sweepDur={4} marks={[[40.25, 'music: off', C.moon], [41.55, 'one ring · "ring"', C.rust]]} />
    <Scrawl text="one sound, on one word" x={980} y={800} at={cue('one', t0 + 1.5) - 0.2} t0={t0} size={64} col={C.amber} />
  </Board>
);
// SI4: the skill mixes voice + music + effects, then renders every frame (real frame count)
export const SI4: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const m = cue('mixes', t0), r = cue('renders', t0), tea = cue('tea', t0);
  const merge = p(m + 1.6, 1.0, EASE.smooth), prog = p(r, 2.6, EASE.linear);
  const stems = [['VOICE', C.bone], ['MUSIC', C.moon], ['EFFECTS', C.rust]];
  return (
    <Board warm={0.6}>
      {stems.map(([s, col], i) => (
        <div key={s} style={{ position: 'absolute', left: 220, top: mix(200 + i * 130, 330, merge), width: 1480, height: 70, opacity: p(m - 0.2 + i * 0.2, 0.3) }}>
          <div style={{ position: 'absolute', left: 0, top: 18, fontFamily: F.type, fontSize: 32, color: col, opacity: 1 - merge }}>{s}</div>
          <div style={{ position: 'absolute', left: 230, right: 0, top: 26, height: 18, borderRadius: 9, background: col, opacity: 0.75 }} />
        </div>
      ))}
      <div style={{ position: 'absolute', left: 220, top: 600, width: 1480, opacity: p(r - 0.3, 0.3) }}>
        <div style={{ fontFamily: F.mono, fontSize: 30, color: C.amber }}>render  {Math.round(1668 * prog).toLocaleString('en-US')} / 1,668 frames</div>
        <div style={{ marginTop: 16, height: 26, background: 'rgba(243,236,221,.12)', borderRadius: 4 }}><div style={{ width: `${prog * 100}%`, height: '100%', background: C.amber, borderRadius: 4 }} /></div>
      </div>
      <Scrawl text="…time for a cup of tea" x={1080} y={820} at={tea - 1.0} t0={t0} size={64} col={C.bone} />
    </Board>
  );
};
