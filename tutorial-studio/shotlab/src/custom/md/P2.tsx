// Part 2: trap · story  (voice timeline 107.97 – 232.38 s)
import React from 'react';
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { C, F, FPS, EASE, ramp, mix, cue, useShot, Shell, Stage, Cam, Kicker, Reveal, Source, Counter, Phone, Cover, Slash, Leak, FontFaces } from './ns';
import { BlogQuote, Door } from './P1';

type ShotP = { t0: number; t1: number };
const Tag: React.FC<{ text: string; color?: string; style?: React.CSSProperties }> = ({ text, color = C.amber, style }) => (
  <div style={{ position: 'absolute', left: 70, top: 168, border: `3px solid ${color}`, color, fontFamily: F.mono, fontWeight: 700, fontSize: 24, letterSpacing: 4, padding: '6px 16px', ...style }}>{text}</div>
);

// laptop on a desk in a dark bedroom; children = screen content
const Laptop: React.FC<{ children?: React.ReactNode; s?: number }> = ({ children, s = 1 }) => (
  <div style={{ transform: `scale(${s})`, transformOrigin: '50% 60%' }}>
    <div style={{ width: 900, height: 540, background: '#0A0B0F', borderRadius: '22px 22px 0 0', padding: 22, boxShadow: `0 0 0 3px #2A2D36, 0 0 160px ${C.cyan}33` }}>
      <div style={{ width: '100%', height: '100%', background: '#10131B', borderRadius: 8, overflow: 'hidden', position: 'relative' }}>{children}</div>
    </div>
    <div style={{ width: 1060, height: 30, marginLeft: -80, background: 'linear-gradient(#3A3E4A,#1E2028)', borderRadius: '0 0 30px 30px' }} />
  </div>
);
const PromptBox: React.FC<{ text: string; shown: number; caret?: boolean; label?: string }> = ({ text, shown, caret = true, label = 'AI DRAMA GENERATOR · one prompt → full episode' }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: 40, justifyContent: 'center' }}>
      <div style={{ fontFamily: F.mono, fontSize: 20, color: C.mute, marginBottom: 18 }}>{label}</div>
      <div style={{ background: '#1B1F2A', borderRadius: 16, padding: '28px 30px', border: `2px solid ${C.cyan}55`, fontFamily: F.ui, fontSize: 40, color: C.bone, minHeight: 120 }}>
        {text.slice(0, Math.round(shown))}{caret && f % 30 < 16 ? <span style={{ color: C.cyan }}>▍</span> : null}
      </div>
    </AbsoluteFill>
  );
};

// ───────────────── TRAP
const T1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const tOne = cue('one', t0), tFound = cue('found', t0);
  return (
    <Shell lb={mix(2, 1, ramp(f, 0, 16, EASE.out))}>
      <Stage tint="#0B1626" glow={[50, 45]} base="#030406" />
      <Leak color={C.cyan} x={50} y={50} o={0.22} r={40} />
      <Cam dur={t1 - t0} push={0.12} kick={false}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 80 }}>
          <Laptop s={0.95}>
            <PromptBox text={f > (tFound - t0) * FPS ? 'Turn one prompt into a whole drama…' : ''} shown={(f - (tFound - t0) * FPS) * 1.4} />
          </Laptop>
        </AbsoluteFill>
      </Cam>
      <div style={{ position: 'absolute', right: 120, top: 190, fontFamily: F.mono, fontSize: 64, color: C.crimson, opacity: p(tOne, 0.3), textShadow: `0 0 20px ${C.crimson}` }}>01:00 AM</div>
      <Tag text="ILLUSTRATION · NOT A REAL CHANNEL" style={{ opacity: p(cue('illustration,', t0) - 0.2, 0.3) }} />
    </Shell>
  );
};
const T2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const w = [cue('billionaire,', t0), cue('secret', t0), cue('revenge.', t0)];
  const txt = 'billionaire, secret twin, revenge';
  const shown = f < (w[1] - t0) * FPS ? Math.min(12, (f / FPS) * 30) : f < (w[2] - t0) * FPS ? Math.min(25, 12 + ((f / FPS + t0) - w[1]) * 30) : Math.min(txt.length, 25 + ((f / FPS + t0) - w[2]) * 30);
  return (
    <Shell lb={1}>
      <Stage tint="#0B1626" glow={[50, 50]} base="#030406" />
      <Cam dur={t1 - t0} push={0.25} kick>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 80 }}>
          <Laptop s={1.2}><PromptBox text={txt} shown={shown} /></Laptop>
        </AbsoluteFill>
      </Cam>
      <Tag text="ILLUSTRATION" />
    </Shell>
  );
};
const T3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const tDone = cue('done.', t0);
  const prog = ramp(f, 4, (tDone - t0) * FPS - 6, EASE.swift);
  return (
    <Shell lb={1}>
      <Stage tint="#0B1626" glow={[50, 50]} base="#030406" />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 80 }}>
        <Laptop s={1.05}>
          <AbsoluteFill style={{ padding: 50, justifyContent: 'center', gap: 24 }}>
            <div style={{ fontFamily: F.mono, fontSize: 24, color: C.mute }}>generating episode 1…</div>
            <div style={{ height: 26, background: '#1B1F2A', borderRadius: 13, overflow: 'hidden' }}><div style={{ width: `${prog * 100}%`, height: '100%', background: C.cyan }} /></div>
            <div style={{ fontFamily: F.bebas, fontSize: 120, color: prog >= 1 ? C.green : C.bone }}>{prog >= 1 ? 'EPISODE 1 ✓' : `${Math.round(prog * 90)} S`}</div>
          </AbsoluteFill>
        </Laptop>
      </AbsoluteFill>
      <div style={{ position: 'absolute', right: 130, top: 190, fontFamily: F.bebas, fontSize: 110, color: C.amber, opacity: p(t0, 0.3) }}>90 SECONDS</div>
      <Tag text="ILLUSTRATION" />
    </Shell>
  );
};
// the same poster card, cloned: what a template channel's uploads look like
const TemplateThumb: React.FC<{ ep: number; w?: number; hue?: number }> = ({ ep, w = 150, hue = 0 }) => (
  <div style={{ width: w, height: w * 1.6, borderRadius: 10, overflow: 'hidden', position: 'relative', background: `linear-gradient(160deg, hsl(${350 + hue},70%,32%), #120408)`, boxShadow: '0 8px 20px rgba(0,0,0,.5)' }}>
    <svg width="100%" height="70%" viewBox="0 0 100 110" style={{ position: 'absolute', top: '8%' }}><circle cx="50" cy="34" r="20" fill="#E9C9A8" /><path d="M14 110 C16 70 34 60 50 60 C66 60 84 70 86 110Z" fill="#111" /><rect x="40" y="62" width="20" height="30" fill="#C9A227" /></svg>
    <div style={{ position: 'absolute', bottom: 8, left: 0, right: 0, textAlign: 'center', fontFamily: F.bebas, fontSize: w * 0.17, color: '#FFD86B', lineHeight: 0.9 }}>BILLIONAIRE'S<br />REVENGE</div>
    <div style={{ position: 'absolute', top: 6, left: 6, background: C.crimson, color: '#fff', fontFamily: F.bebas, fontSize: w * 0.14, padding: '1px 6px', borderRadius: 4 }}>EP {ep}</div>
  </div>
);
const T4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tTen = cue('10', t0), tDo = cue('do.', t0), t30 = cue('30', t0);
  const n = Math.round(mix(1, 30, ramp(f, at(tDo), at(t30 + 0.6) - at(tDo), EASE.swift)));
  return (
    <Shell lb={1}>
      <Stage tint="#1E0710" glow={[50, 40]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 128px)', gap: 14, transform: `scale(${mix(1.6, 1, ramp(f, at(tDo), 30, EASE.swift))})` }}>
          {Array.from({ length: 30 }, (_, i) => <div key={i} style={{ opacity: i < n ? 1 : 0, transform: `scale(${i < n ? 1 : 0.6})` }}><TemplateThumb ep={i + 1} w={128} hue={(i % 3) * 2} /></div>)}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 80, opacity: 1 - ramp(f, at(tDo) - 2, 8) }}>
        <div style={{ transform: `rotate(-3deg) scale(${mix(0.9, 1, p(t0, 0.5, EASE.overshoot))})` }}><TemplateThumb ep={1} w={300} /></div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: F.bebas, fontSize: 86, color: C.bone, opacity: p(tTen - 0.2, 0.3) }}>
        {f < at(t30) ? <>"I'M POSTING <span style={{ color: C.crimson }}>10 A DAY</span>"</> : <><span style={{ color: C.crimson }}>{n}</span> EPISODES · ONE WEEK</>}
      </div>
      <Tag text="ILLUSTRATION" style={{ top: 'auto', bottom: 160 }} />
    </Shell>
  );
};
const T5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const c = [cue('rich', t0), cue('betrayal.', t0), cue('slap', t0)];
  const labels = ['SAME RICH GUY', 'SAME BETRAYAL', 'SAME SLAP AT 0:40'];
  const flash = f >= at(c[2] + 0.1) ? Math.max(0, 1 - (f - at(c[2] + 0.1)) / 7) : 0;
  return (
    <Shell lb={1}>
      <Stage tint="#1E0710" glow={[50, 50]} />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 60 }}>
        {labels.map((l, i) => {
          const a = p(c[i] - 0.1, 0.3, EASE.overshoot);
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, opacity: a, transform: `translateY(${mix(50, 0, a)}px)` }}>
              <div style={{ display: 'flex', gap: 10 }}>{[1, 2, 3].map((k) => <TemplateThumb key={k} ep={k + i * 3 + 4} w={130} />)}</div>
              <div style={{ fontFamily: F.bebas, fontSize: 70, color: i === 2 ? C.crimson : C.bone }}>{l}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#fff', opacity: flash * 0.6 }} />
      <Tag text="ILLUSTRATION" />
    </Shell>
  );
};
const T6: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const tE = cue('email', t0), tY = cue('your', t0);
  const drop = p(tE - 0.1, 0.5, EASE.snappy);
  return (
    <Shell lb={1} vig={0.85}>
      <Stage tint="#0B0C10" glow={[50, 40]} base="#020203" />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 1180, background: '#F4F5F7', borderRadius: 22, padding: '40px 50px', transform: `translateY(${mix(-500, 0, drop)}px)`, boxShadow: '0 40px 120px rgba(0,0,0,.8)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 70, height: 50, borderRadius: 12, background: C.yt, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 0, height: 0, borderTop: '12px solid transparent', borderBottom: '12px solid transparent', borderLeft: '20px solid #fff', marginLeft: 4 }} /></div>
            <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 30, color: '#333' }}>YouTube Partner Program</div>
            <div style={{ marginLeft: 'auto', fontFamily: F.ui, fontSize: 26, color: '#888' }}>now</div>
          </div>
          <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 52, color: '#111', marginTop: 30, opacity: p(tY - 0.1, 0.3) }}>Your channel isn't eligible for monetization</div>
          <div style={{ fontFamily: F.ui, fontSize: 30, color: '#666', marginTop: 16, opacity: p(tY + 0.6, 0.4) }}>Reason: inauthentic content</div>
        </div>
      </AbsoluteFill>
      <Tag text="ILLUSTRATION · EXAMPLE EMAIL" />
    </Shell>
  );
};
const PolicyCard: React.FC<{ t0: number; img: string; origin: [number, number]; size: [number, number]; lines: { box: number[]; t: number; dur: number }[]; w?: number }> = (pr) => (
  <BlogQuote {...pr} rot={-1} />
);
const T7: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tW = cue('word', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 40]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 0.16 * p(t0, 0.6) }}>
        <Img src={staticFile('md/pol_story_a.jpg')} style={{ width: 1700, transform: 'rotate(-2deg)', filter: 'grayscale(1)' }} />
      </AbsoluteFill>
      <Cam dur={t1 - t0} push={0.05}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 34 }}>
          <Kicker color={C.amber}>YouTube · channel monetization policies</Kicker>
          <div style={{ fontFamily: F.bebas, fontSize: 120, color: C.bone, textAlign: 'center', lineHeight: 0.95 }}>
            <Reveal text="THE POLICY DESCRIBES / THAT CHANNEL" t0={t0} times={[cue('policy', t0), cue('describes', t0), cue('describes', t0), 0, cue('that', cue('describes', t0)), cue('channel', cue('describes', t0))]} size={120} />
          </div>
          <div style={{ fontFamily: F.serifI, fontSize: 90, color: C.crimson, opacity: p(tW, 0.4) }}>almost word for word.</div>
        </AbsoluteFill>
      </Cam>
    </Shell>
  );
};
const T8: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tR = cue('read', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#1A0B12" glow={[40, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 70 }}>
        <div style={{ transform: `rotate(-3deg) translateY(${mix(60, 0, p(t0, 0.6))}px)`, opacity: p(t0, 0.4) }}>
          <div style={{ width: 820, height: 461, borderRadius: 16, overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,.7)', border: `4px solid ${C.bone}` }}><Cover src="md/v1_frame.jpg" /></div>
        </div>
        <div style={{ width: 660 }}>
          <Kicker color={C.crimson}>previously, on this channel</Kicker>
          <div style={{ fontFamily: F.bebas, fontSize: 96, color: C.bone, lineHeight: 0.95, marginTop: 14, opacity: p(tR - 0.1, 0.4) }}>WE READ THE <span style={{ color: C.amber }}>INAUTHENTIC CONTENT</span> POLICY LINE BY LINE</div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};
// pol_story.png crops @2x: A = CSS (200,3150)-(900,3300); B = CSS (200,6010)-(900,6140)
const T9: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tS = cue('same', t0), tO = cue('outcome.', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 45]} />
      <Cam dur={t1 - t0} push={0.06}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30 }}>
          <Kicker color={C.amber} style={{ opacity: p(t0, 0.3) }}>not allowed to monetize</Kicker>
          <PolicyCard t0={t0} img="pol_story_a.jpg" origin={[200, 3150]} size={[1400, 300]} w={1500} lines={[{ box: [227, 3235, 648, 20], t: tS - 0.4, dur: (tO - tS) + 0.4 }, { box: [227, 3259, 64, 20], t: tO - 0.1, dur: 0.3 }]} />
        </AbsoluteFill>
      </Cam>
      <Source text="support.google.com/youtube/answer/1311392 · inauthentic content" t={0.3} />
    </Shell>
  );
};
const T10: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tS = cue('stitching', t0), tC = cue('clips.', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#1A0B12" glow={[50, 45]} />
      <Cam dur={t1 - t0} push={0.06} dx={20}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30 }}>
          <Kicker color={C.crimson} style={{ opacity: p(t0, 0.3) }}>and this one</Kicker>
          <PolicyCard t0={t0} img="pol_story_b.jpg" origin={[200, 6010]} size={[1400, 260]} w={1500} lines={[{ box: [827, 6073, 41, 20], t: tS - 0.1, dur: 0.25 }, { box: [227, 6097, 305, 20], t: tS + 0.2, dur: tC - tS }]} />
        </AbsoluteFill>
      </Cam>
      <Source text="support.google.com/youtube/answer/1311392" t={0.3} />
    </Shell>
  );
};
const FaceTile: React.FC<{ hair: string; skin: string; top: string; shape: 'round' | 'long' | 'square'; label: string; a: number }> = ({ hair, skin, top, shape, label, a }) => (
  <div style={{ width: 360, height: 500, background: '#151925', borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: a, transform: `scale(${mix(0.85, 1, a)})` }}>
    <svg width="250" height="300" viewBox="0 0 200 240">
      <path d="M30 240 C34 180 70 160 100 160 C130 160 166 180 170 240Z" fill={top} />
      {shape === 'long' ? <ellipse cx="100" cy="100" rx="52" ry="68" fill={skin} /> : shape === 'square' ? <rect x="48" y="40" width="104" height="120" rx="26" fill={skin} /> : <circle cx="100" cy="100" r="62" fill={skin} />}
      <path d={shape === 'long' ? 'M44 110 C40 30 160 30 156 110 L156 40 C140 10 60 10 44 40Z' : 'M38 90 C40 20 160 20 162 90 C150 50 50 50 38 90Z'} fill={hair} />
      <circle cx="80" cy="105" r="7" fill="#111" /><circle cx="120" cy="105" r="7" fill="#111" /><path d="M82 135 Q100 146 118 135" stroke="#111" strokeWidth="5" fill="none" />
    </svg>
    <div style={{ fontFamily: F.mono, fontSize: 22, color: C.mute }}>{label}</div>
  </div>
);
const T11: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tT = cue('template.', t0), tF = cue('face', t0), tSh = cue('shot.', t0);
  const faces = [
    { hair: '#2A1A12', skin: '#E7C3A0', top: '#5ac8c8', shape: 'round' as const },
    { hair: '#C99A4B', skin: '#F2D3BC', top: '#4A90D9', shape: 'long' as const },
    { hair: '#111', skin: '#B07A55', top: '#7C5CD6', shape: 'square' as const },
    { hair: '#8C3B2A', skin: '#EBC7AE', top: '#5ac8c8', shape: 'long' as const },
  ];
  return (
    <Shell lb={1}>
      <Stage tint="#1A0B12" glow={[50, 50]} />
      <Kicker color={C.crimson} style={{ position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center', opacity: p(t0 + 0.1, 0.3) }}>that's most AI dramas right now</Kicker>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30 }}>
        <div style={{ fontFamily: F.bebas, fontSize: 84, color: C.bone }}>
          <span style={{ opacity: p(tT - 0.1, 0.3) }}>A <span style={{ color: C.amber }}>TEMPLATE</span></span>
          <span style={{ opacity: p(tF - 0.2, 0.3) }}> + A FACE THAT <span style={{ color: C.crimson }}>CHANGES EVERY SHOT</span></span>
        </div>
        <div style={{ display: 'flex', gap: 30 }}>
          {faces.map((fc, i) => <FaceTile key={i} {...fc} label={`SHOT ${i + 1} · "Maya"`} a={p(tF + i * ((tSh - tF + 0.3) / 4), 0.25, EASE.overshoot)} />)}
        </div>
      </AbsoluteFill>
      <Tag text="ILLUSTRATION" />
    </Shell>
  );
};
const T12: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tAI = cue('ai.', t0), tW = cue('writer.', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ position: 'relative', fontFamily: F.bebas, fontSize: 150, color: C.mute }}>THE PROBLEM ISN'T AI<Slash p={p(tAI + 0.2, 0.35)} thick={20} angle={-4} /></div>
        <div style={{ fontFamily: F.bebas, fontSize: 170, color: C.bone, opacity: p(cue('drama', tAI) - 0.1, 0.4), transform: `scale(${mix(1.2, 1, p(cue('drama', tAI) - 0.1, 0.5))})` }}>A DRAMA WITH <span style={{ color: C.crimson }}>NO WRITER</span></div>
      </AbsoluteFill>
    </Shell>
  );
};
const T13: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tS = cue('story', t0), tA = cue('ai', tS);
  const card = (n: string, t: string, col: string, a: number) => (
    <div style={{ width: 560, height: 380, background: '#141821', borderRadius: 20, borderTop: `10px solid ${col}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 50, opacity: a, transform: `translateY(${mix(60, 0, a)}px) rotate(${mix(4, 0, a)}deg)`, boxShadow: '0 30px 80px rgba(0,0,0,.6)' }}>
      <div style={{ fontFamily: F.bebas, fontSize: 120, color: col, lineHeight: 0.8 }}>{n}</div>
      <div style={{ fontFamily: F.bebas, fontSize: 130, color: C.bone }}>{t}</div>
    </div>
  );
  return (
    <Shell lb={1}>
      <Stage tint="#0E2B31" glow={[50, 50]} />
      <div style={{ position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center' }}><Reveal text="THE OTHER WAY ROUND" t0={t0} times={[cue('the', t0), cue('other', t0), cue('way', t0), cue('round.', t0)]} size={70} color={C.mute} /></div>
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 60, paddingTop: 60 }}>
        {card('01', 'STORY', C.cyan, p(tS - 0.1, 0.4, EASE.overshoot))}
        {card('02', 'AI', C.amber, p(tA - 0.1, 0.4, EASE.overshoot))}
      </AbsoluteFill>
    </Shell>
  );
};

// ───────────────── STORY
const ChapterCard: React.FC<ShotP & { n: string; title: string; tone?: string }> = ({ t0, t1, n, title, tone = C.cyan }) => {
  const { f, p } = useShot(t0);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', background: '#07080Cdd', opacity: 1 - ramp(f, 34, 10, EASE.out) }}>
      <Kicker color={tone}>step {n}</Kicker>
      <div style={{ width: 600 * p(t0, 0.6, EASE.smooth), height: 3, background: tone, margin: '18px 0' }} />
      <div style={{ fontFamily: F.bebas, fontSize: 130, color: C.bone, letterSpacing: mix(24, 6, p(t0, 1.0, EASE.out)) }}>{title}</div>
    </AbsoluteFill>
  );
};
const St1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tQ = cue('question.', t0), tW = cue("what's", t0), tN = cue('number?', t0);
  const q = "What's the scariest text you could get… from your own phone number?";
  const shown = ramp(f, at(tW), at(tN + 0.4) - at(tW), EASE.linear) * q.length;
  return (
    <Shell lb={1}>
      <Stage tint="#1B1430" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 34 }}>
        <div style={{ position: 'relative', fontFamily: F.ui, fontSize: 46, color: C.mute, opacity: p(t0 + 0.6, 0.3) }}>"Write me a viral drama."<Slash p={p(cue("don't", t0) + 0.2, 0.3)} thick={10} angle={-3} /></div>
        <div style={{ width: 1300, background: '#F5F1EA', borderRadius: 26, padding: '40px 50px', boxShadow: '0 40px 100px rgba(0,0,0,.6)', opacity: p(tQ - 0.3, 0.4), transform: `translateY(${mix(40, 0, p(tQ - 0.3, 0.5))}px)` }}>
          <div style={{ fontFamily: F.mono, fontSize: 22, color: '#9A6B4F', letterSpacing: 3 }}>MY PROMPT TO CLAUDE</div>
          <div style={{ fontFamily: F.serif, fontSize: 56, color: '#1E1B18', marginTop: 16, lineHeight: 1.2, minHeight: 140 }}>{q.slice(0, Math.round(shown))}{f % 30 < 16 && shown < q.length ? '▍' : ''}</div>
        </div>
      </AbsoluteFill>
      <ChapterCard t0={t0} t1={t1} n="1" title="WRITE A STORY THAT CAN'T BE TEMPLATED" />
    </Shell>
  );
};
const St2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tW = cue('wrong', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#0B1626" glow={[50, 50]} base="#030406" />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 30 }}>
        {['ep_s1.jpg', 'ep_s2.jpg', 'ep_s6.jpg', 'ep_s8.jpg'].map((s, i) => (
          <div key={i} style={{ width: 300, height: 533, borderRadius: 18, overflow: 'hidden', opacity: mix(0, 0.55, p(t0 + i * 0.1, 0.4)), transform: `translateY(${(i % 2 ? 1 : -1) * 30}px)` }}><Cover src={`md/${s}`} /></div>
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', background: 'radial-gradient(ellipse 50% 40% at 50% 50%, rgba(3,4,6,.85), rgba(3,4,6,0))' }}>
        <Kicker color={C.cyan} style={{ opacity: p(t0, 0.3) }}>our series</Kicker>
        <div style={{ fontFamily: F.bebas, fontSize: 250, color: C.bone, letterSpacing: mix(40, 8, p(tW, 0.8, EASE.out)), opacity: p(tW - 0.1, 0.3), textShadow: `0 0 50px ${C.cyan}55`, lineHeight: 0.9 }}>WRONG NUMBER</div>
      </AbsoluteFill>
    </Shell>
  );
};
const EpFrame: React.FC<{ src: string; w?: number; style?: React.CSSProperties; label?: string }> = ({ src, w = 380, style, label }) => (
  <div style={{ position: 'relative', ...style }}>
    <Phone w={w}><Cover src={`md/${src}`} /></Phone>
    {label ? <div style={{ position: 'absolute', left: 0, right: 0, bottom: -64, textAlign: 'center', fontFamily: F.bebas, fontSize: 52, color: C.bone }}>{label}</div> : null}
  </div>
);
const St3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tM = cue('maya', t0), tD = cue("don't", t0), tK = cue('knocks.', t0);
  const k = f >= at(tK) ? Math.max(0, 1 - (f - at(tK)) / 14) : 0;
  return (
    <Shell lb={1}>
      <Stage tint="#0B1626" glow={[30, 50]} base="#030406" />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingRight: 760 }}>
        <div style={{ transform: `translateX(${Math.sin(f * 2.4) * k * 10}px)` }}>
          <EpFrame src={f < at(tD - 0.2) ? 'ep_s1.jpg' : f < at(tK - 0.1) ? 'ep_s2.jpg' : 'ep_s6.jpg'} w={330} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 820, paddingRight: 120, gap: 26 }}>
        <div style={{ fontFamily: F.bebas, fontSize: 80, color: C.bone, opacity: p(t0, 0.3) }}>A NIGHT-SHIFT NURSE, <span style={{ color: C.cyan }}>MAYA</span></div>
        <div style={{ fontFamily: F.ui, fontSize: 40, color: C.mute, opacity: p(cue('message', t0) - 0.1, 0.3) }}>gets a message from her own number:</div>
        <div style={{ background: '#10121A', border: `3px solid ${C.cyan}`, borderRadius: 24, padding: '22px 30px', fontFamily: F.ui, fontWeight: 700, fontSize: 52, color: C.bone, opacity: p(tD - 0.1, 0.3), transform: `scale(${mix(0.9, 1, p(tD - 0.1, 0.3, EASE.overshoot))})`, transformOrigin: 'left' }}>{'\u201CDon\u2019t open the door.\u201D'}</div>
        <div style={{ fontFamily: F.bebas, fontSize: 110, color: C.amber, opacity: p(tK - 0.1, 0.2), transform: `rotate(-4deg) scale(${mix(1.4, 1, p(tK - 0.1, 0.25))})`, transformOrigin: 'left' }}>KNOCK. KNOCK.</div>
      </AbsoluteFill>
      <Source text="Wrong Number, ep. 1 · made with the free 2D kit + Claude" t={0.3} />
    </Shell>
  );
};
const St4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const c = [cue('set', t0), cue('twist,', t0), cue('cliffhanger.', t0)];
  const items = [['SETUP', 'ep_s1.jpg', C.cyan], ['TWIST', 'ep_s5.jpg', C.amber], ['CLIFFHANGER', 'ep_s8.jpg', C.crimson]];
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 50]} />
      <div style={{ position: 'absolute', top: 165, left: 0, right: 0, textAlign: 'center', fontFamily: F.bebas, fontSize: 64, color: C.mute, opacity: p(t0, 0.3) }}>THAT'S ALL OF EPISODE ONE</div>
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 110, paddingTop: 40 }}>
        {items.map(([l, s, col], i) => {
          const a = p(c[i] - 0.15, 0.35, EASE.overshoot);
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: a, transform: `translateY(${mix(50, 0, a)}px)` }}>
              <div style={{ width: 250, height: 444, borderRadius: 18, overflow: 'hidden', border: `5px solid ${col}` }}><Cover src={`md/${s}`} /></div>
              <div style={{ fontFamily: F.bebas, fontSize: 64, color: col as string }}>{l}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    </Shell>
  );
};
const St5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p, at } = useShot(t0);
  const tE = cue('every', t0), tA = cue('answers', t0), tN = cue('new', t0), tR = cue('repeats.', t0), tO = cue('changes.', t0);
  const eps = [1, 2, 3, 4, 5];
  const shift = ramp(f, at(tA), at(tN + 0.6) - at(tA), EASE.smooth);
  return (
    <Shell lb={1}>
      <Stage tint="#0E2B31" glow={[50, 50]} />
      <div style={{ position: 'absolute', top: 165, left: 0, right: 0, textAlign: 'center', fontFamily: F.bebas, fontSize: 70, color: C.bone, opacity: p(t0 + 0.3, 0.3) }}>THE RULE: <span style={{ color: C.cyan }}>ANSWER ONE QUESTION, ASK A NEW ONE</span></div>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 1 - ramp(f, at(tE) - 6, 6) }}>
        <div style={{ position: 'relative', display: 'flex', gap: 50, fontFamily: F.bebas, fontSize: 170 }}>
          <span style={{ color: C.cyan, opacity: p(cue('series', t0) - 0.1, 0.3) }}>A SERIES</span>
          <span style={{ position: 'relative', color: C.mute, opacity: p(cue('not', t0) - 0.1, 0.3) }}>NOT A TEMPLATE<Slash p={p(cue('template.', t0) + 0.2, 0.3)} thick={16} angle={-4} /></span>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 26, paddingTop: 20 }}>
        {eps.map((n, i) => {
          const a = p(tE + i * 0.18, 0.35, EASE.overshoot);
          return (
            <React.Fragment key={i}>
              <div style={{ width: 230, height: 260, background: '#141821', borderRadius: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: a, transform: `scale(${mix(0.7, 1, a)})`, boxShadow: i === Math.min(4, Math.floor(shift * 5)) ? `0 0 0 4px ${C.cyan}` : 'none' }}>
                <div style={{ fontFamily: F.mono, fontSize: 22, color: C.mute }}>EPISODE</div>
                <div style={{ fontFamily: F.bebas, fontSize: 120, color: C.bone, lineHeight: 0.9 }}>{n}</div>
                <div style={{ fontFamily: F.bebas, fontSize: 40 }}><span style={{ color: C.green }}>✓</span> <span style={{ color: C.amber }}>?</span></div>
              </div>
              {i < 4 ? <div style={{ fontFamily: F.bebas, fontSize: 60, color: C.cyan, opacity: a }}>→</div> : null}
            </React.Fragment>
          );
        })}
      </AbsoluteFill>
      <div style={{ position: 'absolute', bottom: 175, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 80, fontFamily: F.bebas, fontSize: 64 }}>
        <span style={{ opacity: p(cue('situation', tN) - 0.1, 0.3), color: C.bone }}>SITUATION <span style={{ color: C.crimson }}>NEVER REPEATS</span></span>
        <span style={{ opacity: p(cue('outcome', tR) - 0.1, 0.3), color: C.bone }}>OUTCOME <span style={{ color: C.green }}>ALWAYS CHANGES</span></span>
      </div>
    </Shell>
  );
};
const BIBLE: [string, string?][] = [
  ['# WRONG NUMBER: series bible', 'h'], ['Logline: a night-shift nurse gets texts from her own number,', ''], ['sent ten minutes before things happen.', ''],
  ['## Characters (locked)', 'h2'], ['MAYA, 29, ICU night nurse · teal scrubs · voice af_heart', 'c'], ['DR. HALE, 50s · only a voice in ep 1 · voice bm_george', 'c'],
  ['## Cliffhangers', 'h3'], ['1  "Doctor Hale died an hour ago."', 'k'], ['2  "You opened it last time."', 'k'], ['3  Her own signature, at 2:14.', 'k'], ['4  The death certificate names Maya.', 'k'], ['5  The reply arrives before she hits send.', 'k'],
  ['## Cut list', 'x'], ['secret billionaire patient', 'cut'], ['evil twin', 'cut'], ['slap at second 40', 'cut'],
];
const St6: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tB = cue('bible.', t0), tC = cue('characters.', t0), tK = cue('cliffhanger', t0), tCut = cue('cut', t0), tD = cue('dramas.', t0);
  const tabs = [['SERIES BIBLE', tB], ['CHARACTERS', tC], ['5 CLIFFHANGERS', tK]];
  const focus = f < at(tC) ? 'h' : f < at(tK) ? 'c' : f < at(tCut) ? 'k' : 'cut';
  const scrollA = mix(0, -170, ramp(f, at(tK) - 6, 14, EASE.smooth)) + mix(0, -170, ramp(f, at(tCut) - 6, 14, EASE.smooth));
  return (
    <Shell lb={1}>
      <Stage tint="#1B1430" glow={[60, 50]} />
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 140, gap: 26 }}>
        <Kicker color={C.amber} style={{ opacity: p(t0, 0.3) }}>I ask Claude for three things</Kicker>
        {tabs.map(([l, t], i) => (
          <div key={i} style={{ fontFamily: F.bebas, fontSize: 84, color: C.bone, opacity: mix(0.25, 1, p((t as number) - 0.1, 0.3)), display: 'flex', alignItems: 'center', gap: 20 }}>
            <span style={{ fontFamily: F.mono, fontSize: 34, color: C.amber }}>0{i + 1}</span>{l as string}
          </div>
        ))}
        <div style={{ fontFamily: F.bebas, fontSize: 84, color: C.crimson, opacity: p(tCut - 0.1, 0.3) }}>THEN: CUT THE CLICHÉS</div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', right: 120, top: 200, width: 860, height: 680, background: '#F5F1EA', borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,.6)', transform: `rotate(1.5deg) translateY(${mix(60, 0, p(t0, 0.5))}px)` }}>
        <div style={{ padding: '18px 30px', background: '#E7E0D4', fontFamily: F.mono, fontSize: 20, color: '#6B5A4A' }}>projects/wrong-number-ep1/story/bible.md</div>
        <div style={{ padding: '24px 34px' }}>
          <div style={{ transform: `translateY(${scrollA}px)` }}>
            {BIBLE.map(([s, k], i) => {
              const on = k === focus || (focus === 'h' && (k === '' || k === 'h'));
              const cutP = k === 'cut' ? p(tCut + 0.4 + (i - 13) * 0.35, 0.3) : 0;
              return (
                <div key={i} style={{ position: 'relative', fontFamily: k?.startsWith('h') || k === 'x' ? F.ui : F.mono, fontWeight: k?.startsWith('h') || k === 'x' ? 700 : 400, fontSize: k === 'h' ? 40 : k?.startsWith('h') || k === 'x' ? 32 : 26, color: on ? '#1E1B18' : '#8C8174', marginTop: k?.startsWith('h') || k === 'x' ? 22 : 8, background: on && k !== 'h' ? 'rgba(255,212,0,.35)' : 'transparent', display: 'inline-block' }}>
                  {s}
                  {k === 'cut' ? <div style={{ position: 'absolute', left: -6, top: '52%', height: 5, width: `${(cutP) * 106}%`, background: C.crimson }} /> : null}
                </div>
              );
            }).map((el, i) => <div key={i}>{el}</div>)}
          </div>
        </div>
      </div>
      <Source text="the real series bible for this video (in the description)" t={0.4} />
    </Shell>
  );
};
const St7: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tY = cue('your', t0), tN = cue('not', t0);
  const pen = ramp(f, at(tY) - 4, 14, EASE.swift);
  return (
    <Shell lb={1}>
      <Stage tint="#160F08" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ fontFamily: F.serifI, fontSize: 80, color: C.mute, opacity: p(t0, 0.3) }}>Honestly? That cut is</div>
        <div style={{ position: 'relative', fontFamily: F.bebas, fontSize: 280, color: C.amber, lineHeight: 0.9, opacity: p(tY - 0.1, 0.25) }}>
          YOUR JOB
          <svg width="760" height="80" style={{ position: 'absolute', left: 0, bottom: -30 }}><path d="M10 50 C200 20 500 70 740 30" stroke={C.crimson} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray="800" strokeDashoffset={800 * (1 - pen)} /></svg>
        </div>
        <div style={{ fontFamily: F.bebas, fontSize: 90, color: C.bone, marginTop: 40, opacity: p(tN - 0.05, 0.3) }}>NOT THE AI'S</div>
      </AbsoluteFill>
    </Shell>
  );
};

const T = (w: string, after = 0) => cue(w, after);
export const P2_START = 107.97, P2_END = 232.38;
export const P2_SHOTS: [number, React.FC<ShotP>][] = [
  [107.97, T1], [T('you', 117), T2], [T('90', 120.5), T3], [T('and', 123.5), T4], [T('same', 130), T5], [T('then', 135), T6],
  [T('the', 140), T7], [T('in', 146.5), T8], [T('it', 151), T9], [T('and', 156.3), T10], [T("that's", 160.5), T11], [T('so', 166.2), T12], [T('therefore,', 172), T13],
  [177.96, St1], [T("that's", 186.8), St2], [T('a', 190.3), St3], [T("that's", 199), St4], [T('and', 203.3), St5], [T('so', 214.6), St6], [T('honestly,', 228), St7],
];
export const MDP2: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <FontFaces />
    {P2_SHOTS.map(([t, Comp], i) => {
      const t1 = i + 1 < P2_SHOTS.length ? P2_SHOTS[i + 1][0] : P2_END;
      const from = Math.round((t - P2_START) * FPS), dur = Math.round((t1 - P2_START) * FPS) - from;
      return <Sequence key={i} from={from} durationInFrames={dur}><Comp t0={t} t1={t1} /></Sequence>;
    })}
  </AbsoluteFill>
);
