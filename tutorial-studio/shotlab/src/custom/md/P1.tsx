// Part 1: hook · intro · shift  (voice timeline 0 – 107.97 s; the creator's drama clip is spliced in after 5.68 s by ffmpeg)
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { C, F, FPS, EASE, ramp, mix, cue, useShot, Shell, Stage, Cam, Kicker, Reveal, Source, Counter, Phone, Cover, Slash, Leak, Letterbox, FontFaces } from './ns';

type ShotP = { t0: number; t1: number };

// ───────────────── HOOK
const H1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const cols = [
    ['reelshort_ss0.jpg', 'dramabox_ss3.jpg', 'reelshort_ss1.jpg', 'dramabox_ss1.jpg'],
    ['dramabox_ss0.jpg', 'reelshort_ss4.jpg', 'dramabox_ss2.jpg', 'reelshort_ss2.jpg'],
    ['reelshort_ss3.jpg', 'dramabox_ss4.jpg', 'reelshort_ss0.jpg', 'dramabox_ss3.jpg'],
    ['dramabox_ss1.jpg', 'reelshort_ss1.jpg', 'dramabox_ss0.jpg', 'reelshort_ss4.jpg'],
    ['reelshort_ss2.jpg', 'dramabox_ss2.jpg', 'reelshort_ss3.jpg', 'dramabox_ss4.jpg'],
  ];
  const tB = cue('billions'), tY = cue('youtube');
  const big = p(tB, 0.45, EASE.overshoot);
  return (
    <Shell lb={1}>
      <Stage tint="#2A0A14" glow={[50, 50]}>
        <AbsoluteFill style={{ transform: 'rotateZ(-7deg) scale(1.25)', display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: 26, opacity: 0.62 }}>
          {cols.map((col, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 26, transform: `translateY(${(i % 2 ? -1 : 1) * (f * 2.2) - 600}px)` }}>
              {[...col, ...col].map((s, j) => (
                <div key={j} style={{ width: 300, height: 650, borderRadius: 26, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,.6)' }}><Cover src={`md/${s}`} /></div>
              ))}
            </div>
          ))}
        </AbsoluteFill>
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(7,8,12,.88), rgba(7,8,12,.35))' }} />
        <Leak color={C.crimson} x={50} y={60} o={0.35} r={50} />
      </Stage>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <Reveal text="SHORT DRAMA CHANNELS" t0={t0} times={[0.0, 0.4, 0.64]} size={92} color={C.bone} style={{ letterSpacing: 4 }} />
        <div style={{ fontFamily: F.bebas, fontSize: 330, lineHeight: 0.9, color: C.crimson, transform: `scale(${mix(0.6, 1, big)})`, opacity: big > 0 ? 1 : 0, textShadow: `0 0 60px ${C.crimson}66`, letterSpacing: 6 }}>BILLIONS</div>
        <Reveal text="OF VIEWS ON YOUTUBE" t0={t0} times={[cue('of'), cue('views'), cue('on'), tY]} size={92} accent={{ YOUTUBE: C.bone }} />
      </AbsoluteFill>
      <Source text="YouTube: microdramas passed 6.5B views in H1 2026 · blog.youtube, Sep 23 2026" t={tY - t0 + 0.2} />
    </Shell>
  );
};
const H2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const end = (t1 - t0) * FPS;
  const close = ramp(f, end - 14, 14, EASE.exit);
  const play = p(t0, 0.35, EASE.overshoot);
  return (
    <Shell lb={1 + close}>
      <Stage tint="#1A0710" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 380, height: 676, borderRadius: 30, border: `3px solid ${C.bone}33`, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${mix(0.85, 1.25, ramp(f, 0, end, EASE.smooth))})`, boxShadow: `0 0 120px ${C.crimson}44` }}>
          <div style={{ width: 0, height: 0, borderTop: '60px solid transparent', borderBottom: '60px solid transparent', borderLeft: `100px solid ${C.bone}`, marginLeft: 20, transform: `scale(${play})` }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 190 }}>
        <div style={{ fontFamily: F.serifI, fontSize: 64, color: C.bone, opacity: p(t0 + 0.05, 0.3) }}>Watch this.</div>
      </AbsoluteFill>
    </Shell>
  );
};

// ───────────────── INTRO
const I1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const shrink = p(cue('drama.', t0) - 0.1, 0.9, EASE.smooth);
  return (
    <Shell lb={mix(2, 1, ramp(f, 0, 10, EASE.out))}>
      <Stage tint={C.teal} glow={[30, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: `translateX(${mix(0, -430, shrink)}px) scale(${mix(1.25, 0.85, shrink)})` }}>
          <Phone w={360} glow={`${C.cyan}33`}>
            <AbsoluteFill style={{ background: '#050608', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <Kicker color={C.mute} style={{ fontSize: 18 }}>EP. 01 · END</Kicker>
              <div style={{ fontFamily: F.serifI, fontSize: 46, color: C.bone, marginTop: 16 }}>To be continued…</div>
            </AbsoluteFill>
          </Phone>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'flex-end', justifyContent: 'center', paddingRight: 200 }}>
        <div style={{ opacity: shrink, transform: `translateX(${mix(60, 0, shrink)}px)` }}>
          <Kicker>what you just watched</Kicker>
          <div style={{ fontFamily: F.bebas, fontSize: 170, color: C.bone, lineHeight: 0.9, marginTop: 10 }}>A SHORT<br /><span style={{ color: C.cyan }}>DRAMA</span></div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};
const I2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p, at } = useShot(t0);
  const tC = cue('claude,', t0), t$ = cue('$0.', t0);
  const tag = p(t$, 0.25, EASE.snappy);
  const swing = tag > 0 ? Math.exp(-(f - at(t$)) / 18) * Math.sin((f - at(t$)) / 4) * 18 : 0;
  return (
    <Shell lb={1}>
      <Stage tint="#1B1430" glow={[50, 30]} />
      <Leak color={C.amber} x={85} y={20} o={0.18} />
      <Cam dur={(t1 - t0)} push={0.04}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          <Kicker color={C.mute}>let me show you</Kicker>
          <Reveal text="MAKE ONES LIKE THIS" t0={t0} times={[cue('make', t0), cue('ones', t0), cue('like', t0), cue('this', t0)]} size={170} style={{ marginTop: 14 }} />
          <div style={{ fontFamily: F.serifI, fontSize: 120, color: C.amber, opacity: p(tC, 0.4), transform: `translateY(${mix(30, 0, p(tC, 0.5))}px)`, marginTop: -6 }}>with Claude</div>
        </AbsoluteFill>
        <div style={{ position: 'absolute', right: 250, top: 250, transformOrigin: '50% -80px', transform: `rotate(${swing + mix(-60, 0, tag)}deg)`, opacity: tag > 0 ? 1 : 0 }}>
          <div style={{ position: 'absolute', left: '50%', top: -80, width: 2, height: 80, background: C.bone, opacity: 0.6 }} />
          <div style={{ background: C.crimson, color: C.bone, fontFamily: F.bebas, fontSize: 130, padding: '6px 40px 0', borderRadius: 18, boxShadow: '0 20px 50px rgba(0,0,0,.5)', clipPath: 'polygon(18% 0,100% 0,100% 100%,18% 100%,0 50%)', paddingLeft: 70 }}>$0</div>
        </div>
      </Cam>
    </Shell>
  );
};
const IconCam = () => (<svg width="170" height="130" viewBox="0 0 170 130"><rect x="8" y="30" width="110" height="80" rx="12" fill="none" stroke={C.bone} strokeWidth="7" /><path d="M118 55 L160 35 L160 105 L118 85 Z" fill="none" stroke={C.bone} strokeWidth="7" strokeLinejoin="round" /><circle cx="40" cy="18" r="14" fill="none" stroke={C.bone} strokeWidth="6" /><circle cx="82" cy="18" r="14" fill="none" stroke={C.bone} strokeWidth="6" /></svg>);
const IconActor = () => (<svg width="150" height="140" viewBox="0 0 150 140"><circle cx="75" cy="42" r="30" fill="none" stroke={C.bone} strokeWidth="7" /><path d="M18 132 C24 92 50 80 75 80 C100 80 126 92 132 132" fill="none" stroke={C.bone} strokeWidth="7" strokeLinecap="round" /><path d="M10 20 l20 0 M120 20 l20 0" stroke={C.amber} strokeWidth="6" strokeLinecap="round" /></svg>);
const IconCard = () => (<svg width="180" height="130" viewBox="0 0 180 130"><rect x="8" y="12" width="164" height="106" rx="14" fill="none" stroke={C.bone} strokeWidth="7" /><rect x="8" y="38" width="164" height="18" fill={C.bone} /><rect x="26" y="80" width="50" height="12" rx="4" fill={C.bone} /></svg>);
const I3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const nos = [cue('no', t0), cue('no', cue('camera.', t0)), cue('no', cue('actors.', t0))];
  const items = [{ i: <IconCam />, l: 'CAMERA' }, { i: <IconActor />, l: 'ACTORS' }, { i: <IconCard />, l: 'PAID TOOLS' }];
  return (
    <Shell lb={1}>
      <Stage tint="#0B1F24" glow={[50, 55]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', gap: 46, padding: '40px 50px', background: '#0B0B0E', borderTop: `14px dashed #222`, borderBottom: `14px dashed #222`, transform: `translateX(${mix(120, -120, ramp(f, 0, (t1 - t0) * FPS, EASE.linear))}px)` }}>
          {items.map((it, k) => {
            const a = p(nos[k] - 0.15, 0.35, EASE.overshoot), s = p(nos[k] + 0.25, 0.3, EASE.snappy);
            return (
              <div key={k} style={{ width: 440, height: 330, background: '#15181F', borderRadius: 8, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, transform: `scale(${mix(0.9, 1, a)})`, opacity: mix(0.25, 1, a), overflow: 'hidden' }}>
                {it.i}
                <div style={{ fontFamily: F.bebas, fontSize: 70, color: C.bone }}><span style={{ color: C.crimson }}>NO </span>{it.l}</div>
                <Slash p={s} thick={18} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Shell>
  );
};
const Folder: React.FC<{ n: string; title: React.ReactNode; open: number; appear: number; children?: React.ReactNode; tone?: string }> = ({ n, title, open, appear, children, tone = C.cyan }) => (
  <div style={{ width: 760, height: 520, position: 'relative', transform: `translateY(${mix(80, 0, appear)}px)`, opacity: appear }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 240, height: 60, background: '#1A1E28', borderRadius: '14px 14px 0 0' }} />
    <div style={{ position: 'absolute', left: 0, top: 46, right: 0, bottom: 0, background: '#141821', borderRadius: '0 16px 16px 16px', boxShadow: '0 30px 80px rgba(0,0,0,.6)', padding: 44, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 22 }}>
        <div style={{ fontFamily: F.bebas, fontSize: 120, color: tone, lineHeight: 0.8 }}>{n}</div>
        <Kicker color={C.mute} style={{ fontSize: 22 }}>need to know</Kicker>
      </div>
      <div style={{ fontFamily: F.bebas, fontSize: 78, color: C.bone, lineHeight: 0.98, marginTop: 26, opacity: open, transform: `translateY(${mix(30, 0, open)}px)` }}>{title}</div>
      {children}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: '#1C2130', transformOrigin: '50% 100%', transform: `perspective(1400px) rotateX(${mix(0, 82, open)}deg)`, opacity: open > 0.98 ? 0 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: F.bebas, fontSize: 180, color: '#2B3242' }}>{n}</div>
      </div>
    </div>
  </div>
);
const I4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tW = cue('where', t0), tA = cue('and', tW), tD = cue('demonetized.', tA);
  const o1 = p(tW, 0.6, EASE.swift), o2 = p(tA, 0.6, EASE.swift);
  const tape = p(tD, 0.4, EASE.snappy);
  const { f } = useShot(t0);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 45]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30 }}>
        <div style={{ position: 'absolute', top: 175, width: '100%', textAlign: 'center' }}><Reveal text="TWO THINGS YOU NEED TO KNOW" t0={t0} times={[cue('two', t0), cue('things', t0), cue('you', t0), cue('need', t0), cue('to', t0), cue('know.', t0)]} size={64} color={C.mute} /></div>
        <div style={{ display: 'flex', gap: 60, marginTop: 70 }}>
          <Folder n="01" appear={p(t0, 0.5)} open={o1} title={<>WHERE THE <span style={{ color: C.green }}>MONEY</span><br />IS MOVING NOW</>}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 34, opacity: o1 }}>
              <div style={{ width: 92, height: 92, borderRadius: 20, overflow: 'hidden' }}><Img src={staticFile('md/reelshort_icon.jpg')} style={{ width: '100%' }} /></div>
              <div style={{ flex: 1, height: 6, background: `repeating-linear-gradient(90deg, ${C.green} 0 22px, transparent 22px 36px)`, backgroundPosition: `${f * 3}px 0` }} />
              <div style={{ width: 120, height: 84, borderRadius: 22, background: C.yt, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 0, height: 0, borderTop: '20px solid transparent', borderBottom: '20px solid transparent', borderLeft: '34px solid #fff', marginLeft: 8 }} /></div>
            </div>
          </Folder>
          <Folder n="02" appear={p(t0 + 0.15, 0.5)} open={o2} tone={C.crimson} title={<>THE ONE MISTAKE THAT GETS AI DRAMA CHANNELS <span style={{ color: C.crimson }}>DEMONETIZED</span></>}>
            <div style={{ position: 'absolute', left: -60, right: -60, bottom: 46, height: 64, background: C.amber, transform: `rotate(-6deg) scaleX(${tape})`, transformOrigin: 'left', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
              <div style={{ fontFamily: F.bebas, fontSize: 46, color: '#111', whiteSpace: 'nowrap', transform: `translateX(${-f * 4}px)` }}>{'DEMONETIZED  ✕  '.repeat(12)}</div>
            </div>
          </Folder>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};
export const Door: React.FC<{ knock: number; light: number; w?: number }> = ({ knock, light, w = 420 }) => (
  <div style={{ width: w, height: w * 2.05, position: 'relative', transform: `translateX(${Math.sin(knock * 40) * knock * 6}px)` }}>
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#1E1A17,#120F0D)', borderRadius: 6, boxShadow: `0 0 0 18px #0B0A09, 0 0 0 20px #2A2420` }}>
      {[0, 1].map((r) => <div key={r} style={{ position: 'absolute', left: '12%', right: '12%', top: r ? '52%' : '8%', height: r ? '40%' : '38%', border: '5px solid #2B2521', borderRadius: 4 }} />)}
      <div style={{ position: 'absolute', right: '10%', top: '50%', width: 30, height: 30, borderRadius: 15, background: '#8C7A5B', boxShadow: '0 0 12px #0008' }} />
    </div>
    <div style={{ position: 'absolute', left: -40, right: -40, bottom: -24, height: 26, background: `radial-gradient(ellipse 50% 100% at 50% 0%, rgba(255,181,71,${0.85 * light}) 0%, rgba(0,0,0,0) 100%)` }} />
  </div>
);
const I5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p, at } = useShot(t0);
  const tB = cue('because', t0), tP = cue('paid.', t0);
  const flick = 0.75 + 0.25 * Math.sin(f / 3) * Math.sin(f / 7);
  const k = f >= at(tP + 0.25) ? Math.max(0, 1 - (f - at(tP + 0.25)) / 12) : 0;
  return (
    <Shell lb={1}>
      <Stage tint="#160F08" glow={[40, 85]} base="#040405" />
      <Cam dur={t1 - t0} push={0.08} kick={false}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingRight: 760 }}>
          <Door knock={k} light={flick} w={330} />
        </AbsoluteFill>
      </Cam>
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 860, paddingRight: 120 }}>
        <Kicker color={C.amber} style={{ opacity: p(t0, 0.4) }}>stay to the end</Kicker>
        <div style={{ fontFamily: F.serifI, fontSize: 84, color: C.bone, lineHeight: 1.08, marginTop: 24 }}>
          <Reveal text="The one thing / AI can't do" t0={t0} times={[cue('the', tB), cue('one', tB), cue('thing', tB), 0, cue('ai', tB), cue("can't", tB), cue('do', tB)]} size={84} font={F.serifI} style={{ justifyContent: 'flex-start' }} gap={0.22} line={1.1} />
        </div>
        <div style={{ fontFamily: F.bebas, fontSize: 96, color: C.amber, marginTop: 18, opacity: p(cue('decides', tB), 0.4), letterSpacing: 2 }}>DECIDES WHO GETS PAID</div>
      </AbsoluteFill>
    </Shell>
  );
};

// ───────────────── SHIFT
const S1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const line = p(t0 + 0.1, 0.8, EASE.smooth);
  return (
    <Shell lb={mix(2, 1, ramp(f, 0, 14, EASE.out))}>
      <Stage tint="#1A0B12" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <Kicker color={C.crimson}>chapter one</Kicker>
        <div style={{ width: 700 * line, height: 3, background: C.crimson, margin: '22px 0' }} />
        <div style={{ fontFamily: F.bebas, fontSize: 150, color: C.bone, letterSpacing: mix(30, 6, p(t0, 1.2, EASE.out)), opacity: p(t0, 0.5) }}>WHERE THE MONEY IS MOVING</div>
      </AbsoluteFill>
    </Shell>
  );
};
// real blog crop on a paper card, with a marker sweep over chosen lines (boxes in CSS px of the capture; crop origin 740,1665 @2x)
export const BlogQuote: React.FC<{ t0: number; img: string; origin: [number, number]; size: [number, number]; lines: { box: number[]; t: number; dur: number }[]; w?: number; rot?: number }> = ({ t0, img, origin, size, lines, w = 980, rot = -1.5 }) => {
  const { p } = useShot(t0);
  const k = w / size[0];
  return (
    <div style={{ width: w, height: size[1] * k, position: 'relative', background: '#fff', borderRadius: 10, boxShadow: '0 40px 100px rgba(0,0,0,.65)', transform: `rotate(${rot}deg)`, padding: 0, overflow: 'hidden' }}>
      <Img src={staticFile(`md/${img}`)} style={{ position: 'absolute', inset: 0, width: '100%' }} />
      {lines.map((l, i) => {
        const q = p(l.t, l.dur, EASE.swift);
        const [x, y, bw, bh] = l.box;
        return <div key={i} style={{ position: 'absolute', left: (x - origin[0]) * 2 * k - 4, top: (y - origin[1]) * 2 * k - 4, width: (bw * 2 * k + 8) * q, height: bh * 2 * k + 10, background: 'rgba(255,212,0,.45)', borderRadius: 4 }} />;
      })}
    </div>
  );
};
const F65 = [[884, 1756, 428, 24], [752, 1786, 598, 24], [752, 1816, 231, 24]];
const S2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tM = cue('microdramas', t0), tB = cue('billion', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#0E2B31" glow={[25, 50]} />
      <Cam dur={t1 - t0} push={0.04} dx={-20}>
        <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 140 }}>
          <Kicker>YouTube · first half of 2026</Kicker>
          <Counter t0={t0} to={6.5} tA={tM - 0.2} tB={tB + 0.2} dec={1} suffix="B" style={{ fontFamily: F.bebas, fontSize: 300, color: C.bone, lineHeight: 0.9, marginTop: 10 }} />
          <div style={{ fontFamily: F.bebas, fontSize: 70, color: C.cyan, opacity: p(cue('views', tB), 0.4) }}>MICRODRAMA VIEWS</div>
        </AbsoluteFill>
        <AbsoluteFill style={{ alignItems: 'flex-end', justifyContent: 'center', paddingRight: 110 }}>
          <div style={{ opacity: p(t0 + 0.1, 0.5), transform: `translateX(${mix(80, 0, p(t0 + 0.1, 0.7))}px)` }}>
            <BlogQuote t0={t0} img="blog_65b.jpg" origin={[740, 1665]} size={[1264, 430]} w={1000} lines={[{ box: F65[0], t: tM - 0.6, dur: 0.6 }, { box: F65[1], t: tM, dur: 1.2 }, { box: F65[2], t: cue('youtube.', tM) - 0.3, dur: 0.6 }]} />
          </div>
        </AbsoluteFill>
      </Cam>
      <Source text="blog.youtube · Sep 23, 2026" t={0.4} />
    </Shell>
  );
};
const S3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const tL = cue('less', t0);
  const fall = p(tL - 0.2, 1.2, EASE.swift);
  const shots = ['reelshort_ss1.jpg', 'dramabox_ss2.jpg', 'reelshort_ss2.jpg'];
  return (
    <Shell lb={1}>
      <Stage tint="#2A0A14" glow={[50, 40]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 50, flexDirection: 'row' }}>
        {shots.map((s, i) => (
          <div key={i} style={{ transform: `translateY(${mix(120, 0, p(t0 + i * 0.12, 0.6))}px) rotate(${(i - 1) * 4}deg)`, filter: `grayscale(${fall * 0.8}) brightness(${mix(1, 0.6, fall)})` }}>
            <Phone w={300}><Cover src={`md/${s}`} pos="50% 70%" /></Phone>
          </div>
        ))}
      </AbsoluteFill>
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
        <path d="M220 300 L620 380 L980 360 L1320 620 L1700 820" fill="none" stroke={C.crimson} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2200" strokeDashoffset={2200 * (1 - fall)} style={{ filter: `drop-shadow(0 0 16px ${C.crimson})` }} />
        <path d="M1700 820 l-70 -8 m70 8 l-28 -64" stroke={C.crimson} strokeWidth="14" strokeLinecap="round" opacity={fall > 0.95 ? 1 : 0} />
      </svg>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 175 }}>
        <div style={{ fontFamily: F.bebas, fontSize: 92, color: C.bone, opacity: p(tL, 0.4), background: '#000a', padding: '6px 30px' }}>THE APPS ARE EARNING <span style={{ color: C.crimson }}>LESS</span> EVERY QUARTER</div>
      </AbsoluteFill>
    </Shell>
  );
};
const S4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const t8 = cue('8', t0), tR = cue('real', t0), tD = cue('box.', t0), t6 = cue('6', tD);
  const tiles = Array.from({ length: 8 }, (_, i) => i);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 40]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <Kicker color={C.cyan} style={{ opacity: p(t0, 0.4) }}>Sensor Tower · US short drama apps</Kicker>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 210px)', gap: 34, marginTop: 40 }}>
          {tiles.map((i) => {
            const a = p(t8 - 0.1 + i * 0.06, 0.4, EASE.overshoot);
            const hi = i === 0 ? p(tR, 0.3) : i === 1 ? p(tD - 0.4, 0.3) : 0;
            const rest = i > 1 ? p(t6, 0.35) : 0;
            return (
              <div key={i} style={{ width: 210, height: 210, borderRadius: 46, overflow: 'hidden', position: 'relative', transform: `scale(${mix(0.4, 1, a) * (1 + hi * 0.12)})`, opacity: a, boxShadow: hi ? `0 0 0 6px ${C.bone}, 0 0 60px ${C.cyan}` : '0 20px 40px rgba(0,0,0,.5)', background: '#1B2130' }}>
                {i < 2 ? <Img src={staticFile(`md/${i === 0 ? 'reelshort' : 'dramabox'}_icon.jpg`)} style={{ width: '100%' }} /> : (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.bebas, fontSize: 90, color: mix(0, 1, rest) > 0.5 ? C.cyan : '#3A4255' }}>+</div>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: 60, marginTop: 34, fontFamily: F.bebas, fontSize: 60, color: C.bone }}>
          <span style={{ opacity: p(tR, 0.3) }}>REELSHORT</span><span style={{ opacity: p(tD - 0.4, 0.3) }}>DRAMABOX</span><span style={{ opacity: p(t6, 0.3), color: C.cyan }}>+ 6 MORE</span>
        </div>
      </AbsoluteFill>
      <Source text="Sensor Tower, US short drama apps, Nov 2026 · via PPC Land" t={0.6} />
    </Shell>
  );
};
// users up vs revenue down (one continuous chart)
const S5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const tU = cue('users', t0), t93 = cue('93%', t0), tBut = cue('but', t93), tQ = [cue('7', t0), cue('33', t0), cue('28', t0)];
  const up = p(tU - 0.3, 1.6, EASE.swift);
  const pts = [[300, 470], [560, 440], [820, 390], [1080, 350], [1340, 280], [1600, 215]];
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
  const down = p(tBut, 0.8, EASE.smooth);
  const bars = [7, 33, 28];
  return (
    <Shell lb={1}>
      <Stage tint="#0B1F24" glow={[70, 30]} />
      <div style={{ position: 'absolute', inset: 0 }}>
        <svg width="1920" height="1500" style={{ position: 'absolute', inset: 0 }}>
          {[250, 360, 470].map((y) => <line key={y} x1="200" x2="1700" y1={y} y2={y} stroke="#ffffff10" strokeWidth="2" />)}
          <line x1="200" x2="1700" y1="540" y2="540" stroke="#ffffff55" strokeWidth="3" />
          <path d={d} fill="none" stroke={C.cyan} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1600" strokeDashoffset={1600 * (1 - up)} opacity={mix(1, 0.45, down)} style={{ filter: `drop-shadow(0 0 14px ${C.cyan})` }} />
          {bars.map((v, i) => {
            const b = p(tQ[i], 0.5, EASE.overshoot);
            const h = v * 8.5 * b;
            return (
              <g key={i}>
                <rect x={620 + i * 330} y={546} width={170} height={Math.max(0, h)} fill={C.crimson} rx="6" />
                <text x={705 + i * 330} y={546 + h + 58} fill={C.bone} fontFamily="NS Bebas" fontSize="64" textAnchor="middle" opacity={b}>−{v}%</text>
                <text x={705 + i * 330} y={524} fill={C.mute} fontFamily="JetBrains Mono" fontSize="26" textAnchor="middle" opacity={down}>Q{i + 1}</text>
              </g>
            );
          })}
        </svg>
        <div style={{ position: 'absolute', left: 230, top: 170, textAlign: 'left', opacity: p(t93 - 0.2, 0.4) }}>
          <Counter t0={t0} to={93} tA={t93 - 0.4} tB={t93 + 0.3} prefix="+" suffix="%" style={{ fontFamily: F.bebas, fontSize: 210, color: C.cyan, lineHeight: 0.85 }} />
          <Kicker color={C.bone}>monthly users · 2026</Kicker>
        </div>
        <div style={{ position: 'absolute', left: 230, top: 600, width: 360, opacity: down }}>
          <div style={{ fontFamily: F.bebas, fontSize: 88, color: C.crimson, lineHeight: 0.9 }}>IN-APP<br />REVENUE ↓</div>
          <Kicker color={C.bone}>vs 2025 · Q1–Q3</Kicker>
        </div>
      </div>
      <Source text="Sensor Tower, 8 US short drama apps, 2026 · via PPC Land, Nov 25 2026" t={0.5} />
    </Shell>
  );
};
export const PersonGlyph: React.FC<{ color: string; s?: number }> = ({ color, s = 1 }) => (
  <svg width={60 * s} height={90 * s} viewBox="0 0 60 90"><circle cx="30" cy="20" r="16" fill={color} /><path d="M4 88 C6 56 18 44 30 44 C42 44 54 56 56 88 Z" fill={color} /></svg>
);
const S6: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tTwo = cue('two', t0), tAds = cue('paid', t0);
  const how = p(t0, 0.3, EASE.overshoot);
  return (
    <Shell lb={1}>
      <Stage tint="#1A1206" glow={[50, 45]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ fontFamily: F.serifI, fontSize: mix(220, 84, p(tTwo, 0.5)), color: C.amber, transform: `scale(${how})`, marginBottom: 6, lineHeight: 1 }}>How?</div>
        <div style={{ display: 'flex', gap: 70, opacity: p(tTwo, 0.4) }}>
          {[0, 1, 2].map((i) => {
            const ad = i < 2 ? p(tAds - 0.5 + i * 0.25, 0.35, EASE.overshoot) : 0;
            return (
              <div key={i} style={{ position: 'relative', transform: `translateY(${mix(40, 0, p(tTwo + i * 0.12, 0.4))}px)` }}>
                <Phone w={230}><AbsoluteFill style={{ background: '#11141C', alignItems: 'center', justifyContent: 'center' }}><PersonGlyph color={i < 2 ? C.amber : C.mute} s={1.8} /></AbsoluteFill></Phone>
                <div style={{ position: 'absolute', top: -26, right: -26, background: C.amber, color: '#111', fontFamily: F.bebas, fontSize: 54, padding: '4px 20px 0', borderRadius: 10, transform: `scale(${ad}) rotate(8deg)` }}>AD $</div>
              </div>
            );
          })}
        </div>
        <div style={{ fontFamily: F.bebas, fontSize: 78, color: C.bone, marginTop: 22, opacity: p(tAds, 0.4) }}><span style={{ color: C.amber }}>68%</span> OF DOWNLOADS CAME FROM PAID ADS</div>
      </AbsoluteFill>
      <Source text="Sensor Tower · 2026 to date · via PPC Land" t={tAds - t0} />
    </Shell>
  );
};
const S7: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tI = cue('install', t0), tF = cue('free', t0), tP = cue('paywall.', t0);
  const lock = p(tP - 0.15, 0.45, EASE.snappy);
  return (
    <Shell lb={1}>
      <Stage tint="#1E0A12" glow={[35, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingRight: 600 }}>
        <div style={{ transform: `translateY(${mix(60, 0, p(t0, 0.5))}px) rotate(-3deg)` }}>
          <Phone w={340} glow={`${C.crimson}33`}>
            <Cover src="md/reelshort_ss1.jpg" pos="50% 62%" style={{ transform: 'scale(1.45)' }} />
            <AbsoluteFill style={{ background: 'linear-gradient(180deg,rgba(0,0,0,0) 40%, rgba(0,0,0,.9))', transform: `translateY(${mix(100, 0, lock)}%)` }}>
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '52%', background: '#0D0F14', borderRadius: '30px 30px 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
                <svg width="90" height="110" viewBox="0 0 90 110"><path d="M20 48 V32 a25 25 0 0 1 50 0 V48" fill="none" stroke={C.amber} strokeWidth="9" /><rect x="8" y="46" width="74" height="58" rx="10" fill={C.amber} /></svg>
                <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 30, color: C.bone }}>Unlock next episode</div>
                <div style={{ fontFamily: F.ui, fontSize: 22, color: C.mute }}>coins · VIP · subscription</div>
              </div>
            </AbsoluteFill>
          </Phone>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 1010 }}>
        {[['INSTALL THE APP', tI], ['WATCH THE FREE EPISODES', tF], ['HIT A PAYWALL', tP]].map(([s, t], i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22, marginBottom: 28, opacity: p((t as number) - 0.1, 0.3), transform: `translateX(${mix(40, 0, p((t as number) - 0.1, 0.4))}px)` }}>
            <div style={{ fontFamily: F.mono, fontSize: 30, color: i === 2 ? C.crimson : C.cyan }}>0{i + 1}</div>
            <div style={{ fontFamily: F.bebas, fontSize: 82, color: i === 2 ? C.crimson : C.bone }}>{s as string}</div>
          </div>
        ))}
      </AbsoluteFill>
      <Source text="Illustration of a typical app paywall · real ReelShort store screenshot" t={0.4} />
    </Shell>
  );
};
const S8: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const t60 = cue('60', t0), tL = cue('leave.', t0);
  const N = 100;
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[40, 50]} />
      <div style={{ position: 'absolute', left: 200, top: 250, width: 760, height: 580, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', rowGap: 4 }}>
        {Array.from({ length: N }, (_, i) => {
          const leaving = (i * 37) % 100 < 60;
          const red = leaving ? p(t60 + (i % 10) * 0.02, 0.25) : 0;
          const go = leaving ? ramp(f, at(tL) + ((i * 13) % 20), 20, EASE.exit) : 0;
          return <div key={i} style={{ transform: `translate(${go * 1400}px, ${-go * 60}px)`, opacity: 1 - go * 0.9 }}><PersonGlyph color={red > 0.5 ? C.crimson : C.cyan} s={0.6} /></div>;
        })}
      </div>
      <AbsoluteFill style={{ alignItems: 'flex-end', justifyContent: 'center', paddingRight: 170 }}>
        <div style={{ textAlign: 'right' }}>
          <Kicker color={C.bone} style={{ opacity: p(t0, 0.4) }}>after the paywall</Kicker>
          <div style={{ fontFamily: F.bebas, fontSize: 280, color: C.crimson, lineHeight: 0.85, opacity: p(t60 - 0.2, 0.3) }}>≈60%</div>
          <div style={{ fontFamily: F.bebas, fontSize: 120, color: C.bone, opacity: p(tL, 0.3) }}>LEAVE</div>
        </div>
      </AbsoluteFill>
      <Source text="Sensor Tower: churn nearly 60% · via PPC Land" t={0.3} />
    </Shell>
  );
};
const S9: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p, at } = useShot(t0);
  const tT = cue('treadmill.', t0), tAds = cue('ads', t0);
  const speed = mix(3, 13, ramp(f, 0, at(tT), EASE.swift));
  let off = 0; for (let k = 0; k < f; k++) off += mix(3, 13, ramp(k, 0, at(tT), EASE.swift));
  const people = Array.from({ length: 9 }, (_, i) => i);
  return (
    <Shell lb={1}>
      <Stage tint="#1A1206" glow={[50, 40]} />
      {/* funnel: ADS */}
      <div style={{ position: 'absolute', left: 170, top: 230, width: 260, height: 160, background: C.amber, clipPath: 'polygon(0 0,100% 0,65% 100%,35% 100%)', display: 'flex', justifyContent: 'center', paddingTop: 22, opacity: p(tAds - 0.3, 0.4) }}>
        <div style={{ fontFamily: F.bebas, fontSize: 64, color: '#111' }}>ADS $$$</div>
      </div>
      {/* belt */}
      <div style={{ position: 'absolute', left: 160, right: 360, top: 640, height: 70, borderRadius: 35, background: '#1B1F29', overflow: 'hidden', boxShadow: 'inset 0 0 0 4px #2C3240' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg,#2C3240 0 14px,transparent 14px 70px)', backgroundPosition: `${off}px 0` }} />
      </div>
      {people.map((i) => {
        const x = ((off * 1.0 + i * 160) % 1440);
        const fallP = Math.max(0, (x - 1250) / 190);
        return <div key={i} style={{ position: 'absolute', left: 170 + x, top: 545 + fallP * fallP * 300, opacity: x < 40 ? x / 40 : 1 - fallP }}><PersonGlyph color={fallP > 0 ? C.crimson : C.cyan} s={1} /></div>;
      })}
      {/* paywall gate */}
      <div style={{ position: 'absolute', right: 300, top: 470, width: 46, height: 240, background: C.crimson, borderRadius: 8, boxShadow: `0 0 40px ${C.crimson}` }} />
      <div style={{ position: 'absolute', right: 230, top: 420, fontFamily: F.bebas, fontSize: 44, color: C.crimson }}>PAYWALL</div>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 170 }}>
        <div style={{ fontFamily: F.bebas, fontSize: 150, color: C.bone, letterSpacing: 8, opacity: p(tT - 0.1, 0.3), transform: `scale(${mix(1.3, 1, p(tT - 0.1, 0.4))})` }}>A <span style={{ color: C.amber }}>TREADMILL</span></div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, top: 0, fontFamily: F.mono, color: '#0000' }}>{speed}</div>
    </Shell>
  );
};
const S10: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p } = useShot(t0);
  const wipe = ramp(f, 0, 12, EASE.snappy);
  return (
    <Shell lb={1}>
      <Stage tint="#3A0710" glow={[50, 50]} base="#12030A" />
      <AbsoluteFill style={{ background: C.yt, clipPath: `inset(0 0 0 ${100 - wipe * 100}%)`, opacity: mix(1, 0, ramp(f, 10, 14, EASE.out)) }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 50, flexDirection: 'row' }}>
        <div style={{ width: 240, height: 170, borderRadius: 48, background: C.yt, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p(t0 + 0.1, 0.4, EASE.overshoot)})`, boxShadow: `0 0 100px ${C.yt}88` }}><div style={{ width: 0, height: 0, borderTop: '42px solid transparent', borderBottom: '42px solid transparent', borderLeft: '70px solid #fff', marginLeft: 12 }} /></div>
        <Reveal text="NOW LOOK AT YOUTUBE" t0={t0} times={[cue('now', t0), cue('look', t0), cue('at', t0), cue('youtube.', t0)]} size={150} />
      </AbsoluteFill>
    </Shell>
  );
};
const S11: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tS = cue('september', t0), tL = cue('launched', t0);
  const W = 1360, k = W / 1440;
  return (
    <Shell lb={1}>
      <Stage tint="#2A1016" glow={[50, 50]} />
      <Cam dur={t1 - t0} push={0.1} dy={-40}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: W, height: 660 * k, position: 'relative', borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,.6)', transform: `translateY(${mix(60, 30, p(t0, 0.6))}px)` }}>
            <Img src={staticFile('md/blog_header.jpg')} style={{ width: '100%' }} />
            <div style={{ position: 'absolute', left: (752 - 8) * k, top: (680 - 60 - 4) * k, height: 30 * k, width: 130 * k * p(tS, 0.6, EASE.swift), background: 'rgba(255,212,0,.55)', borderRadius: 4 }} />
          </div>
        </AbsoluteFill>
      </Cam>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 165 }}>
        <div style={{ fontFamily: F.bebas, fontSize: 84, color: C.bone, background: '#000d', padding: '6px 34px', opacity: p(tL, 0.4) }}>SEP 23 · YOUTUBE LAUNCHED <span style={{ color: C.yt }}>SHORTS SERIES</span></div>
      </AbsoluteFill>
    </Shell>
  );
};
export const Chip: React.FC<{ text: string; a: number; x: number; y: number; tone?: string }> = ({ text, a, x, y, tone = C.cyan }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${mix(0.6, 1, a)})`, opacity: a, background: '#0B0D12ee', border: `3px solid ${tone}`, borderRadius: 60, padding: '10px 30px 4px', fontFamily: F.bebas, fontSize: 56, color: C.bone, boxShadow: `0 10px 40px rgba(0,0,0,.6)` }}>{text}</div>
);
const S12: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const c = [cue('seasons', t0), cue('episodes,', t0), cue('thumbnails,', t0), cue('play', t0)];
  return (
    <Shell lb={1} vig={0.5}>
      <Stage tint="#0E1A22" glow={[50, 50]} />
      <Cam dur={t1 - t0} push={0.07} dx={-30}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 1560, height: 877, overflow: 'hidden', borderRadius: 16 }}>
            <OffthreadVideo src={staticFile('md/shorts_series_tv.mp4')} muted style={{ width: '100%' }} />
          </div>
        </AbsoluteFill>
      </Cam>
      <Chip text="SEASONS" a={p(c[0], 0.3, EASE.overshoot)} x={140} y={200} />
      <Chip text="EPISODES" a={p(c[1], 0.3, EASE.overshoot)} x={140} y={300} />
      <Chip text="CUSTOM THUMBNAILS" a={p(c[2], 0.3, EASE.overshoot)} x={1180} y={200} tone={C.amber} />
      <Chip text="PLAYS ONE AFTER THE OTHER" a={p(c[3], 0.3, EASE.overshoot)} x={980} y={300} tone={C.amber} />
      <Source text="YouTube: Shorts series on the TV · blog.youtube" t={0.3} />
    </Shell>
  );
};
const S13: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const c = [cue('phone,', t0), cue('web,', t0), cue('tv.', t0)];
  const vid = (style: React.CSSProperties) => <OffthreadVideo src={staticFile('md/shorts_series_tv.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover', ...style }} />;
  const on = c.map((t) => p(t - 0.1, 0.4));
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 60]} />
      <AbsoluteFill style={{ alignItems: 'flex-end', justifyContent: 'center', flexDirection: 'row', gap: 60, paddingBottom: 200, transform: 'scale(1.12)' }}>
        <div style={{ opacity: mix(0.25, 1, on[0]), transform: `translateY(${mix(30, 0, on[0])}px)` }}><Phone w={200}>{vid({ objectPosition: '30% 50%' })}</Phone></div>
        <div style={{ opacity: mix(0.25, 1, on[1]), transform: `translateY(${mix(30, 0, on[1])}px)` }}>
          <div style={{ width: 620, height: 390, borderRadius: '18px 18px 0 0', background: '#0A0A0C', padding: 14, boxShadow: '0 0 0 2px #2A2D36' }}>{vid({})}</div>
          <div style={{ width: 720, height: 26, marginLeft: -50, background: '#2A2D36', borderRadius: '0 0 20px 20px' }} />
        </div>
        <div style={{ opacity: mix(0.25, 1, on[2]), transform: `translateY(${mix(30, 0, on[2])}px)` }}>
          <div style={{ width: 760, height: 440, background: '#0A0A0C', padding: 12, borderRadius: 10, boxShadow: '0 0 0 2px #2A2D36' }}>{vid({})}</div>
          <div style={{ width: 200, height: 40, margin: '0 auto', background: '#1E2028' }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 170 }}>
        <div style={{ display: 'flex', gap: 80, fontFamily: F.bebas, fontSize: 80, color: C.bone }}>
          {['PHONE', 'WEB', 'TV'].map((s, i) => <span key={i} style={{ opacity: on[i], color: i === 2 ? C.yt : C.bone }}>{s}</span>)}
        </div>
      </AbsoluteFill>
    </Shell>
  );
};
const S14: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tW = cue('watch', t0), t50 = cue('50', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#0B2A20" glow={[25, 50]} />
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 140 }}>
        <Kicker color={C.green}>microdrama watch time</Kicker>
        <Counter t0={t0} to={50} tA={t0 + 0.2} tB={t50 + 0.3} prefix="+" suffix="%" style={{ fontFamily: F.bebas, fontSize: 320, color: C.green, lineHeight: 0.9 }} />
        <div style={{ fontFamily: F.bebas, fontSize: 70, color: C.bone, opacity: p(cue('year.', t50), 0.4) }}>IN ONE YEAR</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'flex-end', justifyContent: 'center', paddingRight: 110 }}>
        <BlogQuote t0={t0} img="blog_65b.jpg" origin={[740, 1665]} size={[1264, 430]} w={980} rot={1.2} lines={[{ box: [1060, 1786, 290, 24], t: tW - 0.1, dur: 0.6 }, { box: [752, 1816, 231, 24], t: t50 - 0.2, dur: 0.5 }]} />
      </AbsoluteFill>
      <Source text="blog.youtube · Sep 23, 2026" t={0.3} />
    </Shell>
  );
};
const S15: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tA = cue('no', t0), tP = cue('no', tA + 0.5);
  const x1 = p(tA + 0.3, 0.3), x2 = p(tP + 0.3, 0.3);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 40]} />
      <AbsoluteFill style={{ flexDirection: 'row' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34, background: '#0B0C10' }}>
          <Kicker color={C.mute}>drama apps</Kicker>
          {[['INSTALL AN APP', x1, tA], ['PAYWALL', x2, tP]].map(([s, x, t], i) => (
            <div key={i} style={{ position: 'relative', fontFamily: F.bebas, fontSize: 96, color: C.mute, opacity: p((t as number) - 0.2, 0.3) }}>{s as string}<Slash p={x as number} thick={14} angle={-6} /></div>
          ))}
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, background: 'radial-gradient(circle at 50% 50%, #3A0D14, #120509)' }}>
          <Kicker color={C.yt}>YouTube Shorts series</Kicker>
          <div style={{ fontFamily: F.bebas, fontSize: 120, color: C.bone, lineHeight: 0.95, textAlign: 'center', opacity: p(t0 + 0.1, 0.5) }}>THE VIEWERS<br />ARE <span style={{ color: C.yt }}>ALREADY THERE</span></div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};
const S16: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p, at } = useShot(t0);
  const tN = cue('not.', t0);
  const frozen = f >= at(tN);
  const crack = p(tN, 0.25, EASE.snappy);
  const bills = Array.from({ length: 14 }, (_, i) => i);
  const ff = frozen ? at(tN) : f;
  return (
    <Shell lb={1}>
      <Stage tint={frozen ? '#1A1A1A' : '#0B2A20'} glow={[50, 30]} />
      {bills.map((i) => (
        <div key={i} style={{ position: 'absolute', left: (i * 137) % 1800, top: ((ff * (3 + (i % 4))) + i * 90) % 1200 - 150, width: 150, height: 70, background: frozen ? '#555' : '#2F7A4E', borderRadius: 6, transform: `rotate(${(i * 47 + ff * 2) % 360}deg)`, opacity: 0.6, border: `3px solid ${frozen ? '#777' : '#8FD3A6'}` }} />
      ))}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', filter: `grayscale(${crack})` }}>
        <div style={{ fontFamily: F.bebas, fontSize: 230, color: C.bone, position: 'relative' }}>
          FREE MONEY<span style={{ color: C.green }}>?</span>
          <svg width="900" height="260" style={{ position: 'absolute', left: 0, top: 0 }}><path d="M40 150 L220 110 L330 170 L480 90 L610 160 L760 120 L880 150" fill="none" stroke={C.crimson} strokeWidth="10" strokeDasharray="1000" strokeDashoffset={1000 * (1 - crack)} /></svg>
        </div>
        <div style={{ fontFamily: F.serifI, fontSize: 90, color: C.crimson, opacity: crack }}>It's not.</div>
      </AbsoluteFill>
    </Shell>
  );
};
const S17: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, p, at } = useShot(t0);
  const tT = cue('trap.', t0);
  const snap = p(tT + 0.05, 0.12, EASE.exit);
  const end = (t1 - t0) * FPS;
  const close = ramp(f, end - 10, 10, EASE.exit);
  const flash = Math.max(0, 1 - (f - at(tT + 0.17)) / 8) * (f >= at(tT + 0.17) ? 1 : 0);
  const shake = f >= at(tT + 0.17) ? Math.sin(f * 3) * Math.max(0, 1 - (f - at(tT + 0.17)) / 12) * 18 : 0;
  const teeth = (up: boolean) => <svg width="900" height="130" viewBox="0 0 900 130">{Array.from({ length: 12 }, (_, i) => <path key={i} d={up ? `M${i * 75} 0 L${i * 75 + 37} 120 L${i * 75 + 75} 0 Z` : `M${i * 75} 130 L${i * 75 + 37} 10 L${i * 75 + 75} 130 Z`} fill="#B8BCC6" />)}</svg>;
  return (
    <Shell lb={1 + close}>
      <Stage tint="#2A0408" glow={[50, 55]} base="#050203" />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `translateX(${shake}px)` }}>
        <div style={{ position: 'relative', width: 900, height: 420 }}>
          <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50% 100%', transform: `translateY(${mix(-120, 80, snap)}px) rotateX(${mix(55, 0, snap)}deg)` }}>{teeth(true)}</div>
          <div style={{ position: 'absolute', left: 0, top: 290, transformOrigin: '50% 0%', transform: `translateY(${mix(120, -80, snap)}px)` }}>{teeth(false)}</div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: F.bebas, fontSize: 200, color: C.crimson, letterSpacing: 10, opacity: p(cue("there's", t0), 0.3), textShadow: '0 0 40px #000' }}>THERE'S A TRAP</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: C.crimson, opacity: flash * 0.5 }} />
    </Shell>
  );
};

// ───────────────── assemble
const T = (w: string, after = 0) => cue(w, after);
export const P1_SHOTS: [number, React.FC<ShotP>][] = [
  [0, H1], [T('watch'), H2],
  [5.68, I1], [T('let'), I2], [T('no', 10), I3], [T('but', 15), I4], [T('stay', 24), I5],
  [31.3, S1], [T('in', 32.5), S2], [T('but', 38), S3], [T('sensor', 42), S4], [T('this', 49), S5], [T('how?', 60), S6], [T('people', 65), S7],
  [T('and', 69.5), S8], [T('so', 72), S9], [T('now', 77), S10], [T('on', 79), S11], [T('you', 82.5), S12], [T('on', 89), S13], [T('youtube', 93), S14],
  [T('so', 97), S15], [T('sounds', 102.5), S16], [T("there's", 106), S17],
];
export const P1_END = 107.97;

export const MDP1: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <FontFaces />
    {P1_SHOTS.map(([t, Comp], i) => {
      const t1 = i + 1 < P1_SHOTS.length ? P1_SHOTS[i + 1][0] : P1_END;
      const from = Math.round(t * FPS), dur = Math.round(t1 * FPS) - from;
      return (
        <Sequence key={i} from={from} durationInFrames={dur}>
          <Comp t0={t} t1={t1} />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
