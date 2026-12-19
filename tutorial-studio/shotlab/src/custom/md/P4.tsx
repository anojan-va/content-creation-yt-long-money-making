// Part 4: money · missing · recap  (voice timeline 312.71 – 430.77 s, plus a short tail)
import React from 'react';
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { C, F, FPS, EASE, ramp, mix, cue, useShot, Shell, Stage, Cam, Kicker, Reveal, Source, Counter, Phone, Cover, Slash, Leak, FontFaces } from './ns';
import { Door } from './P1';

type ShotP = { t0: number; t1: number };

const Num: React.FC<{ n: string; title: string; a: number; col?: string; sub?: string }> = ({ n, title, a, col = C.amber, sub }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 26, opacity: a, transform: `translateX(${mix(-60, 0, a)}px)` }}>
    <div style={{ fontFamily: F.bebas, fontSize: 150, color: col, lineHeight: 0.8 }}>{n}</div>
    <div>
      <div style={{ fontFamily: F.bebas, fontSize: 110, color: C.bone, lineHeight: 0.9 }}>{title}</div>
      {sub ? <div style={{ fontFamily: F.ui, fontSize: 32, color: C.mute }}>{sub}</div> : null}
    </div>
  </div>
);

// ───────────────── MONEY
const M1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tS = cue('straight', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#0A1F16" glow={[50, 50]} />
      <Leak color={C.green} x={50} y={50} o={0.18} r={40} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ fontFamily: F.bebas, fontSize: 300, color: C.green, lineHeight: 0.85, opacity: p(t0, 0.25), transform: `scale(${mix(1.25, 1, p(t0, 0.5))})` }}>MONEY</div>
        <div style={{ fontFamily: F.serifI, fontSize: 70, color: C.bone, opacity: p(tS - 0.1, 0.3) }}>three straight answers</div>
      </AbsoluteFill>
    </Shell>
  );
};
const M2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tSh = cue('shorts', t0), tC = cue('count', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[60, 50]} />
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 160, gap: 40 }}>
        <Num n="01" title="AD REVENUE" a={p(t0 + 0.4, 0.4)} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, opacity: p(tSh - 0.1, 0.4), marginLeft: 150 }}>
          <div style={{ fontFamily: F.bebas, fontSize: 80, color: C.cyan }}>SHORTS SERIES</div>
          <div style={{ fontFamily: F.bebas, fontSize: 80, color: C.mute }}>=</div>
          <div style={{ fontFamily: F.bebas, fontSize: 80, color: C.bone, opacity: p(tC - 0.1, 0.3) }}>SHORTS</div>
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', right: 140, top: 230, width: 560, transform: 'rotate(2deg)', opacity: p(tSh, 0.4) }}>
        <Img src={staticFile('md/blog_series.jpg')} style={{ width: '100%', borderRadius: 10, boxShadow: '0 30px 80px rgba(0,0,0,.6)' }} />
      </div>
      <Source text="blog.youtube · Sep 23, 2026" t={tSh - t0} />
    </Shell>
  );
};
const Bar: React.FC<{ label: string; val: React.ReactNode; a: number; col?: string }> = ({ label, val, a, col = C.bone }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: 1100, borderBottom: '2px solid #2A2F3C', padding: '14px 0', opacity: a, transform: `translateY(${mix(30, 0, a)}px)` }}>
    <div style={{ fontFamily: F.ui, fontSize: 40, color: C.mute }}>{label}</div>
    <div style={{ fontFamily: F.bebas, fontSize: 110, color: col, lineHeight: 0.9 }}>{val}</div>
  </div>
);
const M3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tTh = cue('thousand', t0), t10 = cue('10', t0), t90 = cue('90', t0), tF = cue('february', t0), t20 = cue('20', t0);
  const swap = p(t20 - 0.1, 0.35);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 10 }}>
        <Kicker color={C.yt} style={{ opacity: p(t0, 0.3), marginBottom: 20 }}>YouTube Partner Program · Shorts path</Kicker>
        <Bar label="subscribers" val="1,000" a={p(tTh - 0.1, 0.35)} />
        <Bar label={`Shorts views in 90 days${swap > 0.5 ? ' · new channels' : ''}`} col={swap > 0.5 ? C.crimson : C.bone} a={p(t10 - 0.1, 0.35)} val={
          <span style={{ position: 'relative' }}>
            {swap > 0.5 ? '20M' : '10M'}
          </span>} />
        <div style={{ marginTop: 30, fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: '#000', background: C.amber, padding: '10px 24px', opacity: p(tF - 0.1, 0.3), transform: `rotate(-2deg) scale(${mix(1.3, 1, p(tF - 0.1, 0.3))})` }}>FROM FEB 1, 2027</div>
      </AbsoluteFill>
      <Source text="YouTube Help · YPP eligibility; Feb 2027 change via Search Engine Journal" t={0.4} />
    </Shell>
  );
};
const M4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tM = cue('memberships.', t0), tL = cue('launch', t0), tPay = cue('payment.', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#1B1430" glow={[40, 50]} />
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 160, gap: 50 }}>
        <Num n="02" title="MEMBERSHIPS" a={p(tM - 0.3, 0.4)} col={C.cyan} />
        <div style={{ position: 'relative', alignSelf: 'flex-start', marginLeft: 150, opacity: p(tL - 0.1, 0.3) }}>
          <Img src={staticFile('md/blog_header.jpg')} style={{ width: 820, borderRadius: 12, opacity: 0.85 }} />
          <div style={{ position: 'absolute', right: -40, bottom: -30, fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: '#fff', background: C.crimson, padding: '10px 20px', transform: 'rotate(-3deg)', opacity: p(tPay - 0.4, 0.3) }}>payment: not mentioned</div>
        </div>
      </AbsoluteFill>
      <Source text="Shorts series launch post · blog.youtube, Sep 23 2026" t={tL - t0} />
    </Shell>
  );
};
const M5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tG = cue('give', t0), tF = cue('free', t0), tR = cue('rest', t0), tB = cue('behind', t0);
  const eps = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <Shell lb={1}>
      <Stage tint="#1B1430" glow={[50, 40]} />
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, textAlign: 'center', opacity: f < at(tG - 0.3) ? 0 : 1 }}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: C.cyan, letterSpacing: 3 }}>KURT WILMS, YOUTUBE · AS REPORTED BY BUSINESS INSIDER</div>
      </div>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 26, opacity: 1 - ramp(f, at(tG) - 8, 8) }}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: C.cyan, letterSpacing: 4, opacity: p(cue('kurt', t0) - 0.1, 0.3) }}>THE QUESTION: HOW DOES A SERIES GET PAID?</div>
        <div style={{ fontFamily: F.bebas, fontSize: 170, color: C.bone, lineHeight: 0.9, opacity: p(cue('kurt', t0) - 0.1, 0.35), transform: `scale(${mix(1.1, 1, p(cue('kurt', t0) - 0.1, 0.5))})` }}>KURT WILMS</div>
        <div style={{ fontFamily: F.ui, fontSize: 40, color: C.mute, opacity: p(cue('kurt', t0) + 0.3, 0.3) }}>YouTube · Shorts series launch</div>
        <div style={{ marginTop: 20, fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: '#000', background: C.amber, padding: '10px 24px', opacity: p(cue('business', t0) - 0.1, 0.3) }}>AS REPORTED BY BUSINESS INSIDER</div>
        <div style={{ fontFamily: F.serifI, fontSize: 64, color: C.bone, opacity: p(cue('simple.', t0) - 0.1, 0.3) }}>His answer was simple.</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 22, paddingTop: 40 }}>
        {eps.map((n, i) => {
          const a = p(tG + i * 0.08, 0.3, EASE.overshoot);
          const locked = i >= 3 && f >= at(tB - 0.2 + (i - 3) * 0.08);
          return (
            <div key={n} style={{ width: 170, height: 300, borderRadius: 14, overflow: 'hidden', position: 'relative', opacity: a, transform: `translateY(${mix(40, 0, a)}px)`, border: `3px solid ${i < 3 ? C.green : locked ? C.cyan : '#2A2F3C'}` }}>
              <Cover src={`md/ep_s${(i % 8) + 1}.jpg`} style={{ filter: locked ? 'brightness(.25)' : 'none' }} />
              <div style={{ position: 'absolute', top: 8, left: 8, fontFamily: F.bebas, fontSize: 30, color: '#fff', background: '#000a', padding: '0 8px', borderRadius: 4 }}>EP {n}</div>
              {locked ? <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70 }}>🔒</div> : null}
            </div>
          );
        })}
      </AbsoluteFill>
      <div style={{ position: 'absolute', bottom: 215, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 260, fontFamily: F.bebas, fontSize: 70 }}>
        <span style={{ color: C.green, opacity: p(tF - 0.1, 0.3) }}>A FEW FREE</span>
        <span style={{ color: C.cyan, opacity: p(tR - 0.1, 0.3) }}>THE REST · MEMBERS ONLY</span>
      </div>
      <Source text="Business Insider via Vertical Drama TV, Sep 28 2026 · frames: Wrong Number ep. 1" t={0.4} />
    </Shell>
  );
};
const M6: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const t500 = cue('500', t0), t3 = cue('3', t0), tBar = cue('bar', t0), tApp = cue('app', t0), tT = cue('treadmill.', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#0E2B31" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 10, opacity: 1 - ramp(f, at(tApp - 0.3), 8) }}>
        <Kicker color={C.cyan} style={{ opacity: p(t0, 0.3), marginBottom: 20 }}>memberships start much earlier</Kicker>
        <Bar label="subscribers" val="500" col={C.cyan} a={p(t500 - 0.1, 0.35)} />
        <Bar label="Shorts views in 90 days" val="3M" col={C.cyan} a={p(t3 - 0.1, 0.35)} />
        <div style={{ marginTop: 30, fontFamily: F.mono, fontWeight: 700, fontSize: 32, color: C.green, border: `3px solid ${C.green}`, padding: '10px 24px', opacity: p(tBar - 0.1, 0.3) }}>NOT GOING UP IN FEBRUARY</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: p(tApp - 0.2, 0.3) }}>
        <div style={{ fontFamily: F.bebas, fontSize: 140, color: C.bone }}>THE APP MODEL</div>
        <div style={{ position: 'relative', fontFamily: F.bebas, fontSize: 110, color: C.mute }}>WITHOUT THE AD TREADMILL<Slash p={p(tT, 0.3)} thick={12} angle={-3} color={C.green} /></div>
      </AbsoluteFill>
      <Source text="support.google.com/youtube/answer/13429240 · also 3 uploads in 90 days" t={0.4} />
    </Shell>
  );
};
const M7: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tK = cue('know.', t0), tD = cue('doors.', t0), tSe = cue('seasons.', t0), tSp = cue('spinoffs.', t0), tSo = cue('sponsors.', t0);
  const chips = [['MORE SEASONS', tSe], ['SPINOFFS', tSp], ['SPONSORS', tSo]] as const;
  return (
    <Shell lb={1}>
      <Stage tint="#160F08" glow={[30, 50]} />
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 160, gap: 40 }}>
        <Num n="03" title="THE STORY ITSELF" a={p(t0 + 0.4, 0.4)} col={C.crimson} />
        <div style={{ display: 'flex', gap: 30, marginLeft: 150 }}>
          {chips.map(([l, t], i) => <div key={i} style={{ fontFamily: F.bebas, fontSize: 64, color: C.bone, background: '#1B1F2A', padding: '10px 30px', borderRadius: 12, borderLeft: `6px solid ${C.amber}`, opacity: p(t - 0.15, 0.3, EASE.overshoot), transform: `scale(${mix(0.8, 1, p(t - 0.15, 0.3, EASE.overshoot))})` }}>{l}</div>)}
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', right: 190, top: 190, opacity: p(cue('maya', t0) - 0.2, 0.4) }}>
        <Phone w={250}><Cover src="md/ep_s3.jpg" /></Phone>
        <div style={{ position: 'absolute', left: -30, right: -30, bottom: -60, textAlign: 'center', fontFamily: F.serifI, fontSize: 44, color: C.amber, opacity: p(tK - 0.2, 0.3) }}>a character people know</div>
      </div>
    </Shell>
  );
};
const M8: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tA = cue('anyone', t0), tG = cue('guessing.', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30 }}>
        <div style={{ position: 'relative', fontFamily: F.bebas, fontSize: 200, color: C.mute, opacity: p(t0 + 0.2, 0.3) }}>$ ??? / MONTH<Slash p={p(cue('numbers', t0), 0.3)} thick={18} angle={-6} /></div>
        <div style={{ fontFamily: F.serifI, fontSize: 70, color: C.bone, opacity: p(tA - 0.1, 0.3) }}>Anyone who promises a number <span style={{ color: C.amber, opacity: p(tG - 0.1, 0.3) }}>is guessing.</span></div>
      </AbsoluteFill>
    </Shell>
  );
};

// ───────────────── MISSING
const X1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tW = cue('why', t0), tB = cue('binge', t0), tQ = cue('quit', t0), t10 = cue('10', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#1A0B12" glow={[50, 50]} />
      <Kicker color={C.amber} style={{ position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center', opacity: p(t0 + 0.3, 0.3) }}>the thing I promised at the start</Kicker>
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 120, paddingTop: 110 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, opacity: p(tB - 0.2, 0.3) }}>
          <Phone w={250}><Cover src="md/reelshort_ss1.jpg" /></Phone>
          <div style={{ fontFamily: F.bebas, fontSize: 80, color: C.green }}>BINGE</div>
        </div>
        <div style={{ fontFamily: F.bebas, fontSize: 120, color: C.bone, opacity: p(tW - 0.1, 0.3) }}>WHY?</div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, opacity: p(tQ - 0.2, 0.3) }}>
          <Phone w={250} style={{ filter: f >= at(t10) ? 'grayscale(1) brightness(.5)' : 'none' }}><Cover src="md/dramabox_ss1.jpg" /></Phone>
          <div style={{ fontFamily: F.bebas, fontSize: 80, color: C.crimson }}>QUIT {f >= at(t10 - 0.1) ? 'AT 0:10' : ''}</div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};
const X2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const t93 = cue('93%', t0), t60 = cue('60', t0), tL = cue('leave.', t0);
  const icons = ['reelshort_icon.jpg', 'dramabox_icon.jpg'];
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 50]} />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 150 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: p(t0 + 0.2, 0.3) }}>
          <div style={{ display: 'flex', gap: 24 }}>{icons.map((s) => <Img key={s} src={staticFile(`md/${s}`)} style={{ width: 130, height: 130, borderRadius: 28 }} />)}</div>
          <Counter t0={t0} to={93} tA={t93 - 0.4} tB={t93 + 0.3} prefix="+" suffix="%" style={{ fontFamily: F.bebas, fontSize: 230, color: C.cyan, lineHeight: 0.85 }} />
          <div style={{ fontFamily: F.mono, fontSize: 28, color: C.mute }}>USERS</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: p(t60 - 0.2, 0.3) }}>
          <div style={{ fontFamily: F.bebas, fontSize: 300, color: C.crimson, lineHeight: 0.85, transform: `scale(${mix(1.3, 1, p(t60 - 0.2, 0.3))})` }}>≈60%</div>
          <div style={{ fontFamily: F.bebas, fontSize: 90, color: C.bone, opacity: p(tL - 0.1, 0.2) }}>LEAVE</div>
        </div>
      </AbsoluteFill>
      <Source text="Sensor Tower, US short drama apps · via PPC Land, Nov 25 2026" t={0.4} />
    </Shell>
  );
};
const X3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tC = cue('cheap.', t0), tG = cue('guess', t0), tN = cue('next.', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#1A0B12" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30 }}>
        <div style={{ position: 'relative', fontFamily: F.bebas, fontSize: 120, color: C.mute, opacity: p(t0 + 0.3, 0.3) }}>"THE ANIMATION IS CHEAP"<Slash p={p(tC + 0.1, 0.3)} thick={14} angle={-4} /></div>
        <div style={{ fontFamily: F.bebas, fontSize: 150, color: C.bone, opacity: p(tG - 0.4, 0.3), transform: `scale(${mix(1.15, 1, p(tG - 0.4, 0.4))})` }}>THEY CAN <span style={{ color: C.crimson }}>GUESS</span> WHAT'S NEXT</div>
      </AbsoluteFill>
    </Shell>
  );
};
const X4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tD = cue('definition,', t0), tS = cue('guess.', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 50]} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: C.amber, letterSpacing: 4, opacity: p(t0 + 0.2, 0.3) }}>TEMPLATE (n.)</div>
        <div style={{ fontFamily: F.serifI, fontSize: 96, color: C.bone, opacity: p(tD - 0.2, 0.4) }}>something you can <span style={{ color: C.crimson }}>guess.</span></div>
      </AbsoluteFill>
    </Shell>
  );
};
const X5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tD = cue('draw', t0), tV = cue('voice.', t0), t100 = cue('100', t0);
  const rows = [['DRAW MAYA', tD, 'ep_s1.jpg'], ['GIVE HER A VOICE', tV, 'ep_s2.jpg'], ['RENDER 100 EPISODES', t100, 'ep_s5.jpg']] as const;
  return (
    <Shell lb={1}>
      <Stage tint="#0E2B31" glow={[50, 50]} />
      <div style={{ position: 'absolute', top: 165, left: 0, right: 0, textAlign: 'center', fontFamily: F.bebas, fontSize: 80, color: C.cyan, opacity: p(t0, 0.3) }}>AI CAN…</div>
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 60, paddingTop: 60 }}>
        {rows.map(([l, t, s], i) => {
          const a = p(t - 0.15, 0.35, EASE.overshoot);
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: a, transform: `translateY(${mix(40, 0, a)}px)` }}>
              <div style={{ width: 300, height: 400, borderRadius: 16, overflow: 'hidden', border: `4px solid ${C.cyan}`, position: 'relative' }}>
                {i === 2 ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, padding: 6, background: '#0D1017', height: '100%' }}>
                    {Array.from({ length: 20 }, (_, k) => <div key={k} style={{ background: '#1B1F2A', borderRadius: 4, overflow: 'hidden', opacity: f >= at(t) + k * 0.6 ? 1 : 0.15 }}><Cover src={`md/ep_s${(k % 8) + 1}.jpg`} /></div>)}
                  </div>
                ) : <Cover src={`md/${s}`} />}
              </div>
              <div style={{ fontFamily: F.bebas, fontSize: 56, color: C.bone }}>{l} <span style={{ color: C.green }}>✓</span></div>
            </div>
          );
        })}
      </AbsoluteFill>
    </Shell>
  );
};
const X6: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tC = cue("can't", t0), tW = cue("who's", t0), tDo = cue('door.', t0), tY = cue('yours.', t0);
  const knock = ramp(f, at(tDo - 0.05), 10);
  return (
    <Shell lb={mix(1, 1.25, p(tY - 0.2, 1.0, EASE.smooth))} vig={0.9}>
      <Stage tint="#0B1626" glow={[50, 55]} base="#020203" />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: `scale(${mix(1, 1.12, ramp(f, 0, (t1 - t0) * FPS, EASE.linear))})` }}><Door knock={knock} light={mix(0.4, 1, p(tW, 0.6))} w={440} /></div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', top: 175, left: 0, right: 0, textAlign: 'center', fontFamily: F.bebas, fontSize: 84, color: C.bone, opacity: p(tC - 0.1, 0.3) * (1 - p(tY - 0.3, 0.2)) }}>BUT IT CAN'T DECIDE <span style={{ color: C.crimson }}>WHO'S AT THAT DOOR</span></div>
      <div style={{ position: 'absolute', bottom: 175, left: 0, right: 0, textAlign: 'center', fontFamily: F.serifI, fontSize: 110, color: C.amber, opacity: p(tY - 0.05, 0.4) }}>That's yours.</div>
    </Shell>
  );
};

// ───────────────── RECAP
const RC1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const cs = [cue('viewers', t0), cue('season', t0), cue("don't", t0), cue('write', t0), cue('lock', t0), cue('let', t0)];
  const items: [string, string, number][] = [
    ['THE VIEWERS ARE ON YOUTUBE', C.cyan, cs[0]], ['SHORTS SERIES = A SEASON TO BINGE', C.cyan, cs[1]], ["DON'T TEMPLATE IT", C.crimson, cs[2]],
    ['ONE REAL QUESTION PER EPISODE', C.amber, cs[3]], ['LOCK YOUR CHARACTERS', C.amber, cs[4]], ['LET THE KIT DO THE DRAWING', C.green, cs[5]],
  ];
  return (
    <Shell lb={1}>
      <Stage tint="#111827" glow={[50, 50]} />
      <Kicker color={C.mute} style={{ position: 'absolute', top: 160, left: 160, opacity: p(t0, 0.3) }}>the whole thing</Kicker>
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 160, gap: 12, paddingTop: 40 }}>
        {items.map(([l, col, t], i) => {
          const a = p(t - 0.15, 0.35);
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 26, opacity: a, transform: `translateX(${mix(-50, 0, a)}px)` }}>
              <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: col, width: 60 }}>0{i + 1}</div>
              <div style={{ fontFamily: F.bebas, fontSize: 92, color: C.bone, lineHeight: 1 }}>{l}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    </Shell>
  );
};
const RC2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tD = cue('description.', t0);
  return (
    <Shell lb={1}>
      <Stage tint="#1B1430" glow={[50, 50]} />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 90 }}>
        <div style={{ width: 640, height: 600, background: '#F5F1EA', borderRadius: 18, padding: '30px 36px', transform: `rotate(-2deg) translateY(${mix(50, 0, p(t0, 0.5))}px)`, boxShadow: '0 40px 100px rgba(0,0,0,.6)', fontFamily: F.mono, fontSize: 22, color: '#1E1B18', lineHeight: 1.55 }}>
          <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 34 }}>SERIES BIBLE PROMPT</div>
          <div style={{ marginTop: 16 }}>Write a one-page series bible for a vertical micro-drama…</div>
          <div>· logline + the rule</div><div>· locked characters</div><div>· cliffhangers for episodes 1–5</div>
          <div>· every episode answers one question and asks a new one</div>
          <div style={{ color: C.blood }}>· cut anything that sounds like a thousand other dramas</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 20 }}>
          <div style={{ fontFamily: F.bebas, fontSize: 120, color: C.bone, lineHeight: 0.9, opacity: p(t0 + 0.3, 0.3) }}>FREE PROMPT</div>
          <div style={{ fontFamily: F.bebas, fontSize: 80, color: '#000', background: C.amber, padding: '4px 26px', opacity: p(tD - 0.4, 0.3), transform: `scale(${mix(1.2, 1, p(tD - 0.4, 0.3))})` }}>↓ IN THE DESCRIPTION</div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};
const RC3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { f, at, p } = useShot(t0);
  const tC = cue('camera', t0), tS = cue('story', t0), tY = cue('yours.', t0);
  const end = ramp(f, at(tY + 1.0), 30, EASE.smooth);
  return (
    <Shell lb={mix(1, 2, end)} vig={0.9}>
      <Stage tint="#0B1626" glow={[50, 50]} base="#020203" />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 0.35 }}>
        <Door knock={0} light={0.6} w={420} />
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontFamily: F.bebas, fontSize: 130, color: C.mute, opacity: p(t0, 0.3) }}>AI IS THE <span style={{ color: C.cyan }}>CAMERA CREW</span></div>
        <div style={{ fontFamily: F.bebas, fontSize: 150, color: C.bone, opacity: p(tS - 0.2, 0.4) }}>THE STORY IS <span style={{ color: C.amber }}>{p(tY - 0.1, 0.2) > 0 ? 'YOURS' : '…'}</span></div>
      </AbsoluteFill>
    </Shell>
  );
};

const T = (w: string, after = 0) => cue(w, after);
export const P4_START = 312.71, P4_END = 433.0;
export const P4_SHOTS: [number, React.FC<ShotP>][] = [
  [312.71, M1], [T('one,', 315), M2], [T('to', 320.3), M3], [T('two,', 331.5), M4], [T('but', 336.2), M5], [T('and', 347.5), M6],
  [T('three,', 360), M7], [T('i', 371.2), M8],
  [T('so,', 375.6), X1], [T('look', 382), X2], [T('people', 388.7), X3], [T('and', 394.7), X4], [T('ai', 398.7), X5], [T('but', 404.5), X6],
  [T('so', 409.2), RC1], [T('the', 421.9), RC2], [T('ai', 425.7), RC3],
];
export const MDP4: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <FontFaces />
    {P4_SHOTS.map(([t, Comp], i) => {
      const t1 = i + 1 < P4_SHOTS.length ? P4_SHOTS[i + 1][0] : P4_END;
      const from = Math.round((t - P4_START) * FPS), dur = Math.round((t1 - P4_START) * FPS) - from;
      return <Sequence key={i} from={from} durationInFrames={dur}><Comp t0={t} t1={t1} /></Sequence>;
    })}
  </AbsoluteFill>
);
