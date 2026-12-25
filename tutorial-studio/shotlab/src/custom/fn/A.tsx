// Video 6 shots, part A: cold open + "how I picked them"
import React from 'react';
import { Img } from 'remotion';
import { C, F, NICHE, Table, Say, Big, Mono, Fade, Count, Chip, Score, Bars, Thumb, Policy, Strike, Credit, CardBack, Q, useShot, fn, fmt, mix, EASE, hash } from './fn';
import type { ShotP } from './fn';
import data from '../fn_data.json';

const WALL = (data as { wall: { id: string; niche: string; views: number; score: number | null }[] }).wall.filter((v) => v.score != null) as { id: string; niche: string; views: number; score: number }[];

// K1: the 3.5M "[No AI]" video
export const K1: React.FC<ShotP> = ({ t0 }) => {
  const { p, w, f } = useShot(t0);
  const tNo = w('no', 4.6), tCre = w('creator', 6.5);
  const z = p(tNo, 0.8, EASE.inOut);
  return (
    <Table>
      <div style={{ position: 'absolute', left: 960 - 560, top: 120, transform: `scale(${mix(1, 0.92, z)})`, transformOrigin: '50% 0%' }}>
        <Thumb id="0YzfXACnnuc" x={0} y={0} w={1120} at={t0} t0={t0} channel="Historically" note="checked 24 Dec 2026" />
      </div>
      <div style={{ position: 'absolute', left: 400, top: 790 - 40 * z, width: 1120 }}>
        <Fade at={t0 + 0.25} t0={t0}>
          <div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 50, color: C.white, letterSpacing: -1 }}>
            My Favorite Greek Myths{' '}
            <span style={{ position: 'relative', display: 'inline-block', color: z > 0.2 ? C.ink : C.white, padding: '0 10px' }}>
              <span style={{ position: 'absolute', inset: '-4px 0', background: C.lime, borderRadius: 10, transform: `scaleX(${z})`, transformOrigin: 'left', zIndex: 0 }} />
              <span style={{ position: 'relative' }}>[No AI]</span>
            </span>
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 30, color: C.lime, marginTop: 14 }}><Count to={3520241} at={t0 + 0.2} t0={t0} dur={1.6} /> views</div>
        </Fade>
      </div>
      <div style={{ position: 'absolute', right: 120, top: 860 }}><Chip at={tCre} t0={t0} col={C.card} fg={C.ink}>the creator wrote that ↑</Chip></div>
    </Table>
  );
};
// K2: "That's where faceless YouTube is heading into 2027"
export const K2: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const t27 = w('2027');
  const k = p(t27 - 0.1, 0.6, EASE.out);
  return (
    <Table>
      <div style={{ position: 'absolute', left: 150, top: 260 }}>
        <Say text="That's where Faceless YouTube is heading into" t0={t0} size={84} style={{ width: 1300 }} />
      </div>
      <div style={{ position: 'absolute', left: 140, top: 520, fontFamily: F.disp, fontWeight: 900, fontSize: 380, letterSpacing: -24, color: C.lime, opacity: k, transform: `translateY(${(1 - k) * 80}px)` }}>2027</div>
    </Table>
  );
};
// K3: viewers can spot a template: the same card stamped over and over
export const K3: React.FC<ShotP> = ({ t0 }) => {
  const { p, f, w } = useShot(t0);
  const tSpot = w('spot');
  return (
    <Table>
      {Array.from({ length: 24 }).map((_, i) => {
        const c = i % 8, r = Math.floor(i / 8); const k = p(t0 + i * 0.035, 0.35);
        const odd = i === 13; const s = odd ? p(tSpot + 0.2, 0.4, EASE.out) : 0;
        return (
          <div key={i} style={{ position: 'absolute', left: 90 + c * 222, top: 170 + r * 260, width: 196, height: 230, borderRadius: 18, background: C.table2, border: `3px solid ${odd && s > 0 ? C.orange : 'rgba(255,255,255,.12)'}`,
            opacity: k, transform: `translateY(${(1 - k) * 30}px) scale(${1 + s * 0.12})`, padding: 18, boxSizing: 'border-box', zIndex: odd ? 2 : 1 }}>
            <div style={{ height: 96, borderRadius: 10, background: 'linear-gradient(135deg,#2a3038,#3a4350)' }} />
            <div style={{ height: 14, width: '90%', background: 'rgba(255,255,255,.18)', borderRadius: 7, marginTop: 18 }} />
            <div style={{ height: 14, width: '60%', background: 'rgba(255,255,255,.12)', borderRadius: 7, marginTop: 12 }} />
            <div style={{ fontFamily: F.mono, fontSize: 16, color: C.dim, marginTop: 18 }}>TEMPLATE_v{1}</div>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center' }}>
        <Say text="Viewers can spot a template fast," t0={t0} size={64} hot={['template']} hotCol={C.orange} style={{ justifyContent: 'center' }} />
      </div>
    </Table>
  );
};
// K4: YouTube's own rules, in writing: mass-produced
export const K4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tW = w('writing'), tM = w('mass');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 110, top: 120, width: 560 }}>
        <Chip at={t0 + 0.1} t0={t0} col={C.card} fg={C.ink}>YouTube Help · monetization policies</Chip>
        <div style={{ marginTop: 40 }}><Say text="it won't pay for content that feels mass -produced." t0={t0} from={tW} size={66} hot={['mass', '-produced.']} hotCol={C.orange} /></div>
      </div>
      <Policy src="pol_inauth_c.png" x={740} y={150} w={1080} iw={1450} ih={850} at={tW - 0.2} t0={t0} hl={[{ x: 100, y: 326, w: 1320, h: 86, at: tM - 0.2 }]} caption="support.google.com/youtube/answer/1311392 · captured 24 Dec 2026" />
    </Table>
  );
};
// K5: "But here's the strange part."
export const K5: React.FC<ShotP> = ({ t0 }) => (
  <Table light="rgba(200,245,66,.08)">
    <div style={{ position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center' }}>
      <Say text="But here's the strange part." t0={t0} size={120} hot={['strange']} style={{ justifyContent: 'center' }} />
    </div>
  </Table>
);
// a stats shot: thumbnail on one side, bars + score on the other
export const StatShot: React.FC<{ t0: number; id: string; channel: string; title: string; note: string; a: number; b: number; atA: number; atB: number; score: string; atS: number; flip?: boolean; head?: React.ReactNode; la?: string; lb?: string }> = (
  { t0, id, channel, title, note, a, b, atA, atB, score, atS, flip, head, la, lb }) => {
  const tx = flip ? 1000 : 110, sx = flip ? 110 : 1080;
  return (
    <Table>
      <Thumb id={id} x={tx} y={170} w={810} at={t0} t0={t0} channel={channel} title={title} note={note} rot={flip ? 1.5 : -1.5} />
      <div style={{ position: 'absolute', left: sx, top: 160, width: 760 }}>{head}</div>
      <Bars x={sx} y={480} w={760} a={a} b={b} atA={atA} atB={atB} t0={t0} la={la} lb={lb} />
      <Score v={score} at={atS} t0={t0} x={flip ? 760 : 1690} y={880} size={210} />
    </Table>
  );
};
// K6: Bonnie and Clyde, 252x
export const K6: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tB = w('bonnie'), t252 = w('252'), tN = w('normal');
  return <StatShot t0={t0} id="kXVRxxtV9l8" channel="RED STEP" title="What Actually Happened to Bonnie and Clyde? 3D Analysis" note="203,651 views in 4 days · checked 24 Dec 2026"
    a={203651} b={808} atA={t252 - 0.3} atB={tN} score="252×" atS={t252} la="this video" lb="their normal video"
    head={<Say text="This same week, a faceless video about Bonnie and Clyde" t0={t0} size={46} hot={['bonnie', 'clyde']} />} />;
};
// K7: grandma's rules, 51x
export const K7: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const t51 = w('51');
  return <StatShot t0={t0} flip id="7JED6hV7Hb8" channel="Rulebounde" title="Grandma Left Me 6 Rules for Christmas Eve…" note="574,821 views in 4.6 days · checked 24 Dec 2026"
    a={574821} b={11140} atA={w('pulled') - 0.2} atB={t51 - 0.2} score="51×" atS={t51} la="this video" lb="their normal video"
    head={<Say text="A horror story about a grandma's rules" t0={t0} size={50} hot={['rules']} />} />;
};
// K8: faceless isn't dead
export const K8: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tD = w('dead'), tS = w('some');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 150, top: 280 }}>
        <Say text="So faceless isn't dead." t0={t0} size={130} hot={["isn't"]} />
        <div style={{ position: 'relative', display: 'inline-block', marginTop: 60 }}>
          <Say text="Some niches are just quietly winning." t0={t0} from={tS - 0.1} size={70} col={C.mute} hot={['winning.']} />
        </div>
      </div>
    </Table>
  );
};
// K9: every upload this week, niche by niche, scored against its own channel's normal
export const K9: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const tU = w('upload'), tN = w('niche'), tS = w('score');
  const cols = 7, tw = 236, th = 133;
  return (
    <Table>
      <div style={{ position: 'absolute', left: 90, top: 60 }}><Say text="So I had Claude pull every upload from this week," t0={t0} size={50} hot={['claude']} /></div>
      {WALL.slice(0, 35).map((v, i) => {
        const c = i % cols, r = Math.floor(i / cols); const k = p(tU - 0.2 + i * 0.045, 0.4);
        const ks = p(tS + 0.1 + (i % 9) * 0.06, 0.3, EASE.out); const hot = v.score >= 3;
        return (
          <div key={i} style={{ position: 'absolute', left: 95 + c * (tw + 18), top: 200 + r * (th + 26), width: tw, height: th, opacity: k, transform: `scale(${mix(0.6, 1, k)})` }}>
            <Img src={fn(`w_${v.id}.jpg`)} style={{ width: tw, height: th, objectFit: 'cover', borderRadius: 10, filter: ks > 0 && !hot ? `grayscale(${ks * 0.8}) brightness(${1 - ks * 0.35})` : undefined }} />
            {ks > 0 && <div style={{ position: 'absolute', right: -8, top: -10, background: hot ? C.lime : C.sky, color: C.ink, fontFamily: F.mono, fontWeight: 700, fontSize: 19, padding: '3px 9px', borderRadius: 999, transform: `scale(${ks})` }}>{v.score.toFixed(1)}×</div>}
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 95, bottom: 40, display: 'flex', gap: 18 }}>
        <Chip at={tN} t0={t0} col={C.table2} fg={C.white} size={24}>niche by niche</Chip>
        <Chip at={tS} t0={t0} col={C.lime} size={24}>score = views ÷ the channel's normal</Chip>
      </div>
    </Table>
  );
};
// K10: checked against the exact policy wording; 7 survived
export const K10: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const tP = w('policy'), t7 = w('7'), tSv = w('survived');
  const n = 21;
  return (
    <Table>
      <Policy src="pol_inauth_c.png" x={1060} y={120} w={760} iw={1450} ih={850} at={t0 + 0.1} t0={t0} hl={[{ x: 100, y: 326, w: 1320, h: 86, at: tP - 0.1 }, { x: 100, y: 216, w: 1270, h: 90, at: tP + 0.4 }]} />
      {Array.from({ length: n }).map((_, i) => {
        const surv = [1, 4, 6, 9, 13, 15, 19].indexOf(i); const c = i % 7, r = Math.floor(i / 7);
        const k = p(t0 + i * 0.03, 0.3); const out = surv < 0 ? p(tP + 0.6 + i * 0.05, 0.4) : 0;
        const go = surv >= 0 ? p(t7 - 0.1, 0.7, EASE.inOut) : 0;
        const x0 = 90 + c * 128, y0 = 220 + r * 180; const x1 = 120 + surv * 128, y1 = 760;
        return (
          <div key={i} style={{ position: 'absolute', left: mix(x0, x1, go), top: mix(y0, y1, go), width: 110, height: 150, borderRadius: 14, overflow: 'hidden', opacity: k * (1 - out * 0.85),
            transform: `rotate(${(hash(i) - 0.5) * 8 * (1 - go)}deg) translateY(${out * 30}px)` }}>
            {surv >= 0 && go > 0.5 ? <div style={{ position: 'absolute', inset: 0, background: NICHE[surv].col }} /> : <CardBack mini />}
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 1060, top: 760 }}>
        <Big at={t7 - 0.1} t0={t0} size={150} col={C.lime}><Count to={7} from={21} at={t7 - 0.2} t0={t0} dur={0.6} /> survived</Big>
      </div>
      <div style={{ position: 'absolute', left: 90, top: 80 }}><Say text="Then I checked every niche against YouTube's exact policy wording." t0={t0} size={44} style={{ width: 1700 }} hot={['exact']} /></div>
    </Table>
  );
};
// K11: the one thing all 7 have in common (face-down card)
export const K11: React.FC<ShotP> = ({ t0 }) => {
  const { p, w, f } = useShot(t0);
  const tC = w('common'), tR = w('reason');
  const k = p(tC - 0.4, 0.6, EASE.out);
  return (
    <Table light="rgba(200,245,66,.12)">
      {NICHE.map((nc, i) => {
        const a = (i - 3) * 9; const kk = p(t0 + i * 0.05, 0.45);
        return <div key={i} style={{ position: 'absolute', left: 960 - 150, top: 560, width: 300, height: 420, borderRadius: 24, background: nc.col, transformOrigin: '50% 180%', transform: `rotate(${a * kk}deg) translateY(${(1 - kk) * 200}px)`, boxShadow: '0 20px 40px rgba(0,0,0,.5)' }}>
          <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: 90, color: 'rgba(18,20,23,.75)', padding: 24 }}>{nc.n}</div></div>;
      })}
      <div style={{ position: 'absolute', left: 960 - 170, top: 200 - k * 40, width: 340, height: 460, transform: `rotate(${Math.sin(f / 20) * 2}deg) scale(${mix(0.6, 1, k)})`, opacity: k, borderRadius: 26, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,.7)' }}>
        <CardBack />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: F.disp, fontWeight: 900, fontSize: 120, color: C.lime }}>?</div>
      </div>
      <div style={{ position: 'absolute', left: 90, top: 90, width: 600 }}><Say text="the one thing all 7 have in common," t0={t0} from={w('one') - 0.1} size={54} hot={['common,']} /></div>
      <div style={{ position: 'absolute', right: 90, top: 90, width: 560, textAlign: 'right' }}><Fade at={tR - 0.3} t0={t0}><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 54, color: C.lime, lineHeight: 1.1 }}>the real reason they still get paid</div></Fade></div>
    </Table>
  );
};

// ── HOW
// H1: the rule (AI bullet)
export const H1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tG = w('generic'), tO = w('original');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 110, top: 110, width: 620 }}>
        <Chip at={t0 + 0.1} t0={t0} col={C.lime}>THE RULE</Chip>
        <div style={{ marginTop: 40 }}><Say text="Quickly, the rule, because everything hangs on it." t0={t0} size={60} /></div>
        <Fade at={tG - 0.2} t0={t0} style={{ marginTop: 60 }}>
          <Mono size={26} col={C.white}>generic templates <span style={{ color: C.orange }}>✗</span></Mono>
        </Fade>
        <Fade at={tO - 0.2} t0={t0} style={{ marginTop: 8 }}><Mono size={26} col={C.white}>your original insight <span style={{ color: C.lime }}>✓</span></Mono></Fade>
      </div>
      <Policy src="pol_inauth_c.png" x={790} y={180} w={1040} iw={1450} ih={850} at={t0 + 0.2} t0={t0}
        hl={[{ x: 100, y: 326, w: 1320, h: 44, at: tG - 0.2 }, { x: 100, y: 370, w: 1000, h: 44, at: tO - 0.3 }]} caption="YouTube channel monetization policies · answer/1311392" />
    </Table>
  );
};
// H2: slideshows / scrolling text with no real narration are out too
export const H2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tS = w('slideshows'), tSc = w('scrolling'), tN = w('narration'), tO = w('out');
  const items: [string, number][] = [['image slideshows', tS], ['scrolling text', tSc], ['no real narration', tN]];
  return (
    <Table>
      <Policy src="pol_inauth_c.png" x={110} y={160} w={900} iw={1450} ih={850} at={t0} t0={t0} hl={[{ x: 100, y: 216, w: 1270, h: 90, at: tS }]} />
      <div style={{ position: 'absolute', left: 1110, top: 220 }}>
        {items.map(([s, at], i) => (
          <div key={i} style={{ position: 'relative', marginBottom: 46 }}>
            <Fade at={at - 0.15} t0={t0}><div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 64, color: C.white, letterSpacing: -1 }}>{s}</div></Fade>
            <Strike at={tO - 0.1 + i * 0.08} t0={t0} />
          </div>
        ))}
        <Big at={tO} t0={t0} size={90} col={C.orange} style={{ marginTop: 20 }}>out too.</Big>
      </div>
    </Table>
  );
};
// H3: the two questions
export const H3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const t1 = w('is'), t2 = w('and', t1 + 2), tNo = w('no', t2 + 2), tL = w('list', tNo);
  const box = (n: string, at: number, children: React.ReactNode, y: number) => {
    const k = p(at - 0.2, 0.45);
    return (
      <div style={{ position: 'absolute', left: 140, top: y, width: 1640, height: 230, background: C.card, borderRadius: 30, opacity: k, transform: `translateX(${(1 - k) * -80}px)`, display: 'flex', alignItems: 'center', boxShadow: '0 24px 50px rgba(0,0,0,.5)' }}>
        <div style={{ width: 200, height: '100%', background: C.lime, borderRadius: '30px 0 0 30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.disp, fontWeight: 900, fontSize: 110, color: C.ink }}>{n}</div>
        <div style={{ padding: '0 60px', fontFamily: F.disp, fontWeight: 700, fontSize: 58, color: C.ink, letterSpacing: -1, lineHeight: 1.15 }}>{children}</div>
      </div>
    );
  };
  const ks = p(tNo - 0.1, 0.25, EASE.out);
  return (
    <Table>
      <div style={{ position: 'absolute', left: 140, top: 70 }}><Say text="So for each niche I asked two things." t0={t0} size={56} hot={['two']} /></div>
      {box('1', t1, <>Is there an audience <span style={{ background: C.lime, padding: '0 10px', borderRadius: 8 }}>right now, this week</span>, not three years ago?</>, 230)}
      {box('2', t2, <>Is there something you add that a template <span style={{ color: C.orange }}>can't fake</span>?</>, 520)}
      {ks > 0 && <div style={{ position: 'absolute', left: 960, top: 900, transform: `translate(-50%,-50%) rotate(-4deg) scale(${mix(1.8, 1, ks)})`, opacity: Math.min(1, ks * 1.5), border: `8px solid ${C.orange}`, color: C.orange, borderRadius: 18,
        padding: '10px 40px', fontFamily: F.disp, fontWeight: 900, fontSize: 66, letterSpacing: 2, background: 'rgba(18,21,24,.85)' }}>EITHER = NO → OFF THE LIST</div>}
    </Table>
  );
};
// H4: I can't see anybody's bank account → views + why the format fits
export const H4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const tB = w('bank'), tE = w('earn'), tV = w('views'), tW = w('why');
  const lock = p(tB - 0.2, 0.5, EASE.out);
  return (
    <Table>
      <div style={{ position: 'absolute', left: 140, top: 200, width: 760, height: 470, borderRadius: 36, background: 'linear-gradient(135deg,#2B323B,#1A1F25)', border: '2px solid rgba(255,255,255,.12)', opacity: lock, transform: `rotate(${mix(-8, -3, lock)}deg) translateY(${(1 - lock) * 60}px)`, padding: 50, boxSizing: 'border-box', boxShadow: '0 40px 80px rgba(0,0,0,.6)' }}>
        <Mono size={24} col={C.mute}>CHANNEL EARNINGS</Mono>
        <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: 120, color: C.white, marginTop: 40, letterSpacing: 8, opacity: 0.25 }}>$ ? ? ? ?</div>
        <div style={{ marginTop: 40, display: 'inline-block', background: C.orange, color: C.ink, fontFamily: F.mono, fontWeight: 700, fontSize: 26, padding: '8px 18px', borderRadius: 10 }}>NOT PUBLIC → NOT CLAIMED</div>
      </div>
      <div style={{ position: 'absolute', left: 1040, top: 220 }}>
        <Fade at={tE - 0.3} t0={t0}><div style={{ position: 'relative', fontFamily: F.disp, fontWeight: 700, fontSize: 66, color: C.mute }}>what they earn<Strike at={tE + 0.2} t0={t0} /></div></Fade>
        <Fade at={tV - 0.3} t0={t0} style={{ marginTop: 70 }}><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 72, color: C.lime }}>✓ their views</div></Fade>
        <Fade at={tW - 0.3} t0={t0} style={{ marginTop: 26 }}><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 72, color: C.lime, lineHeight: 1.05 }}>✓ why the format<br />&nbsp;&nbsp;&nbsp;fits the rules</div></Fade>
      </div>
    </Table>
  );
};
