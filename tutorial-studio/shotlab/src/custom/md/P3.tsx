// Part 3: cast · voice · render · result  (voice timeline 232.38 – 312.71 s). The finished episode is spliced in by ffmpeg after "Here it is."
import React from 'react';
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { C, F, FPS, EASE, ramp, mix, cue, useShot, Shell, Stage, Cam, Kicker, Reveal, Source, Phone, Cover, Slash, Leak, FontFaces } from './ns';
import { Door } from './P1';

type ShotP = { t0: number; t1: number };

// a zoomed window into a 1080x1920 episode frame, centred on (cx, cy) in source px
const EpCrop: React.FC<{ src: string; w: number; h: number; cx: number; cy: number; zoom: number; style?: React.CSSProperties }> = ({ src, w, h, cx, cy, zoom, style }) => {
  const iw = 1080 * zoom, ih = 1920 * zoom;
  return (
    <div style={{ width: w, height: h, overflow: 'hidden', position: 'relative', borderRadius: 16, ...style }}>
      <Img src={staticFile(`md/${src}`)} style={{ position: 'absolute', width: iw, height: ih, left: w / 2 - cx * zoom, top: h / 2 - cy * zoom }} />
    </div>
  );
};
const Win: React.FC<{ title: string; w: number; h: number; children?: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({ title, w, h, children, style, dark = true }) => (
  <div style={{ width: w, height: h, background: dark ? '#0D1017' : '#F5F1EA', borderRadius: 16, overflow: 'hidden', boxShadow: '0 40px 110px rgba(0,0,0,.65)', border: '1px solid #2A2F3C', ...style }}>
    <div style={{ height: 46, background: dark ? '#171B24' : '#E7E0D4', display: 'flex', alignItems: 'center', gap: 9, padding: '0 18px' }}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
      <div style={{ marginLeft: 14, fontFamily: F.mono, fontSize: 19, color: dark ? C.mute : '#6B5A4A' }}>{title}</div>
    </div>
    <div style={{ position: 'relative', height: h - 46 }}>{children}</div>
  </div>
);

// ───────────────── CAST
const C1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const tD = cue('different', t0), tI = cue('inconsistent', t0);
  const hues = [0, 40, 200, 300];
  return (
    <Shell lb={1}>
      <Stage tint="#1A0B12" glow={[50, 50]} />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
        {[0, 1, 2, 3].map((i) => {
          const a = p(tD - 0.3 + i * 0.16, 0.3, EASE.overshoot);
          return (
            <div key={i} style={{ opacity: a, transform: `translateY(${mix(40, 0, a)}px) rotate(${(i - 1.5) * 2}deg)`, filter: `hue-rotate(${hues[i]}deg) saturate(${1 + i * 0.3})` }}>
              <EpCrop src={['ep_s1.jpg', 'ep_s3.jpg', 'ep_s5.jpg', 'ep_s7.jpg'][i]} w={330} h={420} cx={[300, 300, 300, 300][i]} cy={1000} zoom={[1.2, 1.5, 1.0, 1.8][i]} />
              <div style={{ fontFamily: F.mono, fontSize: 22, color: C.mute, textAlign: 'center', marginTop: 12 }}>SHOT {i + 1}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, textAlign: 'center', fontFamily: F.bebas, fontSize: 80, color: C.bone, opacity: p(t0 + 0.3, 0.3) }}>A GREAT SCRIPT STILL <span style={{ color: C.crimson }}>DIES</span> IF…</div>
      <div style={{ position: 'absolute', bottom: 160, left: 0, right: 0, textAlign: 'center', opacity: p(tI - 0.1, 0.3) }}>
        <span style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: '#fff', background: C.crimson, padding: '10px 22px', letterSpacing: 2 }}>POLICY: "INCONSISTENT AI CLIPS"</span>
      </div>
      <div style={{ position: 'absolute', top: 240, right: 140, fontFamily: F.mono, fontSize: 22, color: C.amber, opacity: p(tD, 0.3) }}>simulated drift</div>
    </Shell>
  );
};
const CODE: [string, string][] = [
  ['// cast.js — Wrong Number. Reused unchanged in every episode.', 'cm'],
  ["import { person } from '/library/cast/index.js';", ''],
  ['', ''],
  ["export const MAYA = person('woman_bun', 'nurse', {", 'maya'],
  ["  name: 'MAYA', skin: 'tan', hairColor: 'black',", 'maya'],
  ["  color: '#5ac8c8', legs: '#5ac8c8', prop: null });", 'maya'],
  ['', ''],
  ["export const HALE = person('man_beard', 'doctor', {", 'hale'],
  ["  name: 'HALE', prop: null });", 'hale'],
];
const CodeView: React.FC<{ hl?: string; lock?: number }> = ({ hl, lock = 0 }) => (
  <div style={{ padding: '26px 30px', fontFamily: F.mono, fontSize: 25, lineHeight: 1.7 }}>
    {CODE.map(([s, k], i) => (
      <div key={i} style={{ color: k === 'cm' ? '#6B7A8F' : C.bone, background: hl && k === hl ? 'rgba(92,225,230,.13)' : 'transparent', borderLeft: hl && k === hl ? `4px solid ${C.cyan}` : '4px solid transparent', paddingLeft: 12, whiteSpace: 'pre', minHeight: 42 }}>
        {s.split(/('[^']*')/).map((t, j) => <span key={j} style={{ color: t.startsWith("'") ? C.amber : undefined }}>{t}</span>)}
        {k === 'maya' && i === 3 && lock > 0 ? <span style={{ marginLeft: 16, color: C.green, opacity: lock }}>🔒 locked</span> : null}
      </div>
    ))}
  </div>
);
const C2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tF = cue('free', t0), tC = cue('claude', cue('inside', t0)), tE = cue('every', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#0E2B31" glow={[50, 50]} />
      <Cam dur={t1 - t0} push={0.06}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 34 }}>
          <div style={{ position: 'relative', fontFamily: F.bebas, fontSize: 90, color: C.mute, opacity: p(t0 + 0.3, 0.3) }}>RANDOM VIDEO CLIPS<Slash p={p(cue('random', t0) + 0.6, 0.3)} thick={14} angle={-4} /></div>
          <div style={{ display: 'flex', gap: 40, alignItems: 'center', opacity: p(tF - 0.1, 0.4), transform: `translateY(${mix(40, 0, p(tF - 0.1, 0.5))}px)` }}>
            <Win title="claude — aitrends-2d-studio" w={1100} h={360}>
              <div style={{ padding: '30px 36px', fontFamily: F.mono, fontSize: 30, color: C.bone, lineHeight: 1.6 }}>
                <div><span style={{ color: C.cyan }}>›</span> /new-reel</div>
                <div style={{ color: C.mute }}>2D cartoon kit · characters, sets, voices, captions</div>
                <div style={{ color: C.green, opacity: p(tC - 0.1, 0.3) }}>✓ runs inside Claude Code · free</div>
                <div style={{ color: C.amber, opacity: p(tE - 0.1, 0.3) }}>✓ every character is drawn by code</div>
              </div>
            </Win>
          </div>
        </AbsoluteFill>
      </Cam>
      <div style={{ position: 'absolute', top: 175, right: 150, fontFamily: F.bebas, fontSize: 64, color: C.green, opacity: p(tF, 0.3), transform: `rotate(6deg)` }}>FREE 2D KIT</div>
    </Shell>
  );
};
const C3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const cs = [cue('face.', t0), cue('scrubs.', t0), cue('voice.', t0), cue('shot.', t0)];
  const src = ['ep_s1.jpg', 'ep_s3.jpg', 'ep_s5.jpg', 'ep_s8.jpg'];
  const lab = ['SAME FACE', 'SAME SCRUBS', 'SAME VOICE', 'EVERY SHOT'];
  const zooms = [{ cy: 960, z: 1.9 }, { cy: 1080, z: 1.25 }, { cy: 960, z: 1.5 }, { cy: 1000, z: 1.0 }];
  return (
    <Shell lb={1}>
      <Stage tint="#0E2B31" glow={[50, 50]} />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 30, paddingTop: 30 }}>
        {src.map((s, i) => {
          const a = p(cs[i] - 0.3, 0.35, EASE.overshoot);
          const col = i === 2 ? C.amber : C.cyan;
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: a, transform: `translateY(${mix(50, 0, a)}px)` }}>
              <EpCrop src={s} w={360} h={500} cx={300} cy={zooms[i].cy} zoom={zooms[i].z} style={{ border: `4px solid ${col}` }} />
              <div style={{ fontFamily: F.bebas, fontSize: 60, color: col }}>{lab[i]}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, textAlign: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: C.mute, letterSpacing: 3, opacity: p(t0, 0.3) }}>REAL FRAMES · WRONG NUMBER EP. 1</div>
      <Source text="voice: af_heart (Kokoro) in every line" t={cs[2] - t0} />
    </Shell>
  );
};
const C4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tO = cue('once', t0), tL = cue('locked.', t0), tV = cue('viewers', t0), tT = cue('three.', t0);
  const showEps = f >= at(tV - 0.3);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[40, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 1 - ramp(f, at(tV - 0.4), 8) }}>
        <Win title="scenes/cast.js" w={1260} h={520} style={{ transform: `scale(${mix(0.95, 1, p(t0, 0.5))})` }}>
          <CodeView hl={f >= at(tO - 0.2) ? 'maya' : undefined} lock={p(tL - 0.1, 0.3)} />
        </Win>
        <div style={{ position: 'absolute', right: 230, top: 170, fontFamily: F.bebas, fontSize: 140, color: C.green, opacity: p(tL - 0.1, 0.2), transform: `rotate(-8deg) scale(${mix(1.6, 1, p(tL - 0.1, 0.25))})`, border: `8px solid ${C.green}`, padding: '0 26px' }}>LOCKED</div>
      </AbsoluteFill>
      {showEps ? (
        <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 60 }}>
          {[1, 2, 3].map((n, i) => {
            const a = p(tV - 0.2 + i * 0.5, 0.35, EASE.overshoot);
            return (
              <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: a, transform: `scale(${mix(0.8, 1, a)})` }}>
                <EpCrop src={['ep_s2.jpg', 'ep_s4.jpg', 'ep_s6.jpg'][i]} w={360} h={460} cx={300} cy={980} zoom={1.4} style={{ border: `4px solid ${n === 3 ? C.amber : '#2A2F3C'}` }} />
                <div style={{ fontFamily: F.bebas, fontSize: 64, color: n === 3 ? C.amber : C.bone }}>EPISODE {n}</div>
              </div>
            );
          })}
          <div style={{ position: 'absolute', top: 160, fontFamily: F.serifI, fontSize: 62, color: C.bone, opacity: p(tT - 0.4, 0.4) }}>“I know her.”</div>
        </AbsoluteFill>
      ) : null}
    </Shell>
  );
};

// ───────────────── VOICE
const Wave: React.FC<{ color: string; seed: number; on: number; bars?: number }> = ({ color, seed, on, bars = 46 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5, height: 120 }}>
      {Array.from({ length: bars }, (_, i) => {
        const h = 10 + on * 90 * Math.abs(Math.sin(i * 0.7 + seed + f * 0.22) * Math.sin(i * 0.23 + seed * 2 + f * 0.05));
        return <div key={i} style={{ width: 8, height: h, background: color, borderRadius: 4 }} />;
      })}
    </div>
  );
};
const V1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tTwo = cue('two', t0), tR = cue('record', t0), tK = cue('cocoa', t0), tS = cue('source', t0), tOwn = cue('computer.', t0);
  const card = (n: string, title: string, sub: string, col: string, a: number, icon: React.ReactNode) => (
    <div style={{ width: 640, height: 470, background: '#141821', borderRadius: 24, padding: 46, display: 'flex', flexDirection: 'column', gap: 18, opacity: mix(0.22, 1, a), transform: `translateY(${mix(30, 0, a)}px)`, borderTop: `10px solid ${col}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div style={{ fontFamily: F.bebas, fontSize: 90, color: col, lineHeight: 0.8 }}>{n}</div>{icon}</div>
      <div style={{ fontFamily: F.bebas, fontSize: 84, color: C.bone, lineHeight: 0.95 }}>{title}</div>
      <div style={{ fontFamily: F.ui, fontSize: 32, color: C.mute }}>{sub}</div>
    </div>
  );
  return (
    <Shell lb={1}>
      <Stage tint="#1B1430" glow={[50, 50]} />
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, textAlign: 'center', fontFamily: F.bebas, fontSize: 76, color: C.bone, opacity: p(t0, 0.3) }}>SHE NEEDS A VOICE · <span style={{ color: C.green }}>{p(tTwo, 0.2) > 0 ? '2 FREE OPTIONS' : ''}</span></div>
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 70, paddingTop: 70 }}>
        {card('01', 'RECORD IT YOURSELF', 'on your phone', C.cyan, p(tR - 0.1, 0.4, EASE.overshoot),
          <svg width="80" height="110" viewBox="0 0 80 110"><rect x="22" y="6" width="36" height="62" rx="18" fill="none" stroke={C.cyan} strokeWidth="7" /><path d="M8 50 C8 92 72 92 72 50 M40 86 L40 104" fill="none" stroke={C.cyan} strokeWidth="7" strokeLinecap="round" /></svg>)}
        {card('02', 'KOKORO', p(tS - 0.2, 0.3) > 0 ? (p(tOwn - 0.1, 0.3) > 0 ? 'free · open source · runs on your own computer' : 'free · open source voice model') : 'text → voice', C.amber, p(tK - 0.1, 0.4, EASE.overshoot),
          <Wave color={C.amber} seed={2} on={p(tK, 0.4)} bars={14} />)}
      </AbsoluteFill>
    </Shell>
  );
};
const V2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tG = cue('give', t0), tN = cue('never', t0), tSw = cue('swap', t0);
  const active = Math.floor(f / 20) % 2;
  const row = (name: string, voice: string, col: string, i: number) => {
    const a = p(t0 + 0.3 + i * 0.4, 0.4, EASE.overshoot);
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, opacity: a, transform: `translateX(${mix(-80, 0, a)}px)` }}>
        <div style={{ width: 230, fontFamily: F.bebas, fontSize: 90, color: col }}>{name}</div>
        <div style={{ width: 300, fontFamily: F.mono, fontSize: 30, color: C.bone, background: '#141821', padding: '14px 20px', borderRadius: 12, border: `2px solid ${col}` }}>{voice}</div>
        <Wave color={col} seed={i * 3 + 1} on={active === i ? 1 : 0.15} />
      </div>
    );
  };
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 50]} />
      <div style={{ position: 'absolute', top: 165, left: 0, right: 0, textAlign: 'center', fontFamily: F.bebas, fontSize: 72, color: C.mute, opacity: p(t0, 0.3) }}>ONE CHARACTER · ONE VOICE</div>
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 210, gap: 50 }}>
        {row('MAYA', 'af_heart', C.cyan, 0)}
        {row('DR. HALE', 'bm_george', C.amber, 1)}
      </AbsoluteFill>
      <div style={{ position: 'absolute', bottom: 160, right: 170, fontFamily: F.bebas, fontSize: 110, color: C.crimson, opacity: p(tN - 0.1, 0.2), transform: `rotate(-5deg) scale(${mix(1.5, 1, p(tSw - 0.1, 0.25))})`, border: `7px solid ${C.crimson}`, padding: '0 22px' }}>NEVER SWAP</div>
    </Shell>
  );
};
const V3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tM = cue('music', t0), tS = cue('sound', t0), tK = cue('knock', t0), tH = cue('hit.', t0);
  const head = mix(0.05, 0.95, ramp(f, 0, (t1 - t0) * FPS, EASE.linear));
  const knockX = 0.62;
  const lane = (label: string, col: string, a: number, blocks: [number, number][], h = 70) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, opacity: a }}>
      <div style={{ width: 170, fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: col }}>{label}</div>
      <div style={{ position: 'relative', width: 1300, height: h, background: '#121620', borderRadius: 10 }}>
        {blocks.map(([x, w], i) => <div key={i} style={{ position: 'absolute', left: `${x * 100}%`, width: `${w * 100}%`, top: 8, bottom: 8, background: col, opacity: 0.85, borderRadius: 8, transformOrigin: 'left', transform: `scaleX(${a})` }} />)}
      </div>
    </div>
  );
  const kp = p(tK, 0.25);
  return (
    <Shell lb={1}>
      <Stage tint="#160F08" glow={[50, 50]} />
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 150, gap: 26 }}>
        {lane('VOICE', C.bone, 1, [[0.02, 0.12], [0.18, 0.1], [0.32, 0.14], [0.5, 0.1], [0.66, 0.16], [0.86, 0.1]])}
        {lane('MUSIC', C.cyan, p(tM - 0.1, 0.5), [[0, 0.6], [0.64, 0.36]])}
        {lane('SFX', C.amber, p(tS - 0.1, 0.5), [[0.1, 0.015], [0.27, 0.015], [0.45, 0.015], [knockX, 0.03], [0.9, 0.015]])}
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 150 + 194 + 1300 * head, top: 330, width: 4, height: 330, background: C.crimson }} />
      <div style={{ position: 'absolute', left: 150 + 194 + 1300 * knockX - 70, top: 720, fontFamily: F.bebas, fontSize: 100, color: C.amber, opacity: kp, transform: `scale(${mix(1.6, 1, kp)}) rotate(-4deg)` }}>KNOCK</div>
      <div style={{ position: 'absolute', right: 120, top: 150, opacity: p(tK - 0.3, 0.3), transform: 'scale(0.55)', transformOrigin: 'top right' }}><Door knock={ramp(f, at(tK), 12)} light={0.7} w={300} /></div>
      <div style={{ position: 'absolute', top: 165, left: 150, fontFamily: F.bebas, fontSize: 70, color: C.bone, opacity: p(t0, 0.3) }}>THE KIT ADDS MUSIC + SFX</div>
    </Shell>
  );
};

// ───────────────── RENDER
const R1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tR = cue('render', t0), tV = cue('9x16.', t0);
  const txt = 'render episode one, vertical 9:16';
  const shown = ramp(f, at(tR - 0.1), at(tV + 0.3) - at(tR - 0.1), EASE.linear) * txt.length;
  const fr = ramp(f, at(tV), 16, EASE.smooth);
  return (
    <Shell lb={1}>
      <Stage tint="#0E2B31" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 80 }}>
        <Win title="claude — wrong-number-ep1" w={1000} h={300} style={{ opacity: p(t0, 0.3) }}>
          <div style={{ padding: '40px 40px', fontFamily: F.mono, fontSize: 38, color: C.bone }}><span style={{ color: C.cyan }}>› </span>{txt.slice(0, Math.round(shown))}{f % 30 < 16 ? <span style={{ color: C.cyan }}>▍</span> : null}</div>
        </Win>
        <div style={{ width: mix(480, 270, fr), height: mix(270, 480, fr), border: `5px solid ${C.amber}`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.bebas, fontSize: 70, color: C.amber, opacity: p(tV - 0.4, 0.3) }}>{fr > 0.5 ? '9:16' : '16:9'}</div>
      </AbsoluteFill>
    </Shell>
  );
};
const CMDS: [string, string][] = [
  ['builds', 'node render.mjs --project projects/wrong-number-ep1 --sheet'],
  ['times', 'python3 tools/transcribe.py  → timeline/words.json'],
  ['puts', 'captions: reels safe zone · 1080×1920'],
  ['exports', 'python3 audio/mix.py → out/Wrong_Number_-_Episode_1.mp4'],
];
const R2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const ts = CMDS.map(([w]) => cue(w, t0));
  const tAll = cue('renders', t0);
  const n = Math.round(mix(0, 771, ramp(f, at(tAll - 0.3), at(t1) - at(tAll - 0.3), EASE.swift)));
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[40, 50]} />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 50 }}>
        <Win title="terminal · aitrends-2d-studio" w={1000} h={640}>
          <div style={{ padding: '26px 30px', fontFamily: F.mono, fontSize: 24, lineHeight: 1.6 }}>
            {CMDS.map(([w, c], i) => (
              <div key={i} style={{ opacity: p(ts[i] - 0.1, 0.25), marginBottom: 18 }}>
                <div style={{ color: C.bone }}><span style={{ color: C.green }}>$ </span>{c}</div>
                <div style={{ color: C.green, fontSize: 21 }}>✓ {['8 shots built · contact sheet ok', 'every line timed to the voice', 'captions placed', 'mixed at −14 LUFS · exported'][i]}</div>
              </div>
            ))}
            <div style={{ color: C.amber, opacity: p(tAll - 0.2, 0.3) }}>rendering frames {n}/771 · this computer</div>
            <div style={{ height: 12, background: '#1B1F2A', borderRadius: 6, marginTop: 10, opacity: p(tAll - 0.2, 0.3) }}><div style={{ width: `${(n / 771) * 100}%`, height: '100%', background: C.amber, borderRadius: 6 }} /></div>
          </div>
        </Win>
        <div style={{ opacity: p(ts[0] + 0.2, 0.4), transform: `rotate(2deg) translateY(${mix(40, 0, p(ts[0] + 0.2, 0.5))}px)` }}>
          <div style={{ fontFamily: F.mono, fontSize: 20, color: C.mute, marginBottom: 10 }}>build/sheets/sheet_01.png</div>
          <Img src={staticFile('md/ep_sheet.jpg')} style={{ width: 600, borderRadius: 10, boxShadow: '0 30px 80px rgba(0,0,0,.6)' }} />
        </div>
      </AbsoluteFill>
      <Source text="the real commands for this episode" t={0.3} />
    </Shell>
  );
};
const R3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tZ = cue('zero.', t0), tO = cue('only', t0);
  const items = [['2D animation kit', 'free'], ['Kokoro voices', 'free'], ['music · CC BY', 'free'], ['render · own computer', 'free']];
  return (
    <Shell lb={1}>
      <Stage tint="#0A1F16" glow={[50, 50]} />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 120 }}>
        <div style={{ width: 640, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontFamily: F.mono, fontSize: 26, color: C.mute, letterSpacing: 3 }}>TOTAL COST IN TOOLS</div>
          {items.map(([a, b], i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: F.mono, fontSize: 32, color: C.bone, borderBottom: '1px dashed #2A2F3C', paddingBottom: 10, opacity: p(t0 + 0.2 + i * 0.35, 0.3) }}><span>{a}</span><span style={{ color: C.green }}>{b}</span></div>
          ))}
          <div style={{ fontFamily: F.ui, fontSize: 30, color: C.amber, marginTop: 18, opacity: p(tO - 0.1, 0.3) }}>you only need: your Claude account</div>
        </div>
        <div style={{ fontFamily: F.bebas, fontSize: 420, color: C.green, lineHeight: 0.8, opacity: p(tZ - 0.1, 0.2), transform: `scale(${mix(1.5, 1, p(tZ - 0.1, 0.3, EASE.overshoot))})`, textShadow: `0 0 60px ${C.green}55` }}>$0</div>
      </AbsoluteFill>
    </Shell>
  );
};
const RE1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  return (
    <Shell lb={mix(1, 2, ramp(f, 4, 12, EASE.smooth))} grain={0.1}>
      <AbsoluteFill style={{ background: '#000', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ fontFamily: F.mono, fontSize: 26, color: C.cyan, letterSpacing: 6, opacity: p(t0, 0.2) }}>▶ EPISODE 1</div>
        <div style={{ fontFamily: F.bebas, fontSize: 200, color: C.bone, opacity: p(t0, 0.2) }}>WRONG NUMBER</div>
      </AbsoluteFill>
    </Shell>
  );
};
const RE2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tW = cue('who', t0), tQ = cue('question', t0), tT = cue('tap', t0);
  const tap = p(tT, 0.3);
  return (
    <Shell lb={1}>
      <Stage tint="#0B1626" glow={[50, 50]} base="#030406" />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 110 }}>
        <div style={{ position: 'relative', opacity: p(t0, 0.3) }}>
          <Phone w={330}><Cover src="md/ep_s8.jpg" /></Phone>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: F.bebas, fontSize: 300, color: C.crimson, opacity: p(tW, 0.3), textShadow: '0 0 40px #000' }}>?</div>
        </div>
        <div style={{ width: 760 }}>
          <div style={{ fontFamily: F.bebas, fontSize: 110, color: C.bone, lineHeight: 0.95, opacity: p(tW - 0.1, 0.3) }}>WHO SENT THAT MESSAGE?</div>
          <div style={{ fontFamily: F.ui, fontSize: 40, color: C.mute, marginTop: 20, opacity: p(tQ - 0.1, 0.3) }}>one open question →</div>
          <div style={{ marginTop: 30, display: 'inline-flex', alignItems: 'center', gap: 20, background: tap > 0.5 ? C.cyan : '#141821', color: tap > 0.5 ? '#000' : C.bone, padding: '22px 36px', borderRadius: 18, fontFamily: F.bebas, fontSize: 72, opacity: p(tQ + 0.4, 0.3), transform: `scale(${1 - 0.06 * Math.sin(Math.PI * tap)})` }}>▶ EPISODE 2</div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

const T = (w: string, after = 0) => cue(w, after);
export const P3_START = 232.38, P3_END = 312.71;
export const P3_SPLICE = 306.5; // the episode is spliced in here (voice time); RE1 holds the title card until then
export const P3_SHOTS: [number, React.FC<ShotP>][] = [
  [232.38, C1], [T('so', 239), C2], [T('same', 248.4), C3], [T('in', 253), C4],
  [T('now', 262), V1], [T('a', 273.3), V2], [T('then', 279.4), V3],
  [T('then', 285), R1], [T('it', 290), R2], [T('total', 299.5), R3],
  [T('here', 305.2), RE1], [T('so', 306.7), RE2],
];
export const MDP3: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <FontFaces />
    {P3_SHOTS.map(([t, Comp], i) => {
      const t1 = i + 1 < P3_SHOTS.length ? P3_SHOTS[i + 1][0] : P3_END;
      const from = Math.round((t - P3_START) * FPS), dur = Math.round((t1 - P3_START) * FPS) - from;
      return <Sequence key={i} from={from} durationInFrames={dur}><Comp t0={t} t1={t1} /></Sequence>;
    })}
  </AbsoluteFill>
);
