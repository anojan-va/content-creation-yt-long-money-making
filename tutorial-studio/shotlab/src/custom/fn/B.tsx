// Video 6 shots, part B: niches 1-4
import React from 'react';
import { C, F, NICHE, Table, Say, Big, Mono, Fade, Count, Chip, Score, Bars, Thumb, Policy, Strike, Hazard, NicheCard, Q, Clip, useShot, mix, EASE, hash, fmt } from './fn';
import type { ShotP } from './fn';
import { StatShot } from './A';

// the deal: a niche card flies in and flips; questions/notes beside it
const Deal: React.FC<{ t0: number; i: number; card?: React.ReactNode; side?: React.ReactNode }> = ({ t0, i, card, side }) => (
  <Table light={`${NICHE[i].col}22`}>
    <NicheCard i={i} x={170} y={110} at={t0 + 0.05} t0={t0}>{card}</NicheCard>
    <div style={{ position: 'absolute', left: 960, top: 150, width: 860 }}>{side}</div>
  </Table>
);
// ── N1 business case studies
export const A1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tS = w('surprised'), tW = w('why'), tH = w('how');
  return <Deal t0={t0} i={0}
    card={<><Mono size={22} col={C.dim}>the question</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, lineHeight: 1.1, marginTop: 10 }}>Why did this brand fail?</div>
      <Mono size={22} col={C.dim} style={{ marginTop: 60 }}>what you add</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, marginTop: 10 }}>A verdict</div></>}
    side={<>
      <Chip at={tS - 0.2} t0={t0} col={C.card} fg={C.ink}>the one that surprised me</Chip>
      <div style={{ marginTop: 80 }}><Q text="Why did this brand fail?" at={tW - 0.2} t0={t0} size={56} bg={NICHE[0].col} /></div>
      <div style={{ marginTop: 40 }}><Q text="How did that one quietly win?" at={tH - 0.2} t0={t0} size={56} /></div>
    </>} />;
};
export const A2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tG = w('got'), tN = w('normal');
  return <StatShot t0={t0} id="GtTRsJT2Aq8" channel="GrowGullak" title="the Woodland story" note="27,214 views in about a day · checked 24 Dec 2026"
    a={27214} b={1430} atA={tG - 0.1} atB={tN} score="19×" atS={tN + 1.2} lb="their normal video"
    head={<Say text="A small channel posted a story about Woodland," t0={t0} size={46} hot={['woodland']} />} />;
};
export const A3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tP = w('passed');
  return (
    <Table>
      <Thumb id="3vLBW3xuv-k" x={960 - 520} y={110} w={1040} at={t0} t0={t0} channel="Think Wings" title="How Ambani… Parle-G" note="754,745 views in 3.1 days · checked 24 Dec 2026" />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: F.disp, fontWeight: 900, fontSize: 130, color: C.lime, letterSpacing: -4 }}>
        <Fade at={tP - 0.2} t0={t0} style={{ display: 'inline-block' }}><Count to={754745} at={tP - 0.1} t0={t0} dur={1.4} /><span style={{ fontSize: 50, color: C.white, letterSpacing: 0 }}> in 3 days</span></Fade>
      </div>
      <div style={{ position: 'absolute', left: 90, top: 60 }}><Chip at={t0 + 0.2} t0={t0} col={C.table2} fg={C.white} size={24}>same niche</Chip></div>
    </Table>
  );
};
export const A4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tV = w('verdict'), tA = w('annual'), tN = w('news'), tR = w('anyone');
  const k = p(tV - 0.15, 0.3, EASE.out);
  return (
    <Table>
      <div style={{ position: 'absolute', left: 140, top: 120 }}><Say text="What do you add here?" t0={t0} size={64} col={C.mute} /></div>
      <div style={{ position: 'absolute', left: 130, top: 250, fontFamily: F.disp, fontWeight: 900, fontSize: 260, letterSpacing: -10, wordSpacing: 40, color: C.ink, background: NICHE[0].col, padding: '0 40px', borderRadius: 30, opacity: k, transform: `scale(${mix(1.3, 1, k)}) rotate(${mix(4, -2, k)}deg)` }}>A verdict.</div>
      <div style={{ position: 'absolute', left: 140, top: 700, display: 'flex', gap: 24, alignItems: 'center' }}>
        <Chip at={tA - 0.2} t0={t0} col={C.table2} fg={C.white}>annual reports</Chip>
        <Chip at={tN - 0.2} t0={t0} col={C.table2} fg={C.white}>news</Chip>
        <Fade at={tR - 0.2} t0={t0}><Mono size={30} col={C.mute}>← anyone can read those</Mono></Fade>
      </div>
    </Table>
  );
};
export const A5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tY = w('yours');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 200, top: 200, width: 1520, background: C.card, borderRadius: 34, padding: '70px 80px', boxSizing: 'border-box', transform: 'rotate(-1.2deg)', boxShadow: '0 40px 80px rgba(0,0,0,.5)' }}>
        <div style={{ position: 'absolute', left: 50, top: -40, fontFamily: F.disp, fontWeight: 900, fontSize: 200, color: NICHE[0].col, lineHeight: 1 }}>“</div>
        <Say text="But this is the mistake they made, and here's what I'd have done" t0={t0} size={68} col={C.ink} weight={700} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center' }}>
        <Big at={tY - 0.25} t0={t0} size={120} col={C.lime}>is yours.</Big>
      </div>
    </Table>
  );
};
export const A6: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tF = w('filings'), tC = w('charts'), tO = w('opinion'), tY = w('you', tO);
  const bars = [0.42, 0.58, 0.5, 0.74, 0.66, 0.9];
  return (
    <Table>
      <div style={{ position: 'absolute', left: 110, top: 140, width: 820, height: 760, borderRadius: 30, background: C.table2, border: '2px solid rgba(255,255,255,.1)', padding: 50, boxSizing: 'border-box' }}>
        <Chip at={t0} t0={t0} col={C.sky}>CLAUDE</Chip>
        <Fade at={tF - 0.2} t0={t0} style={{ marginTop: 30 }}><Mono size={28} col={C.white}>reads the filings</Mono></Fade>
        <div style={{ position: 'absolute', left: 60, bottom: 60, display: 'flex', gap: 26, alignItems: 'flex-end', height: 380 }}>
          {bars.map((b, i) => <div key={i} style={{ width: 86, height: 380 * b * p(tC - 0.3 + i * 0.07, 0.5, EASE.out), background: C.sky, borderRadius: 10 }} />)}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 990, top: 140, width: 820, height: 760, borderRadius: 30, background: C.card, padding: 50, boxSizing: 'border-box', opacity: p(tO - 0.3, 0.4), transform: `translateY(${(1 - p(tO - 0.3, 0.4)) * 60}px)` }}>
        <Chip at={tO - 0.3} t0={t0} col={C.ink} fg={C.lime}>YOU</Chip>
        <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: 120, color: C.ink, marginTop: 120, letterSpacing: -5, lineHeight: 1 }}>the<br />opinion</div>
      </div>
      <div style={{ position: 'absolute', left: 110, top: 50 }}><Say text="Claude can dig through the filings and build the charts." t0={t0} size={42} /></div>
    </Table>
  );
};
// ── N2 history mysteries in 3D
export const B1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return <Deal t0={t0} i={1}
    card={<><Mono size={22} col={C.dim}>the question</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, lineHeight: 1.1, marginTop: 10 }}>What really happened?</div>
      <Mono size={22} col={C.dim} style={{ marginTop: 60 }}>what you add</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, marginTop: 10, lineHeight: 1.1 }}>A scene that tests it</div></>}
    side={<div style={{ marginTop: 120 }}><Say text="Number two is the Bonnie and Clyde video." t0={t0} size={74} hot={['bonnie', 'clyde']} hotCol={NICHE[1].col} /></div>} />;
};
export const B2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tU = w('usual'), tD = w('did');
  return <StatShot t0={t0} flip id="kXVRxxtV9l8" channel="RED STEP" title="…Bonnie and Clyde? 3D Analysis" note="checked 24 Dec 2026"
    a={203651} b={808} atA={tD} atB={tU} score="252×" atS={w('days') - 0.1} la="this one, in 4 days" lb="their usual video"
    head={<Say text="made a 3D analysis of what actually happened to them." t0={t0} from={w('made') - 0.1} size={46} hot={['3D']} />} />;
};
export const B3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tS = w('slideshow'), tA = w('argument');
  const ka = p(tA - 0.3, 0.5);
  return (
    <Table>
      <div style={{ position: 'absolute', left: 120, top: 200, width: 760 }}>
        <Fade at={tS - 0.3} t0={t0}>
          <div style={{ position: 'relative', width: 760, height: 430 }}>
            {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: i * 40, top: i * 30, width: 640, height: 360, borderRadius: 16, background: '#3a3f46', border: '10px solid #e8e2d4', boxSizing: 'border-box', transform: `rotate(${(i - 1) * 4}deg)` }}>
              <div style={{ position: 'absolute', inset: 30, background: 'linear-gradient(160deg,#6b6157,#40382f)', filter: 'grayscale(1)' }} /></div>)}
            <Strike at={tS + 0.6} t0={t0} w={14} />
          </div>
          <Mono size={30} col={C.mute} style={{ marginTop: 40 }}>a history slideshow</Mono>
        </Fade>
      </div>
      <div style={{ position: 'absolute', left: 1020, top: 200, width: 800, opacity: ka, transform: `translateX(${(1 - ka) * 80}px)` }}>
        <svg width={780} height={430} viewBox="0 0 780 430">
          <rect x="0" y="0" width="780" height="430" rx="20" fill="#1F2A2E" />
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 70} y1="0" x2={i * 70 - 200} y2="430" stroke="rgba(127,199,255,.15)" />)}
          <polygon points="80,330 700,330 600,180 180,180" fill="#2C3A3F" stroke={NICHE[1].col} strokeWidth="3" />
          <rect x="330" y="230" width="120" height="56" rx="10" fill={NICHE[1].col} />
          <polygon points="140,140 330,250 330,270" fill="rgba(200,245,66,.35)" />
          <circle cx="140" cy="140" r="12" fill={C.lime} />
        </svg>
        <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 62, color: C.lime, marginTop: 30, letterSpacing: -1 }}>a 3D scene = an argument</div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 70 }}><Say text="Why does that work when a history slideshow doesn't?" t0={t0} size={48} /></div>
    </Table>
  );
};
// B4: where was the car / who could see what — schematic road with sightline cones
export const B4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const tC = w('car'), tW = w('who'), tT = w('testing');
  const car = p(tC - 0.3, 1.2, EASE.inOut);
  const cone = p(tW - 0.1, 0.6, EASE.out);
  const cx = mix(260, 980, car);
  return (
    <Table>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <path d="M0,700 C500,640 900,780 1920,640" stroke="#39434A" strokeWidth="170" fill="none" />
        <path d="M0,700 C500,640 900,780 1920,640" stroke="rgba(255,255,255,.35)" strokeWidth="5" strokeDasharray="40 36" fill="none" />
        {[[480, 420], [1300, 440], [1560, 900], [300, 940]].map(([x, y], i) => <rect key={i} x={x} y={y} width="150" height="110" rx="10" fill="#262C32" stroke="rgba(255,255,255,.12)" />)}
        <g transform={`translate(${cx},${700 + Math.sin(car * 3) * 20})`}><rect x="-70" y="-34" width="140" height="68" rx="14" fill={NICHE[1].col} /><rect x="-30" y="-26" width="50" height="52" rx="6" fill="#1b1f24" /></g>
        <polygon points={`1375,495 ${cx - 40},${660} ${cx + 60},${760}`} fill={`rgba(200,245,66,${0.3 * cone})`} />
        <circle cx="1375" cy="495" r={16 * cone} fill={C.lime} />
        <polygon points={`555,475 ${cx - 60},${740} ${cx + 30},${640}`} fill={`rgba(127,199,255,${0.25 * cone})`} />
        <circle cx="555" cy="475" r={14 * cone} fill={C.sky} />
      </svg>
      <div style={{ position: 'absolute', left: 110, top: 90 }}><Q text="Where was the car?" at={w('where') - 0.2} t0={t0} size={58} bg={NICHE[1].col} /></div>
      <div style={{ position: 'absolute', left: 110, top: 215 }}><Q text="Who could see what?" at={tW - 0.2} t0={t0} size={58} /></div>
      <div style={{ position: 'absolute', left: 110, top: 860 }}><Say text="You're not showing history, you're testing it." t0={t0} from={tT - 1.8} size={60} hot={['testing']} /></div>
    </Table>
  );
};
// B5: no Blender needed: our What If studio (Three.js)
export const B5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tB = w('blender'), tS = w('studio'), tSt = w('street'), tCa = w('car'), tCm = w('camera'), tSc = w('script');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 110, top: 130 }}>
        <div style={{ position: 'relative', display: 'inline-block' }}><Big at={tB - 0.3} t0={t0} size={84} col={C.mute}>Blender</Big><Strike at={tB + 0.3} t0={t0} /></div>
        <div style={{ marginTop: 50 }}><Say text="The same 3JS studio we used for the what -if shorts" t0={t0} from={tS - 0.8} size={56} hot={['3JS', 'studio']} style={{ width: 1000 }} /></div>
        <div style={{ display: 'flex', gap: 22, marginTop: 70 }}>
          <Chip at={tSt - 0.1} t0={t0} col={NICHE[1].col} size={34}>a street</Chip>
          <Chip at={tCa - 0.1} t0={t0} col={NICHE[1].col} size={34}>a car</Chip>
          <Chip at={tCm - 0.1} t0={t0} col={NICHE[1].col} size={34}>a camera</Chip>
        </div>
        <Fade at={tSc - 0.5} t0={t0} style={{ marginTop: 40 }}><Mono size={30} col={C.lime}>→ moved from a script</Mono></Fade>
      </div>
      <Clip src="reel.mp4" x={1300} y={70} w={480} h={853} from={1} at={tS - 0.6} t0={t0} label="our What If 3D studio (Three.js)" rot={2} />
    </Table>
  );
};
// ── N3 rule-based horror
export const C1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tG = w('gore');
  return (
    <Table light={`${NICHE[2].col}22`}>
      <NicheCard i={2} x={170} y={110} at={t0 + 0.05} t0={t0}>
        <Mono size={22} col={C.dim}>the question</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, lineHeight: 1.1, marginTop: 10 }}>What if you break rule 4?</div>
        <Mono size={22} col={C.dim} style={{ marginTop: 60 }}>what you add</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, marginTop: 10, lineHeight: 1.1 }}>A new world each time</div>
      </NicheCard>
      <div style={{ position: 'absolute', left: 960, top: 200, width: 860 }}><Say text="Number three needs a warning first. Horror is huge," t0={t0} size={64} hot={['warning', 'huge,']} hotCol={NICHE[2].col} /></div>
      <Hazard text="gore can limit ads" at={tG - 0.2} t0={t0} y={600} size={40} left={900} />
    </Table>
  );
};
export const C2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tA = w('advertiser'), tC = w('clearly');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 110, top: 120 }}><Chip at={t0} t0={t0} col={C.card} fg={C.ink}>YouTube advertiser-friendly guidelines</Chip></div>
      <Policy src="policy_afg.png" x={260} y={250} w={1400} iw={1320} ih={604} at={t0 + 0.1} t0={t0}
        hl={[{ x: 55, y: 142, w: 1150, h: 46, at: tA }, { x: 55, y: 190, w: 780, h: 46, at: tA + 0.5 }]} caption="support.google.com/youtube/answer/6162278 · captured 24 Dec 2026" />
    </Table>
  );
};
export const C3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tO = w('over'), tT = w('times');
  return <StatShot t0={t0} id="7JED6hV7Hb8" channel="Rulebounde" title="Grandma Left Me 6 Rules for Christmas Eve…" note="checked 24 Dec 2026"
    a={574821} b={11140} atA={tO - 0.1} atB={tT - 0.5} score="51×" atS={tT - 0.2} la="in under 5 days" lb="their normal video"
    head={<Say text="Now the example." t0={t0} size={56} />} />;
};
const RULES = ['Never answer the door after midnight.', 'The hallway has 12 doors. Count them.', 'If the radio says your name, turn it off.', 'Do not look at the window in room 4.', 'Lights out at 10. All of them.', 'If someone knocks twice, wait.'];
export const C4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tL = w('list'), tB = w('breaks');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 110, top: 100, width: 560 }}><Say text="the trick is the format." t0={t0} size={70} hot={['format.']} hotCol={NICHE[2].col} /></div>
      <div style={{ position: 'absolute', left: 760, top: 90, width: 1040, background: C.card, borderRadius: 26, padding: '40px 56px', boxSizing: 'border-box', transform: 'rotate(1.5deg)', boxShadow: '0 40px 80px rgba(0,0,0,.5)' }}>
        <Mono size={24} col={C.dim}>RULES · example list written for this video</Mono>
        {RULES.map((r, i) => {
          const k = p(tL - 0.3 + i * 0.28, 0.35);
          return (
            <div key={i} style={{ position: 'relative', display: 'flex', gap: 22, marginTop: 24, opacity: k, transform: `translateX(${(1 - k) * 30}px)` }}>
              <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: 40, color: NICHE[2].col, width: 50 }}>{i + 1}</div>
              <div style={{ position: 'relative', fontFamily: F.disp, fontWeight: 600, fontSize: 38, color: C.ink, letterSpacing: -0.5 }}>{r}{i === 3 && <Strike at={tB - 0.1} t0={t0} col={NICHE[2].col} />}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 110, top: 520, width: 560 }}><Fade at={tB - 0.6} t0={t0}><div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 52, color: C.white, lineHeight: 1.15 }}>the story = what happens when someone <span style={{ color: NICHE[2].col }}>breaks one</span></div></Fade></div>
    </Table>
  );
};
export const C5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tBl = w('blood');
  return (
    <Table>
      <Clip src="knock.mp4" x={110} y={170} w={1100} h={619} from={14} at={t0} t0={t0} label="our horror studio · The Second Knock" />
      <div style={{ position: 'absolute', left: 1290, top: 200, width: 540 }}>
        <Say text="The fear lives in what you don't show," t0={t0} size={60} hot={["don't", 'show,']} hotCol={NICHE[2].col} />
        <Big at={tBl - 0.3} t0={t0} size={64} col={C.lime} style={{ marginTop: 60 }}>no blood at all.</Big>
      </div>
    </Table>
  );
};
export const C6: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tN = w('names'), tS = w('same', tN);
  return (
    <Table>
      <Hazard text="the one YouTube names directly" at={t0 + 0.1} t0={t0} y={70} size={46} />
      <Policy src="pol_inauth_c.png" x={260} y={300} w={1400} iw={1450} ih={850} at={tN - 0.4} t0={t0} hl={[{ x: 100, y: 112, w: 1320, h: 90, at: tS - 0.1 }]} />
    </Table>
  );
};
const WORLDS = ['a lighthouse', 'night bus', 'ski lodge', 'hospital', 'old school', 'cabin', 'subway', 'farmhouse', 'hotel', 'radio tower'];
export const C7: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tT = w('template'), tG = w('give'), tE = w('ending');
  const turn = p(tG + 0.2, 0.6);
  return (
    <Table>
      {WORLDS.map((wd, i) => {
        const c = i % 5, r = Math.floor(i / 5); const k = p(t0 + i * 0.06, 0.35);
        const kk = p(tG + 0.2 + i * 0.07, 0.5, EASE.snappy); const hue = (i * 36) % 360;
        return (
          <div key={i} style={{ position: 'absolute', left: 120 + c * 345, top: 200 + r * 330, width: 310, height: 290, borderRadius: 22, padding: 24, boxSizing: 'border-box', opacity: k,
            background: kk > 0.5 ? `hsl(${hue},45%,28%)` : C.table2, border: `3px solid ${kk > 0.5 ? `hsl(${hue},70%,62%)` : 'rgba(255,255,255,.12)'}`, transform: `rotateY(${kk < 0.5 ? kk * 180 : (1 - kk) * 180}deg)` }}>
            <Mono size={20} col={C.mute}>RULE STORY {i + 1}</Mono>
            <div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 34, color: C.white, marginTop: 16 }}>{kk > 0.5 ? wd : 'same house'}</div>
            <div style={{ position: 'absolute', left: 24, bottom: 22, fontFamily: F.mono, fontSize: 20, color: kk > 0.5 ? `hsl(${hue},70%,72%)` : C.orange }}>{kk > 0.5 ? `ending ${String.fromCharCode(65 + i)}` : 'same twist'}</div>
          </div>
        );
      })}
      {p(tT - 0.1, 0.25) > 0 && turn < 0.5 && <div style={{ position: 'absolute', left: 960, top: 530, transform: `translate(-50%,-50%) rotate(-6deg) scale(${mix(1.8, 1, p(tT - 0.1, 0.25, EASE.out))})`, border: `10px solid ${C.orange}`, color: C.orange, background: 'rgba(18,21,24,.9)', borderRadius: 20, padding: '10px 50px', fontFamily: F.disp, fontWeight: 900, fontSize: 110 }}>TEMPLATE</div>}
      <div style={{ position: 'absolute', left: 120, top: 70 }}>
        {turn < 0.5 ? <Say text="10 rule stories with the same twist is a template." t0={t0} size={52} hot={['template.']} hotCol={C.orange} />
          : <Say text="Give every story a different world and a different ending." t0={t0} from={tG - 0.1} size={52} hot={['world', 'ending.']} />}
      </div>
    </Table>
  );
};
// ── N4 maps
export const D1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tW = w('why'), tW2 = w('why', tW + 1);
  return <Deal t0={t0} i={3}
    card={<><Mono size={22} col={C.dim}>the question</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, lineHeight: 1.1, marginTop: 10 }}>Why is that border there?</div>
      <Mono size={22} col={C.dim} style={{ marginTop: 60 }}>what you add</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, marginTop: 10 }}>The why</div></>}
    side={<>
      <div style={{ marginTop: 100 }}><Q text="Why is this country shaped like that?" at={tW - 0.2} t0={t0} size={50} bg={NICHE[3].col} /></div>
      <div style={{ marginTop: 40 }}><Q text="Why does this city flood every year?" at={tW2 - 0.2} t0={t0} size={50} /></div>
    </>} />;
};
export const D2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tG = w('gets'), tH = w('hit'), tS = w('steady');
  return (
    <Table>
      <Thumb id="aiEEiPbYz_Q" x={110} y={150} w={820} at={t0} t0={t0} channel="Urban Planner Explained" title="Every WORST Designed Country Explained" note="checked 24 Dec 2026" rot={-1.5} />
      <Bars x={1040} y={200} w={780} a={45054} b={33504} atA={tG - 0.1} atB={tH - 0.1} t0={t0} la="their normal video" lb="the new one, in 2 days" colA={C.sky} />
      <div style={{ position: 'absolute', left: 1040, top: 560 }}>
        <Big at={tS - 0.2} t0={t0} size={84} col={C.lime}>a steady niche,</Big>
        <Big at={tS + 0.8} t0={t0} size={84} col={C.mute}>not a lucky one.</Big>
      </div>
    </Table>
  );
};
// coastline being drawn + pins
const COAST = 'M120,860 C220,760 260,820 330,700 C400,580 520,640 560,520 C600,400 720,450 780,360 C850,260 980,300 1040,230 C1120,140 1260,220 1330,170 C1420,110 1520,190 1600,150 C1680,110 1760,170 1820,140';
export const D3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tP = w('place'), tC = w('coastline');
  const k = p(t0, 3.2, EASE.inOut);
  const pins: [number, number, string][] = [[330, 700, 'Bangladesh'], [780, 360, 'Netherlands'], [1330, 170, 'Venice'], [560, 520, 'Chile']];
  return (
    <Table>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <path d={COAST + ' L1920,1080 L0,1080 Z'} fill="rgba(46,196,182,.10)" opacity={k} />
        <path d={COAST} stroke={NICHE[3].col} strokeWidth="6" fill="none" strokeDasharray="3000" strokeDashoffset={3000 * (1 - k)} />
      </svg>
      {pins.map(([x, y, n], i) => {
        const kk = p(tP - 0.2 + i * 0.25, 0.35, EASE.out);
        return <div key={i} style={{ position: 'absolute', left: x - 14, top: y - 14, opacity: kk, transform: `scale(${kk})` }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: C.lime, border: `5px solid ${C.ink}` }} />
          <Mono size={22} col={C.white} style={{ marginTop: 6, marginLeft: -20 }}>{n}?</Mono></div>;
      })}
      <div style={{ position: 'absolute', left: 110, top: 70, width: 1100 }}><Say text="And it's naturally policy safe. Because every video is a different place with a different answer." t0={t0} size={46} hot={['different']} hotCol={NICHE[3].col} /></div>
      <div style={{ position: 'absolute', right: 110, bottom: 90 }}><Big at={tC - 0.5} t0={t0} size={88} col={C.lime}>You can't template a coastline.</Big></div>
    </Table>
  );
};
export const D4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tD = w('data'), tB = w('borders'), tW = w('why', tB);
  const polys = ['M300,300 L620,260 L700,480 L520,620 L280,560 Z', 'M620,260 L900,300 L960,520 L700,480 Z', 'M520,620 L700,480 L960,520 L900,760 L600,800 Z', 'M280,560 L520,620 L600,800 L330,820 Z'];
  return (
    <Table>
      <svg width={1200} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        {polys.map((d, i) => { const k = p(tB - 0.6 + i * 0.25, 0.8, EASE.inOut); return <path key={i} d={d} fill={`rgba(46,196,182,${0.08 + i * 0.05})`} fillOpacity={k} stroke={NICHE[3].col} strokeWidth="5" strokeDasharray="1600" strokeDashoffset={1600 * (1 - k)} />; })}
      </svg>
      <div style={{ position: 'absolute', left: 1120, top: 220 }}>
        <Chip at={t0} t0={t0} col={C.sky}>CLAUDE</Chip>
        <Fade at={tD - 0.3} t0={t0} style={{ marginTop: 30 }}><Mono size={30} col={C.white}>pulls the real map data</Mono></Fade>
        <Fade at={tB - 0.4} t0={t0}><Mono size={30} col={C.white}>animates the borders</Mono></Fade>
        <div style={{ marginTop: 90 }}><Chip at={tW - 0.8} t0={t0} col={C.ink} fg={C.lime}>YOU</Chip></div>
        <Big at={tW - 0.5} t0={t0} size={150} col={C.lime}>the why.</Big>
      </div>
    </Table>
  );
};
