// Video 3, part D: step 6 (render + finish), the result, what keeps it monetized, recap.
import React from 'react';
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { C, F, FPS, EASE, mix, ramp, cue, useShot, Space, Cam, Reveal, Kicker, Chip, Source, Win, Term, Framed, Rail, StepTitle, PageQuote, Counter, STEPS } from './wi';
import type { ShotP } from './A';
const a = (s: string) => `wi/a/${s}`;

// ── STEP 6: RENDER AND FINISH
export const R1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p, t } = useShot(t0);
  const tF = cue('frame', t0), tC = cue('coffee', t0);
  const k = Math.min(1, Math.max(0, (t - tF + 0.3) / Math.max(1, t1 - tF - 0.5)));
  const fr = Math.round(1038 * EASE.smooth(k));
  return (
    <Space gx={75} gy={60}>
      <Rail step={6} t0={t0} tIn={t0} />
      <StepTitle n={6} title="Render & finish" t0={t0} tIn={t0 + 0.05} style={{ position: 'absolute', left: 120, top: 170 }} />
      <Win title="node render.mjs --project projects/what-if-earth-stops" w={1150} h={560} p={p(tF - 0.6, 0.5)} style={{ left: 120, top: 430 }}>
        <Term t0={t0} size={27} lines={[
          { t: tF - 0.4, text: '  48/1038 frames  1.60 fps  elapsed 0m30s  eta 10m19s', k: 'out' },
          { t: tF + 0.6, text: ' 480/1038 frames  2.10 fps  elapsed 3m48s  eta 4m25s', k: 'out' },
          { t: tF + 1.6, text: ' 960/1038 frames  1.89 fps  elapsed 8m27s  eta 0m41s', k: 'out' },
          { t: tF + 2.6, text: 'Done: build/video_silent.mp4  (9m59s)', k: 'ok' },
        ]} />
        <div style={{ position: 'absolute', left: 28, right: 28, bottom: 34 }}>
          <div style={{ fontFamily: F.mono, fontSize: 24, color: C.amber, marginBottom: 10 }}>{fr} / 1038 frames</div>
          <div style={{ height: 16, borderRadius: 8, background: C.line }}><div style={{ width: `${(fr / 1038) * 100}%`, height: '100%', borderRadius: 8, background: C.amber }} /></div>
        </div>
      </Win>
      <div style={{ position: 'absolute', left: 1340, top: 470, width: 460, opacity: p(tC - 0.6, 0.4) }}>
        <div style={{ fontSize: 150 }}>☕</div>
        <div style={{ fontFamily: F.head, fontSize: 76, color: C.ink, lineHeight: 1 }}>START IT.<br />WALK AWAY.</div>
        <div style={{ fontFamily: F.mono, fontSize: 24, color: C.mute, marginTop: 16 }}>~10 min here · 4 CPU threads, no GPU</div>
      </div>
      <Source text="Real render log of the reel in this video" p={p(tF, 0.4)} />
    </Space>
  );
};
export const R2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tH = cue('title', t0), tCap = cue('captions', t0), tM = cue('music', t0), tS = cue('effects', t0), tV = cue('vertical', t0);
  const items: [string, number, string][] = [['HOOK TITLE', tH, C.amber], ['WORD-BY-WORD CAPTIONS', tCap, C.cyan], ['MUSIC FOR THE MOOD', tM, C.violet], ['SOUND ON BIG MOMENTS', tS, C.red], ['9:16 EXPORT', tV, C.mint]];
  return (
    <Space gx={50} gy={50}>
      <Rail step={6} t0={t0} tIn={t0 - 1} />
      <div style={{ position: 'absolute', left: 140, top: 160 }}>
        <Framed src={a('raw3d.mp4')} video w={400} h={711} p={p(t0, 0.4)} label="3D RENDER" color={C.dim} />
      </div>
      <div style={{ position: 'absolute', left: 620, top: 220, width: 640 }}>
        <Kicker style={{ opacity: p(t0, 0.3) }}>THE FINISHER ADDS</Kicker>
        {items.map(([s, tt, col]) => (
          <div key={s} style={{ marginTop: 26, display: 'flex', alignItems: 'center', gap: 18, opacity: p(tt - 0.15, 0.3), transform: `translateX(${mix(-30, 0, p(tt - 0.15, 0.3))}px)` }}>
            <div style={{ width: 18, height: 18, borderRadius: 9, background: col }} />
            <div style={{ fontFamily: F.head, fontSize: 64, color: C.ink }}>{s}</div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 1360, top: 160 }}>
        <Framed src={a('reel.mp4')} video w={400} h={711} p={p(tH - 0.3, 0.4)} label="FINISHED SHORT" color={C.amber} />
      </div>
    </Space>
  );
};

// ── RESULT
export const RS1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tQ = cue('question', t0), tO = cue('out', tQ);
  return (
    <Space gx={50} gy={40} glow={C.amber}>
      <Cam dur={t1 - t0} push={0.04}>
        <div style={{ position: 'absolute', left: 735, top: 60 }}>
          <Framed src={a('reel.mp4')} video w={450} h={800} p={p(t0, 0.4)} color={C.amber} />
        </div>
        <div style={{ position: 'absolute', left: 140, top: 400, width: 520, textAlign: 'right' }}>
          <Kicker color={C.cyan} style={{ opacity: p(tQ - 0.4, 0.3) }}>IN</Kicker>
          <div style={{ fontFamily: F.head, fontSize: 80, color: C.ink, lineHeight: 1, opacity: p(tQ - 0.3, 0.3) }}>ONE QUESTION</div>
        </div>
        <div style={{ position: 'absolute', left: 1260, top: 400, width: 560 }}>
          <Kicker color={C.amber} style={{ opacity: p(tO - 0.2, 0.3) }}>OUT</Kicker>
          <div style={{ fontFamily: F.head, fontSize: 80, color: C.ink, lineHeight: 1, opacity: p(tO - 0.1, 0.3) }}>A FINISHED 3D REEL</div>
        </div>
      </Cam>
    </Space>
  );
};
export const RS2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tE = cue('easier', t0), tS = cue('same', t0), tD = cue('different', t0);
  return (
    <Space gx={50} gy={50}>
      <Win title="claude · whatif-3d-studio" w={1000} h={300} p={p(tD - 0.6, 0.4)} style={{ left: 110, top: 640 }}>
        <Term t0={t0} size={30} typeCps={26} lines={[{ t: tD - 0.3, text: 'make a What If reel. What if the Moon disappeared?', k: 'you' }]} />
      </Win>
      <div style={{ position: 'absolute', left: 110, top: 190, width: 980 }}>
        <Kicker color={C.mint} style={{ opacity: p(tE - 0.3, 0.3) }}>THE NEXT ONE IS EASIER</Kicker>
        <div style={{ fontFamily: F.head, fontSize: 96, color: C.ink, lineHeight: 1.02, marginTop: 12, opacity: p(tS - 0.2, 0.4) }}>SAME EARTH. SAME STYLE.<br /><span style={{ color: C.amber }}>NEW QUESTION.</span></div>
      </div>
      <div style={{ position: 'absolute', left: 1180, top: 160 }}><Framed src={a('reel.mp4')} video w={300} h={533} p={p(tS - 0.2, 0.4)} color={C.dim} label="REEL 1" /></div>
      <div style={{ position: 'absolute', left: 1520, top: 330 }}><Framed src={a('moon.mp4')} video w={300} h={533} p={p(tD, 0.4)} color={C.mint} label="REEL 2" /></div>
    </Space>
  );
};

// ── WHAT KEEPS IT MONETIZED
export const MS1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tPo = cue('pool', t0);
  return (
    <Space gx={60} gy={40} glow={C.amber}>
      <Cam dur={t1 - t0} push={0.03}>
        <div style={{ position: 'absolute', left: 120, top: 200, width: 620 }}>
          <Kicker color={C.amber} style={{ opacity: p(t0, 0.3) }}>THE PART MOST PEOPLE SKIP</Kicker>
          <div style={{ fontFamily: F.head, fontSize: 110, color: C.ink, lineHeight: 1, marginTop: 16, opacity: p(t0 + 0.3, 0.4) }}>HOW SHORTS<br />GET PAID</div>
          <div style={{ fontFamily: F.ui, fontSize: 32, color: C.mute, marginTop: 30, opacity: p(tPo - 0.4, 0.4) }}>Ads between Shorts go into a shared pool, then get split by views.</div>
        </div>
        <PageQuote page={{ png: a('shorts_pool.png'), w: 1440, h: 2699, boxes: [[193, 327, 671, 20], [193, 351, 40, 20]] }} t0={t0} tIn={t0 + 0.4} tHi={tPo - 0.3} w={1000} h={600} zoom={1.35} style={{ right: 110, top: 240 }} />
      </Cam>
      <Source text="support.google.com/youtube/answer/12504220 · YouTube Shorts monetization policies" p={p(t0 + 0.5, 0.4)} />
    </Space>
  );
};
export const MS2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tF = cue('february', t0), tT = cue('10', t0), tN = cue('90', t0), tB = cue('back', t0);
  return (
    <Space gx={40} gy={40} glow={C.red}>
      <PageQuote page={{ png: a('shorts_pool.png'), w: 1440, h: 2699, boxes: [[578, 1255, 283, 20], [193, 1279, 298, 20]] }} t0={t0} tIn={t0} tHi={tT} w={1000} h={460} zoom={1.35} style={{ left: 110, top: 170 }} color={C.amber} />
      <div style={{ position: 'absolute', right: 130, top: 170, textAlign: 'right' }}>
        <Chip color={C.red} p={p(tF - 0.2, 0.3)}>FROM 1 FEB 2027</Chip>
        <Counter from={0} to={10000000} tA={tT - 0.3} tB={tT + 0.8} t0={t0} style={{ fontFamily: F.head, fontSize: 150, color: C.ink, lineHeight: 1, marginTop: 20, opacity: p(tT - 0.3, 0.3) }} />
        <div style={{ fontFamily: F.head, fontSize: 64, color: C.amber, opacity: p(tN - 0.2, 0.3) }}>SHORTS VIEWS / 90 DAYS</div>
      </div>
      <div style={{ position: 'absolute', left: 110, top: 720, width: 1700, fontFamily: F.head, fontSize: 96, color: C.ink, opacity: p(tB - 1.0, 0.4) }}>
        YOU NEED A CHANNEL PEOPLE <span style={{ color: C.mint }}>COME BACK TO.</span>
      </div>
      <Source text="YouTube Shorts monetization policies, as published on 22 Dec 2026" p={p(tF, 0.4)} />
    </Space>
  );
};
export const MS3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tM = cue('mass', t0), tC = cue('covered', t0);
  return (
    <Space gx={40} gy={50} glow={C.red}>
      <Cam dur={t1 - t0} push={0.03}>
        <PageQuote page={{ png: a('pol_mass.png'), w: 1440, h: 3000, boxes: [[249, 704, 363, 18]] }} t0={t0} tIn={t0} tHi={tM} w={1140} h={600} zoom={1.5} style={{ left: 110, top: 220 }} color={C.red} />
        <div style={{ position: 'absolute', right: 120, top: 300, width: 500 }}>
          <Kicker color={C.red} style={{ opacity: p(tM - 0.3, 0.3) }}>NOT PAID</Kicker>
          <div style={{ fontFamily: F.head, fontSize: 100, color: C.ink, lineHeight: 1, marginTop: 14, opacity: p(tM, 0.4) }}>MASS-PRODUCED OR REPETITIVE</div>
          <div style={{ fontFamily: F.mono, fontSize: 24, color: C.mute, marginTop: 30, opacity: p(tC - 0.2, 0.4) }}>full breakdown: my video on the 2027 rules</div>
        </div>
      </Cam>
      <Source text="support.google.com/youtube/answer/1311392 · update of July 15, 2025" p={p(t0 + 0.4, 0.4)} />
    </Space>
  );
};
export const MS4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tSa = cue('safe', t0);
  const tR = cue('science', t0), tSe = cue('series', t0), tV = cue('voice', tSe);
  const cards: [string, string, string, number, string][] = [
    ['1', 'REAL SCIENCE', 'check every number · keep your sources', tR, C.mint],
    ['2', 'A SERIES, NOT A TEMPLATE', 'same Earth, new question, its own story', tSe, C.cyan],
    ['3', 'YOUR OWN VOICE', 'a free voice is everyone’s voice', tV, C.amber],
  ];
  return (
    <Space gx={50} gy={30}>
      <div style={{ position: 'absolute', top: 120, width: '100%', textAlign: 'center' }}>
        <Kicker style={{ opacity: p(t0, 0.3) }}>SAFE, AND WORTH WATCHING</Kicker>
        <Reveal text="Three *decisions*" t0={t0} times={tSa - 0.3} size={120} style={{ marginTop: 14 }} />
      </div>
      {cards.map(([n, h, s, tt, col], i) => {
        const q = p(tt - 0.6, 0.45);
        return (
          <div key={n} style={{ position: 'absolute', left: 150 + i * 545, top: 420, width: 500, height: 480, borderRadius: 22, background: C.panel, border: `2px solid ${col}`, padding: 42, opacity: q, transform: `translateY(${mix(60, 0, q)}px)` }}>
            <div style={{ fontFamily: F.head, fontSize: 130, color: col, lineHeight: 1 }}>{n}</div>
            <div style={{ fontFamily: F.head, fontSize: 70, color: C.ink, lineHeight: 1, marginTop: 30 }}>{h}</div>
            <div style={{ fontFamily: F.ui, fontSize: 30, color: C.mute, marginTop: 20 }}>{s}</div>
          </div>
        );
      })}
    </Space>
  );
};
export const MS5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tB = cue('building', t0), tY = cue('yours', t0);
  return (
    <Space gx={50} gy={50}>
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 80 }}>
        <div style={{ width: 640, height: 420, borderRadius: 24, border: `2px solid ${C.cyan}`, background: C.panel, padding: 50, opacity: p(tB - 0.4, 0.4) }}>
          <Kicker>THE SKILL</Kicker>
          <div style={{ fontFamily: F.head, fontSize: 130, color: C.ink, marginTop: 40 }}>BUILDS</div>
        </div>
        <div style={{ width: 640, height: 420, borderRadius: 24, border: `2px solid ${C.amber}`, background: 'rgba(255,177,59,.08)', padding: 50, opacity: p(tY - 0.6, 0.4), transform: `scale(${mix(0.9, 1, p(tY - 0.6, 0.4))})` }}>
          <Kicker color={C.amber}>YOU</Kicker>
          <div style={{ fontFamily: F.head, fontSize: 130, color: C.ink, marginTop: 40 }}>DECIDE</div>
        </div>
      </AbsoluteFill>
    </Space>
  );
};

// ── RECAP
export const RC1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const words = ['install', 'ask', 'check', 'pick', 'approve', 'build'];
  let after = t0; const times = words.map((w) => { const tt = cue(w, after); after = tt + 0.1; return tt; });
  const labels = ['Install the skill', 'Ask one question', 'Check the script', 'Pick a voice', 'Approve the shots', 'Build · check · render'];
  return (
    <Space gx={50} gy={30}>
      <div style={{ position: 'absolute', top: 110, width: '100%', textAlign: 'center' }}>
        <Kicker style={{ opacity: p(t0, 0.3) }}>THE WHOLE SYSTEM</Kicker>
      </div>
      <div style={{ position: 'absolute', top: 240, left: 300, right: 300 }}>
        {labels.map((s, i) => {
          const q = p(times[i] - 0.15, 0.3);
          return (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 30, height: 120, opacity: mix(0.25, 1, q) }}>
              <div style={{ width: 70, height: 70, borderRadius: 35, border: `3px solid ${q > 0.5 ? C.mint : C.dim}`, background: q > 0.5 ? C.mint : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontSize: 34, fontWeight: 700, color: q > 0.5 ? '#000' : C.dim }}>{q > 0.5 ? '✓' : i + 1}</div>
              <div style={{ fontFamily: F.head, fontSize: 84, color: q > 0.5 ? C.ink : C.dim }}>{s.toUpperCase()}</div>
            </div>
          );
        })}
      </div>
    </Space>
  );
};
export const RC2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tA = cue('anyone', t0), tT = cue('trick', t0), tB = cue('believe', t0);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity: 0.55 }}>
        <OffthreadVideo src={staticFile(a('raw3d.mp4'))} muted playbackRate={0.4} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 35%' }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(5,10,20,.35) 0%, rgba(5,10,20,.92) 100%)' }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Reveal text="Anyone can make a / planet move." t0={t0} times={[tA, tA + 0.15, cue('make', tA), cue('a', tA), cue('planet', tA), cue('move', tA)]} size={130} />
        <div style={{ height: 40 }} />
        <Reveal text="Make people *believe* it." t0={t0} times={[cue('making', tT), cue('people', tT), tB, tB + 0.2]} size={130} accent={{ believe: C.amber }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#000', opacity: p(t1 - 0.8, 0.8) }} />
    </AbsoluteFill>
  );
};
