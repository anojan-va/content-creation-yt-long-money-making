// Video 3, part A: hook, the showcase reel, "made by Claude", the trap (why most 3D shorts look fake).
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { C, F, FPS, EASE, ramp, mix, cue, useShot, Space, Cam, Reveal, Kicker, Chip, Source, Win, Term, Brackets, Framed, PageQuote, Counter, STEPS, clamp01 } from './wi';

export type ShotP = { t0: number; t1: number };
const a = (s: string) => `wi/a/${s}`;

// ── HOOK (new, 0–13 s): "Watch this science short." / "going viral … with Claude, for free." / "By the end … Here it is."
const FEED = ['s01_1.53.png', 's02_5.96.png', 's03_10.77.png', 's04_14.96.png', 's05_18.77.png', 's06_21.86.png', 's07_25.25.png', 's08_29.02.png', 's09_32.95.png'];
export const H1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tW = cue('watch', t0 - 0.5), tSc = cue('science', tW), tSh = cue('short', tW);
  return (
    <Space gx={68} gy={50} glow={C.amber}>
      <Cam dur={t1 - t0} push={0.07}>
        <div style={{ position: 'absolute', left: 1180, top: 90 }}>
          <Framed src={a('raw3d.mp4')} video w={506} h={900} p={p(t0 + 0.05, 0.5)} label="3D · MADE IN CODE" color={C.amber} />
        </div>
        <div style={{ position: 'absolute', left: 130, top: 240, width: 1000 }}>
          <Reveal text="Watch / *this*" t0={t0} times={[tW + 0.15, tW + 0.55]} size={230} accent={{ this: C.amber }} style={{ justifyContent: 'flex-start' }} gap={0.12} />
          <div style={{ marginTop: 36, display: 'flex', gap: 18 }}>
            <Chip color={C.cyan} p={p(tSc, 0.3)}>🔬 SCIENCE</Chip>
            <Chip color={C.cyan} p={p(tSh, 0.3)}>📱 SHORT · 9:16</Chip>
          </div>
        </div>
      </Cam>
    </Space>
  );
};
export const H2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p, f } = useShot(t0);
  const tV = cue('viral', t0), tM = cue('made', t0), tC = cue('claude', t0), tF = cue('free', t0);
  const stamp = p(tF, 0.22, EASE.snappy), shake = stamp > 0 && stamp < 1 ? Math.sin(f * 3) * 6 * (1 - stamp) : 0;
  return (
    <Space gx={40} gy={30} glow={C.red}>
      <Cam dur={t1 - t0} push={0.04}>
        {FEED.map((src, i) => {
          const col = i % 5, row = Math.floor(i / 5), q = p(t0 + 0.05 + i * 0.09, 0.35);
          const dim = p(tM - 0.2, 0.5);
          return (
            <div key={src} style={{ position: 'absolute', left: 90 + col * 360 + (row ? 180 : 0), top: 70 + row * 500 - (1 - q) * 80, opacity: q * mix(1, 0.28, dim) }}>
              <Framed src={a(src)} w={300} h={470} color={C.dim} />
            </div>
          );
        })}
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `translateX(${shake}px)` }}>
          <div style={{ opacity: p(tV - 0.1, 0.25) * (1 - p(tM - 0.2, 0.3)), position: 'absolute', display: 'flex', alignItems: 'center', gap: 30 }}>
            <div style={{ fontFamily: F.head, fontSize: 210, color: C.ink, lineHeight: 1, textShadow: '0 10px 50px rgba(0,0,0,.9)' }}>GOING <span style={{ color: C.red }}>VIRAL</span></div>
            <div style={{ fontSize: 150, color: C.red, transform: `translateY(${mix(40, 0, p(tV, 0.4))}px)` }}>↗</div>
          </div>
          <div style={{ position: 'absolute', opacity: p(tM - 0.1, 0.3), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34 }}>
            <div style={{ fontFamily: F.head, fontSize: 120, color: C.ink, textShadow: '0 10px 50px rgba(0,0,0,.9)' }}>MADE WITH</div>
            <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
              <div style={{ padding: '18px 54px', borderRadius: 80, background: '#fff', color: '#111', fontFamily: F.ui, fontWeight: 700, fontSize: 110, opacity: p(tC - 0.15, 0.25), transform: `scale(${mix(0.7, 1, p(tC - 0.15, 0.3))})` }}>Claude</div>
              <div style={{ padding: '18px 44px', borderRadius: 18, border: `8px solid ${C.mint}`, color: C.mint, fontFamily: F.head, fontSize: 120, opacity: stamp, transform: `rotate(-8deg) scale(${mix(2.2, 1, stamp)})` }}>FREE</div>
            </div>
          </div>
        </AbsoluteFill>
      </Cam>
    </Space>
  );
};
export const H3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tE = cue('end', t0), tY = cue('yourself', t0), tH = cue('here', t0);
  const push = p(tH, 1.0, EASE.smooth);
  return (
    <Space gx={60} gy={40} glow={C.cyan}>
      <div style={{ position: 'absolute', top: 120, width: '100%', textAlign: 'center', opacity: 1 - push }}>
        <Kicker style={{ opacity: p(tE - 0.2, 0.3) }}>BY THE END OF THIS VIDEO</Kicker>
        <Reveal text="You'll make *one*" t0={t0} times={[cue("you'll", tE), cue('make', tE), cue('one', tE)]} size={140} style={{ marginTop: 16 }} />
      </div>
      <div style={{ position: 'absolute', top: 560, left: 140, right: 140, display: 'flex', gap: 22, opacity: 1 - push }}>
        {STEPS.map((s, i) => {
          const q = p(tE + 0.5 + i * 0.22, 0.25);
          return (
            <div key={s} style={{ flex: 1, height: 170, borderRadius: 16, border: `2px solid ${C.cyan}`, background: C.panel, padding: 22, opacity: q, transform: `translateY(${mix(40, 0, q)}px)` }}>
              <div style={{ fontFamily: F.mono, fontSize: 24, color: C.amber, fontWeight: 700 }}>0{i + 1}</div>
              <div style={{ fontFamily: F.head, fontSize: 50, color: C.ink, marginTop: 34 }}>{s}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', top: 800, width: '100%', textAlign: 'center', fontFamily: F.mono, fontSize: 30, color: C.mint, opacity: p(tY - 0.2, 0.3) * (1 - push) }}>✓ ON YOUR OWN COMPUTER · ALL FREE TOOLS</div>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: p(tH - 0.1, 0.2) }}>
        <div style={{ width: 230, height: 230, borderRadius: 115, background: C.amber, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${mix(0.6, 1, p(tH - 0.1, 0.3)) * mix(1, 9, push)})`, boxShadow: `0 0 80px ${C.amber}` }}>
          <div style={{ width: 0, height: 0, borderTop: '58px solid transparent', borderBottom: '58px solid transparent', borderLeft: `96px solid #000`, marginLeft: 22, opacity: 1 - push }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#000', opacity: p(t1 - 0.3, 0.3) }} />
    </Space>
  );
};

// ── REEL: the finished short, full volume, centred 9:16 over its own blurred copy
export const Reel: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity: 0.35, filter: 'blur(30px) saturate(1.3)', transform: 'scale(1.3)' }}>
        <OffthreadVideo src={staticFile(a('reel.mp4'))} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: (1920 - 562) / 2, top: 40, width: 562, height: 1000 }}>
        <Framed src={a('reel.mp4')} video muted={false} w={562} h={1000} p={p(t0, 0.4)} color={C.amber} />
      </div>
      <div style={{ position: 'absolute', left: 120, top: 460, opacity: p(t0 + 0.6, 0.5) }}>
        <Kicker color={C.amber}>THE SHORT</Kicker>
        <div style={{ fontFamily: F.head, fontSize: 64, color: C.ink, lineHeight: 1.05, marginTop: 12 }}>MADE 100%<br />IN CODE</div>
      </div>
      <div style={{ position: 'absolute', right: 120, top: 470, textAlign: 'right', opacity: p(t0 + 1.0, 0.5) }}>
        <Kicker>9:16 · 34 SEC</Kicker>
        <div style={{ fontFamily: F.mono, fontSize: 24, color: C.mute, marginTop: 14 }}>Claude + a free skill</div>
      </div>
      <AbsoluteFill style={{ background: '#000', opacity: 1 - p(t0, 0.35) }} />
    </AbsoluteFill>
  );
};

// ── MADE: four real frames light up on planet / oceans / wind / camera
export const M1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const items: [string, string, string][] = [['planet', 's02_5.96.png', 'THE PLANET'], ['oceans', 's05_18.77.png', 'THE OCEANS'], ['wind', 's04_14.96.png', 'THE WIND'], ['camera', 's08_29.02.png', 'EVERY CAMERA MOVE']];
  return (
    <Space gx={50} gy={20} glow={C.amber}>
      <Cam dur={t1 - t0} push={0.03}>
        <div style={{ position: 'absolute', top: 70, width: '100%', textAlign: 'center' }}>
          <Reveal text="Made by *Claude*" t0={t0} times={[cue('made', t0), cue('by', t0), cue('claude', t0)]} size={110} />
        </div>
        {items.map(([w, src, lab], i) => {
          const tt = cue(w, t0), q = p(tt, 0.45);
          return (
            <div key={w} style={{ position: 'absolute', left: 150 + i * 420, top: 290 }}>
              <Framed src={a(src)} w={360} h={640} p={mix(0.25, 1, q)} color={q > 0.5 ? C.amber : C.dim} pos="50% 40%" />
              <div style={{ marginTop: 30, fontFamily: F.mono, fontSize: 24, letterSpacing: 3, color: q > 0.5 ? C.amber : C.dim, fontWeight: 700, textAlign: 'center' }}>{lab}</div>
            </div>
          );
        })}
      </Cam>
    </Space>
  );
};
const Cross: React.FC<{ p: number; color?: string }> = ({ p, color = C.red }) => (
  <div style={{ position: 'absolute', left: -10, right: -10, top: '50%', height: 8, marginTop: -4, background: color, transform: `scaleX(${p})`, transformOrigin: 'left', borderRadius: 4, boxShadow: `0 0 18px ${color}` }} />
);
export const M2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tB = cue('blender', t0), tG = cue('generator', t0), tF = cue('free', t0);
  const rows: [string, number][] = [['BLENDER', tB], ['AI VIDEO GENERATOR', tG]];
  return (
    <Space gx={30} gy={60}>
      <Cam dur={t1 - t0}>
        <div style={{ position: 'absolute', left: 200, top: 230 }}>
          <Kicker style={{ opacity: p(t0, 0.4) }}>WHAT I DIDN'T USE</Kicker>
          {rows.map(([s, tt], i) => (
            <div key={s} style={{ position: 'relative', marginTop: 34, fontFamily: F.head, fontSize: 120, color: C.ink, opacity: p(tt - 0.3, 0.4), width: 'fit-content' }}>
              {s}<Cross p={p(tt + 0.25, 0.4)} />
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', right: 200, top: 300, width: 560, opacity: p(tF - 0.2, 0.5), transform: `translateY(${mix(40, 0, p(tF - 0.2, 0.5))}px)` }}>
          <Kicker color={C.mint}>FREE TOOLS IN THIS WORKFLOW</Kicker>
          {['Three.js · 3D worlds', 'Kokoro · voice', 'HyperFrames · captions', 'FFmpeg · export'].map((s, i) => (
            <div key={s} style={{ marginTop: 22, fontFamily: F.mono, fontSize: 34, color: C.ink, opacity: p(tF + i * 0.15, 0.3) }}><span style={{ color: C.mint }}>✓ </span>{s}</div>
          ))}
        </div>
      </Cam>
    </Space>
  );
};
export const M3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tE = cue('everywhere', t0), tM = cue('million', t0);
  return (
    <Space gx={40} gy={40} glow={C.red}>
      <Cam dur={t1 - t0} push={0.05}>
        <div style={{ position: 'absolute', left: 140, top: 200, width: 1000, height: 562 }}>
          <Framed src={a('goretska.jpg')} w={1000} h={562} p={p(t0 + 0.1, 0.5)} color={C.red} />
          <div style={{ position: 'absolute', top: 600, fontFamily: F.ui, fontSize: 30, color: C.ink, width: 1000, opacity: p(t0 + 0.3, 0.4), fontWeight: 700 }}>How I Make ANY Style of Viral 3D Shorts with Antigravity for Free (Like Zelva Studios, Rick Clips)</div>
          <div style={{ position: 'absolute', top: 690, fontFamily: F.mono, fontSize: 24, color: C.mute, opacity: p(t0 + 0.4, 0.4) }}>Goretska AI · 22:25</div>
        </div>
        <div style={{ position: 'absolute', right: 150, top: 300, textAlign: 'right' }}>
          <Kicker color={C.amber} style={{ opacity: p(tE, 0.4) }}>ONE TUTORIAL ON THIS FORMAT</Kicker>
          <Counter from={0} to={1200000} tA={tM - 0.6} tB={tM + 0.4} t0={t0} style={{ fontFamily: F.head, fontSize: 170, color: C.ink, lineHeight: 1, marginTop: 10, opacity: p(tM - 0.6, 0.3) }} />
          <div style={{ fontFamily: F.head, fontSize: 70, color: C.amber, opacity: p(tM, 0.3) }}>VIEWS</div>
        </div>
      </Cam>
      <Source text="YouTube, @aiGoretksa, views as of 22 Dec 2026" p={p(t0 + 0.6, 0.4)} />
    </Space>
  );
};
export const M4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p, f } = useShot(t0);
  const tP = cue('problem', t0), tC = cue('cheap', t0);
  const jit = p(tC, 0.2) * (1 - p(tC + 0.3, 0.3)) * Math.sin(f * 2.3) * 8;
  return (
    <Space gx={50} gy={50} glow={C.red} grid={0.04}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 130, height: 130, borderRadius: 65, border: `6px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontSize: 96, color: C.red, opacity: p(tP - 0.2, 0.3), transform: `scale(${mix(1.4, 1, p(tP - 0.2, 0.3))})` }}>!</div>
        <div style={{ transform: `translateX(${jit}px)`, marginTop: 30 }}>
          <Reveal text="One *problem*" t0={t0} times={[cue('one', t0), tP]} size={170} accent={{ problem: C.red }} />
        </div>
        <div style={{ fontFamily: F.mono, fontSize: 34, color: C.mute, letterSpacing: 4, marginTop: 20, opacity: p(tC - 0.2, 0.4) }}>THE REASON MOST LOOK CHEAP</div>
      </AbsoluteFill>
    </Space>
  );
};
export const M5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tA = cue('avoid', t0), tT = cue('together', t0), tS = cue('step', tT), tC = cue('computer', tT);
  return (
    <Space gx={50} gy={30}>
      <Cam dur={t1 - t0} push={0.03}>
        <div style={{ position: 'absolute', top: 170, width: '100%', textAlign: 'center' }}>
          <Kicker color={C.amber} style={{ opacity: p(tA - 0.2, 0.4) }}>HOW TO AVOID IT</Kicker>
          <Reveal text="We'll make one *together*" t0={t0} times={[cue("we'll", tA), cue('make', tA), cue('one', tA), tT]} size={110} style={{ marginTop: 20 }} />
        </div>
        <div style={{ position: 'absolute', top: 560, left: 140, right: 140, display: 'flex', gap: 22 }}>
          {STEPS.map((s, i) => {
            const q = p(tS + i * 0.18, 0.35);
            return (
              <div key={s} style={{ flex: 1, height: 230, borderRadius: 16, border: `2px solid ${q > 0.5 ? C.cyan : C.line}`, background: C.panel, padding: 26, opacity: q, transform: `translateY(${mix(50, 0, q)}px)` }}>
                <div style={{ fontFamily: F.mono, fontSize: 26, color: C.amber, fontWeight: 700 }}>0{i + 1}</div>
                <div style={{ fontFamily: F.head, fontSize: 56, color: C.ink, marginTop: 64 }}>{s}</div>
              </div>
            );
          })}
        </div>
        <div style={{ position: 'absolute', top: 870, width: '100%', textAlign: 'center', fontFamily: F.mono, fontSize: 30, color: C.mute, opacity: p(tC - 0.1, 0.4) }}>STEP BY STEP · ON YOUR OWN COMPUTER</div>
      </Cam>
    </Space>
  );
};

// ── TRAP
export const T1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  return (
    <Space gx={50} gy={50} glow={C.red}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Kicker color={C.red} style={{ opacity: p(t0, 0.3) }}>THE PROBLEM</Kicker>
        <Reveal text="Generated *shots*" t0={t0} times={t0 + 0.2} size={160} accent={{ shots: C.red }} style={{ marginTop: 20 }} />
      </AbsoluteFill>
    </Space>
  );
};
const AI3: React.FC<{ t0: number; times: number[]; marks?: number; tMarks?: number[] }> = ({ t0, times, marks = 0, tMarks = [] }) => {
  const { p } = useShot(t0);
  const notes = [['CLOUDS MOVE', 70, 52], ['COLOURS CHANGE', 50, 30], ['CONTINENTS DRIFT', 55, 55]] as const;
  return (
    <>
      {[1, 2, 3].map((n, i) => {
        const q = p(times[i], 0.4);
        const m = marks ? p(tMarks[i] ?? 9e9, 0.35) : 0;
        return (
          <div key={n} style={{ position: 'absolute', left: 250 + i * 500, top: 210, width: 420, height: 680 }}>
            <Framed src={a(`ai_earth_${n}.jpg`)} w={420} h={680} p={q} color={m > 0.5 ? C.red : C.cyan} label={`SHOT ${n}`} />
            {m > 0 ? (
              <div style={{ position: 'absolute', left: notes[i][1] + '%', top: notes[i][2] + '%', transform: `translate(-50%,-50%) scale(${mix(1.6, 1, m)})`, opacity: m, width: 220, height: 220, borderRadius: 110, border: `5px solid ${C.red}`, boxShadow: `0 0 24px ${C.red}` }} />
            ) : null}
            {m > 0 ? <div style={{ position: 'absolute', top: 705, width: 420, textAlign: 'center', fontFamily: F.mono, fontSize: 26, fontWeight: 700, color: C.red, opacity: m }}>{notes[i][0]}</div> : null}
          </div>
        );
      })}
    </>
  );
};
export const T2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tS = cue('shot', t0), tN1 = cue('next', tS), tN2 = cue('next', tN1 + 0.2);
  return (
    <Space gx={50} gy={10}>
      <div style={{ position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: F.mono, fontSize: 30, color: C.mute, opacity: p(t0, 0.4) }}>
        PROMPT: <span style={{ color: C.ink }}>"cinematic 3D render of planet Earth seen from space…"</span>
      </div>
      <AI3 t0={t0} times={[tS - 0.2, tN1, tN2]} />
    </Space>
  );
};
export const T3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tC = cue('clouds', t0), tCo = cue('colours', t0), tW = cue('wrong', t0);
  return (
    <Space gx={50} gy={10} glow={C.red}>
      <div style={{ position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: F.head, fontSize: 80, color: C.ink, opacity: p(t0, 0.3) }}>SAME PROMPT. <span style={{ color: C.red }}>THREE DIFFERENT EARTHS.</span></div>
      <AI3 t0={t0} times={[t0 - 5, t0 - 5, t0 - 5]} marks={1} tMarks={[tC, tCo, tW]} />
      <Source text="Generated for this video: one AI image model, one prompt, three seeds" p={p(t0 + 0.5, 0.4)} />
    </Space>
  );
};
export const T4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tF = cue('fake', t0), tSc = cue('science', t0);
  return (
    <Space gx={60} gy={50} glow={C.red}>
      <Cam dur={t1 - t0} push={0.03}>
        <div style={{ position: 'absolute', left: 130, top: 200, width: 560 }}>
          <Reveal text="It feels / *fake.*" t0={t0} times={[cue('it', t0), cue('feels', t0), tF]} size={150} accent={{ 'fake.': C.red }} style={{ justifyContent: 'flex-start' }} />
          <div style={{ fontFamily: F.ui, fontSize: 34, color: C.mute, marginTop: 40, lineHeight: 1.4, opacity: p(tSc - 0.4, 0.5) }}>And YouTube's monetization policy even names this one.</div>
        </div>
        <PageQuote page={{ png: a('pol_clips.png'), w: 1440, h: 1084, boxes: [[827, 520, 41, 20], [227, 544, 305, 20]] }} t0={t0} tIn={tSc - 0.6} tHi={tSc} w={1020} h={620} zoom={1.45} style={{ right: 110, top: 230 }} color={C.red} />
      </Cam>
      <Source text="support.google.com/youtube/answer/1311392 · YouTube channel monetization policies" p={p(tSc - 0.4, 0.4)} />
    </Space>
  );
};
const CODE = [
  "registerShot('s01', { kind: '3d',",
  '  init(T) {',
  '    const st = W.spaceStage({ sunDir: SUN });',
  '    const earth = st.add(W.earth({ r: 2, sunDir: st.sunDir }));',
  '    const sun = st.add(W.sun({ r: 7 }));',
  "    const wave = st.add(W.shockwave({ r0: 2.05, r1: 4.2 }));",
  '    return { stage: st, earth, sun, wave };',
  '  },',
  '  draw(s, t, info, T) {',
  '    s.earth.update(spinAngle(t), 1);',
  '    W.push(s.stage.camera, t, { from: [1.6, 1.2, 11.5],',
  '                                to: [0.6, 0.6, 8.2] });',
  '  } });',
];
export const CodeView: React.FC<{ t0: number; tIn: number; lines?: string[]; hi?: [number, number][]; size?: number }> = ({ t0, tIn, lines = CODE, hi = [], size = 24 }) => {
  const f = useCurrentFrame();
  const now = f / FPS + t0;
  return (
    <div style={{ fontFamily: F.mono, fontSize: size, lineHeight: 1.6, padding: '24px 28px', color: C.ink }}>
      {lines.map((l, i) => {
        const q = clamp01((now - tIn) * 9 - i);
        const h = hi.find(([li, tt]) => li === i && now >= tt);
        return (
          <div key={i} style={{ opacity: q, whiteSpace: 'pre', background: h ? 'rgba(255,177,59,.16)' : 'none', borderLeft: h ? `4px solid ${C.amber}` : '4px solid transparent', paddingLeft: 10 }}>
            <span style={{ color: C.dim, marginRight: 18 }}>{String(i + 1).padStart(2, ' ')}</span>
            {l.split(/(W\.[a-zA-Z]+|T\.[a-zA-Z]+|registerShot|const|return)/).map((seg, k) => (
              <span key={k} style={{ color: /^W\.|^T\./.test(seg) ? C.cyan : /registerShot|const|return/.test(seg) ? C.violet : C.ink }}>{seg}</span>
            ))}
          </div>
        );
      })}
    </div>
  );
};
export const T5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tD = cue('differently', t0), tC = cue('code', t0), tW = cue('world', t0), tCam = cue('camera', tW);
  return (
    <Space gx={70} gy={40}>
      <Cam dur={t1 - t0} push={0.025}>
        <div style={{ position: 'absolute', top: 60, left: 120, opacity: p(tD - 0.2, 0.4) }}>
          <Kicker color={C.mint}>THE FIX</Kicker>
          <div style={{ fontFamily: F.head, fontSize: 84, color: C.ink, marginTop: 8 }}>DON'T GENERATE IT. <span style={{ color: C.cyan }}>BUILD IT.</span></div>
        </div>
        <Win title="scenes/shots/01_space.js" w={1000} h={680} p={p(tC - 0.5, 0.5)} style={{ left: 120, top: 290 }}>
          <CodeView t0={t0} tIn={tC - 0.3} hi={[[3, tW], [9, tCam], [10, tCam]]} />
        </Win>
        <div style={{ position: 'absolute', left: 1240, top: 200 }}>
          <Framed src={a('raw3d.mp4')} video w={450} h={800} p={p(tW - 0.3, 0.5)} label="ONE REAL 3D WORLD" color={C.mint} />
        </div>
      </Cam>
    </Space>
  );
};
export const T6: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tS = cue('same', t0), tN = cue('numbers', t0), tA = cue('asking', t0);
  const fr = ['s01_1.53.png', 's07_25.25.png', 's08_29.02.png'];
  return (
    <Space gx={50} gy={20} glow={C.mint}>
      <div style={{ position: 'absolute', top: 70, width: '100%', textAlign: 'center' }}>
        <Reveal text="Same *planet.* every shot." t0={t0} times={[tS, tS + 0.15, tS + 0.3, tS + 0.4]} size={96} accent={{ 'planet.': C.mint }} />
      </div>
      {fr.map((s, i) => (
        <div key={s} style={{ position: 'absolute', left: 230 + i * 520, top: 260 }}>
          <Framed src={a(s)} w={400} h={711} p={p(tS - 0.2 + i * 0.12, 0.4)} color={C.mint} label={`SHOT ${['1', '7', '8'][i]}`} />
        </div>
      ))}
      <div style={{ position: 'absolute', right: 80, bottom: 60, opacity: p(tN, 0.3) }}><Chip color={C.cyan}>✓ SHARP NUMBERS</Chip></div>
      <div style={{ position: 'absolute', left: 80, bottom: 60, opacity: p(tA - 0.3, 0.3) }}><Chip color={C.amber}>✓ CHANGE ANYTHING BY ASKING</Chip></div>
    </Space>
  );
};
