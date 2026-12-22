// Video 3, part C: step 3 (voice), step 4 (shot plan), step 5 (Claude builds the world + contact-sheet QC).
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { C, F, FPS, EASE, mix, ramp, cue, useShot, Space, Cam, Reveal, Kicker, Chip, Source, Win, Term, Framed, Rail, StepTitle, Brackets, clamp01 } from './wi';
import { CodeView } from './A';
import type { ShotP } from './A';
const a = (s: string) => `wi/a/${s}`;

// real word timings of the reel's Kokoro voice (timeline/words.json)
const RW: [string, number][] = [['What', 0.34], ['if', 0.56], ['the', 0.67], ['Earth', 0.83], ['stopped', 1.10], ['spinning,', 1.49], ['for', 2.08], ['just', 2.25], ['one', 2.47], ['second?', 2.63], ['At', 3.51], ['the', 3.65], ['equator,', 3.85], ['the', 4.52], ['ground', 4.72], ['moves', 5.13], ['at', 5.47], ['about', 5.60], ['sixteen', 5.94], ['hundred', 6.41], ['and', 6.88], ['seventy', 7.08], ['kilometres', 7.55], ['an', 8.23], ['hour.', 8.36]];

// ── STEP 3: THE VOICE
export const V1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p, f } = useShot(t0);
  const tK = cue('kokoro', t0), tO = cue('own', t0);
  const bars = (n: number, seed: number, col: string, on: number) => (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center', height: 120 }}>
      {[...Array(n)].map((_, i) => { const h = 20 + Math.abs(Math.sin(i * 1.7 + seed) * Math.sin(f / 6 + i * 0.6)) * 90 * on; return <div key={i} style={{ width: 8, height: h, borderRadius: 4, background: col }} />; })}
    </div>
  );
  return (
    <Space gx={50} gy={40}>
      <Rail step={3} t0={t0} tIn={t0} />
      <StepTitle n={3} title="The voice" t0={t0} tIn={t0 + 0.05} style={{ position: 'absolute', left: 120, top: 170 }} />
      {[['KOKORO', 'free voice · runs on your computer', C.cyan, tK], ['YOUR OWN VOICE', 'drop in your recording', C.amber, tO]].map(([h, s, col, tt], i) => {
        const q = p((tt as number) - 0.2, 0.45);
        return (
          <div key={h as string} style={{ position: 'absolute', left: 120 + i * 860, top: 470, width: 800, height: 470, borderRadius: 22, background: C.panel, border: `2px solid ${col}`, padding: 44, opacity: q, transform: `translateY(${mix(50, 0, q)}px)` }}>
            <div style={{ fontFamily: F.mono, fontSize: 26, color: col as string, fontWeight: 700 }}>OPTION {i + 1}</div>
            <div style={{ fontFamily: F.head, fontSize: 96, color: C.ink, marginTop: 10 }}>{h}</div>
            <div style={{ fontFamily: F.ui, fontSize: 32, color: C.mute }}>{s}</div>
            <div style={{ marginTop: 50 }}>{bars(48, i * 3, col as string, q)}</div>
          </div>
        );
      })}
    </Space>
  );
};
export const V2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p, t } = useShot(t0);
  const tW = cue('word', t0), tL = cue('label', t0), tH = cue('hear', t0);
  // playhead runs through the reel's first 8.5 s of words while this shot plays
  const ph = Math.max(0, (t - (tW - 0.3)) * 1.3);
  return (
    <Space gx={50} gy={50}>
      <Rail step={3} t0={t0} tIn={t0 - 1} />
      <div style={{ position: 'absolute', top: 170, left: 120 }}>
        <Kicker style={{ opacity: p(t0, 0.3) }}>TRANSCRIBED WORD BY WORD</Kicker>
        <div style={{ fontFamily: F.mono, fontSize: 24, color: C.mute, marginTop: 10, opacity: p(t0 + 0.2, 0.3) }}>timeline/words.json · the reel's real voice</div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1080, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
        {RW.map(([w, s], i) => {
          const on = ph >= s, q = p(tW - 0.4 + i * 0.03, 0.25);
          return (
            <div key={i} style={{ padding: '10px 16px', borderRadius: 10, border: `2px solid ${on ? C.amber : C.line}`, background: on ? 'rgba(255,177,59,.12)' : C.panel, opacity: q }}>
              <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 32, color: on ? C.ink : C.mute }}>{w}</div>
              <div style={{ fontFamily: F.mono, fontSize: 18, color: on ? C.amber : C.dim }}>{s.toFixed(2)}s</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 1330, top: 170 }}>
        <Framed src={a('reel.mp4')} video startFrom={Math.round(3.4 * FPS)} w={450} h={800} p={p(tL - 0.5, 0.5)} label="LANDS ON THE WORD" color={C.amber} />
      </div>
      <div style={{ position: 'absolute', left: 120, bottom: 90, display: 'flex', gap: 16, opacity: p(tL - 0.2, 0.4) }}>
        <Chip color={C.cyan} p={p(tL - 0.2, 0.3)}>LABELS</Chip><Chip color={C.cyan} p={p(tL + 0.3, 0.3)}>NUMBERS</Chip><Chip color={C.cyan} p={p(tL + 0.8, 0.3)}>CAPTIONS</Chip>
      </div>
    </Space>
  );
};

// ── STEP 4: THE SHOT PLAN
const SHOTS: [string, string, string, string][] = [
  ['s01', '0.0–3.4', 'Earth spins, then freezes on "second"', 's01_1.53.png'],
  ['s02', '3.4–9.1', 'Equator ring + counter to 1,670 km/h', 's02_5.96.png'],
  ['s03', '9.1–12.8', 'City: on "stop", debris flies east', 's03_10.77.png'],
  ['s04', '12.8–17.6', 'Storm: winds faster than any hurricane', 's04_14.96.png'],
  ['s05', '17.6–20.2', 'Beach: the sea surges up the slope', 's05_18.77.png'],
  ['s06', '20.2–23.9', 'No spin: one day = one year', 's06_21.86.png'],
  ['s07', '23.9–26.9', 'Camera swings from day side to night side', 's07_25.25.png'],
  ['s08', '26.9–31.6', 'Meter bars: you vs a passenger jet', 's08_29.02.png'],
  ['s09', '31.6–34.6', 'Pull back, follow card', 's09_32.95.png'],
];
const ShotList: React.FC<{ t0: number; tIn: number; hi?: [number, number][]; size?: number }> = ({ t0, tIn, hi = [], size = 28 }) => {
  const { p, t } = useShot(t0);
  return (
    <div style={{ padding: '18px 26px' }}>
      {SHOTS.map(([id, tm, line], i) => {
        const h = hi.find(([k, tt]) => k === i && t >= tt);
        const [a0, b0] = tm.split('–').map(Number);
        return (
          <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 20, height: size * 2.05, opacity: p(tIn + i * 0.09, 0.25), background: h ? 'rgba(255,177,59,.13)' : 'none', borderLeft: `4px solid ${h ? C.amber : 'transparent'}`, paddingLeft: 12 }}>
            <div style={{ fontFamily: F.mono, fontSize: size, color: C.violet, width: 70 }}>{id}</div>
            <div style={{ fontFamily: F.mono, fontSize: size * 0.8, color: C.mute, width: 160 }}>{tm}s</div>
            <div style={{ width: 150, height: 10, borderRadius: 5, background: C.line }}><div style={{ width: `${((b0 - a0) / 5) * 100}%`, height: '100%', borderRadius: 5, background: h ? C.amber : C.cyan }} /></div>
            <div style={{ fontFamily: F.ui, fontSize: size, color: h ? C.ink : '#C9D6EA' }}>{line}</div>
          </div>
        );
      })}
    </div>
  );
};
export const SH1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tL = cue('line', t0), tC = cue('consequence', t0), tS = cue('seconds', tC);
  return (
    <Space gx={75} gy={60}>
      <Rail step={4} t0={t0} tIn={t0} />
      <StepTitle n={4} title="The shot plan" t0={t0} tIn={t0 + 0.05} style={{ position: 'absolute', left: 120, top: 170 }} />
      <Win title="story/shots.json · 9 shots, 34.6 s" w={1250} h={650} p={p(tL - 0.4, 0.5)} style={{ left: 120, top: 400 }} accent={C.violet}>
        <ShotList t0={t0} tIn={tL - 0.2} size={26} />
      </Win>
      <div style={{ position: 'absolute', left: 1440, top: 470, width: 380 }}>
        <Kicker color={C.amber} style={{ opacity: p(tC - 0.2, 0.3) }}>ONE CONSEQUENCE</Kicker>
        <div style={{ fontFamily: F.head, fontSize: 80, color: C.ink, opacity: p(tC, 0.3) }}>= ONE PICTURE</div>
        <div style={{ marginTop: 40, fontFamily: F.head, fontSize: 110, color: C.cyan, opacity: p(tS - 1.2, 0.4) }}>1.5–4.5 s</div>
        <div style={{ fontFamily: F.mono, fontSize: 24, color: C.mute, opacity: p(tS - 1.0, 0.4) }}>per shot · it never sits still</div>
      </div>
    </Space>
  );
};
export const SH2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tWi = cue('wind', t0), tWa = cue('water', t0), tN = cue('number', t0);
  const pick: [number, number, string][] = [[3, tWi, 's04_14.96.png'], [4, tWa, 's05_18.77.png'], [1, tN, 's02_5.96.png']];
  return (
    <Space gx={30} gy={50}>
      <Rail step={4} t0={t0} tIn={t0 - 1} />
      <Win title="story/shots.json" w={1120} h={650} p={1} style={{ left: 100, top: 230 }} accent={C.violet}>
        <ShotList t0={t0} tIn={t0 - 2} size={24} hi={pick.map(([k, tt]) => [k, tt - 0.1])} />
      </Win>
      {pick.map(([k, tt, src], i) => {
        const q = p(tt - 0.1, 0.4), out = i < 2 ? p(pick[i + 1][1] - 0.1, 0.3) : 0;
        return (
          <div key={k} style={{ position: 'absolute', left: 1330, top: 180, opacity: q * (1 - out) }}>
            <Framed src={a(src)} w={440} h={782} p={q} color={C.amber} label={SHOTS[k][0].toUpperCase() + ' · ' + SHOTS[k][1] + 's'} />
          </div>
        );
      })}
    </Space>
  );
};
export const SH3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tL = cue('list', t0), tT = cue('tell', t0);
  return (
    <Space gx={75} gy={60}>
      <Rail step={4} t0={t0} tIn={t0 - 1} />
      <div style={{ position: 'absolute', top: 180, left: 120 }}>
        <Kicker style={{ opacity: p(t0, 0.3) }}>ONE LINE PER SHOT</Kicker>
        <div style={{ fontFamily: F.head, fontSize: 96, color: C.ink, marginTop: 12, opacity: p(tL - 0.2, 0.4) }}>DON'T LIKE ONE? <span style={{ color: C.amber }}>SAY SO NOW.</span></div>
      </div>
      <Win title="claude · what-if-earth-stops" w={1680} h={500} p={p(tT - 0.6, 0.5)} style={{ left: 120, top: 460 }}>
        <Term t0={t0} size={32} typeCps={26} lines={[
          { t: tT - 0.4, text: 'shot 6: I can barely see the Earth, make the Sun smaller', k: 'you' },
          { t: tT + 2.0, text: 'Update(scenes/shots/01_space.js)  sun r 2.6 → 0.8, orbit 14 → 4.6', k: 'tool' },
        ]} />
      </Win>
      <Source text="Example request; the fix shown is the real change made to shot 6" p={p(tT, 0.4)} />
    </Space>
  );
};

// ── STEP 5: CLAUDE BUILDS THE WORLD
export const B1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tC = cue('code', t0), tP = cue('planet', t0), tA = cue('atmosphere', t0), tO = cue('oceans', t0), tL = cue('lighting', t0), tCa = cue('camera', t0);
  const tags: [string, number, number][] = [['W.earth  → planet, oceans, clouds, atmosphere', tP, 3], ['W.sun  → lighting', tL, 4], ['W.push  → camera', tCa, 10]];
  return (
    <Space gx={75} gy={60}>
      <Rail step={5} t0={t0} tIn={t0} />
      <StepTitle n={5} title="Claude builds the world" t0={t0} tIn={t0 + 0.05} style={{ position: 'absolute', left: 120, top: 170 }} />
      <Win title="scenes/shots/01_space.js · Three.js" w={1100} h={640} p={p(tC - 0.6, 0.5)} style={{ left: 120, top: 400 }}>
        <CodeView t0={t0} tIn={tC - 0.4} hi={[[3, tP], [4, tL], [10, tCa], [11, tCa]]} size={23} />
      </Win>
      <div style={{ position: 'absolute', left: 1290, top: 450, width: 560 }}>
        {tags.map(([s, tt], i) => (
          <div key={s} style={{ marginBottom: 26, padding: '18px 22px', borderRadius: 14, border: `2px solid ${C.cyan}`, background: 'rgba(94,231,255,.07)', fontFamily: F.mono, fontSize: 25, color: C.ink, opacity: p(tt - 0.15, 0.35), transform: `translateX(${mix(40, 0, p(tt - 0.15, 0.35))}px)` }}>{s}</div>
        ))}
      </div>
    </Space>
  );
};
export const B2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p, f, t } = useShot(t0);
  const tS = cue('sheet', t0), tG = cue('grid', t0), tLk = cue('looks', t0);
  const scan = ((t - tLk) * 0.45) % 1;
  return (
    <Space gx={50} gy={50}>
      <Rail step={5} t0={t0} tIn={t0 - 1} />
      <div style={{ position: 'absolute', left: 120, top: 190, width: 560 }}>
        <Kicker color={C.amber} style={{ opacity: p(tS - 0.2, 0.3) }}>BEFORE ANY RENDER</Kicker>
        <div style={{ fontFamily: F.head, fontSize: 110, color: C.ink, lineHeight: 1, marginTop: 12, opacity: p(tS, 0.4) }}>A CONTACT SHEET</div>
        <div style={{ fontFamily: F.ui, fontSize: 32, color: C.mute, marginTop: 24, opacity: p(tG, 0.4) }}>One still frame from every shot.</div>
        <div style={{ marginTop: 40 }}><Chip color={C.amber} p={p(tLk - 0.2, 0.35)}>👁 AND IT LOOKS AT THEM</Chip></div>
      </div>
      <div style={{ position: 'absolute', left: 760, top: 150, width: 1040, height: 860 }}>
        <Framed src={a('sheet_before.png')} w={1040} h={860} fit="contain" p={p(tS - 0.3, 0.5)} label="build/sheets/sheet_01.png · first draft" color={C.amber} />
        {t > tLk ? <div style={{ position: 'absolute', left: 0, right: 0, top: `${scan * 100}%`, height: 6, background: C.amber, boxShadow: `0 0 30px ${C.amber}`, opacity: 0.8 }} /> : null}
      </div>
    </Space>
  );
};
const Pair: React.FC<{ before: string; after: string; x: number; y: number; label: string; p: number; q: number }> = ({ before, after, x, y, label, p, q }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: p }}>
    <div style={{ fontFamily: F.mono, fontSize: 24, color: C.amber, fontWeight: 700, marginBottom: 22 }}>{label}</div>
    <div style={{ display: 'flex', gap: 34 }}>
      <div style={{ position: 'relative' }}>
        <Framed src={a(before)} w={240} h={427} color={C.red} />
        <div style={{ position: 'absolute', top: 445, width: 240, textAlign: 'center', fontFamily: F.mono, fontSize: 22, color: C.red, fontWeight: 700 }}>✗ DRAFT</div>
      </div>
      <div style={{ position: 'relative', opacity: q, transform: `translateX(${mix(-30, 0, q)}px)` }}>
        <Framed src={a(after)} w={240} h={427} color={C.mint} p={q} />
        <div style={{ position: 'absolute', top: 445, width: 240, textAlign: 'center', fontFamily: F.mono, fontSize: 22, color: C.mint, fontWeight: 700 }}>✓ FIXED</div>
      </div>
    </div>
  </div>
);
export const B3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tE = cue('edge', t0), tM = cue('moves', t0), tI = cue('inside', t0), tF = cue('fixes', tI), tPr = cue('preview', t0);
  return (
    <Space gx={50} gy={50}>
      <Rail step={5} t0={t0} tIn={t0 - 1} />
      <div style={{ position: 'absolute', top: 150, width: '100%', textAlign: 'center' }}>
        <Kicker color={C.amber} style={{ opacity: p(t0, 0.3) }}>REAL FIXES FROM THIS REEL'S FIRST CONTACT SHEET</Kicker>
      </div>
      <Pair before="before_s04.png" after="s04_14.96.png" x={120} y={260} label="S04 · STORM TOO DARK" p={p(tE - 0.6, 0.4)} q={p(tM, 0.4)} />
      <Pair before="before_s06.png" after="s06_21.86.png" x={720} y={260} label="S06 · SUN WASHES OUT THE EARTH" p={p(tI - 0.6, 0.4)} q={p(tF, 0.4)} />
      <Pair before="before_s05.png" after="s05_18.77.png" x={1320} y={260} label="S05 · NO BEACH IN FRAME" p={p(tPr - 0.9, 0.4)} q={p(tPr - 0.3, 0.4)} />
    </Space>
  );
};
export const B4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tF = cue('fast', t0), tS = cue('slow', t0), tH = cue('here', t0);
  return (
    <Space gx={50} gy={50}>
      <Rail step={5} t0={t0} tIn={t0 - 1} />
      <AbsoluteFill style={{ justifyContent: 'center', padding: '0 200px' }}>
        {[['LOOKING', 'contact sheet · 9 frames', 9 / 1038, C.mint, tF], ['RENDERING', 'full reel · 1,038 frames · 9 min 59 s', 1, C.red, tS]].map(([h, s, w, col, tt]) => (
          <div key={h as string} style={{ marginBottom: 70, opacity: p((tt as number) - 0.3, 0.4) }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 30 }}>
              <div style={{ fontFamily: F.head, fontSize: 110, color: col as string }}>{h}</div>
              <div style={{ fontFamily: F.mono, fontSize: 30, color: C.mute }}>{s}</div>
            </div>
            <div style={{ height: 28, borderRadius: 14, background: C.line, marginTop: 10 }}>
              <div style={{ width: `${Math.max(1.2, (w as number) * 100) * p((tt as number) - 0.1, 1.2, EASE.smooth)}%`, height: '100%', borderRadius: 14, background: col as string }} />
            </div>
          </div>
        ))}
        <div style={{ fontFamily: F.head, fontSize: 80, color: C.ink, opacity: p(tH - 0.4, 0.4) }}>SO FIX EVERYTHING <span style={{ color: C.amber }}>HERE.</span></div>
      </AbsoluteFill>
    </Space>
  );
};
