// Video 6 shots, part C: niches 5-7, the common thread, the free skill
import React from 'react';
import { Img } from 'remotion';
import { C, F, NICHE, Table, Say, Big, Mono, Fade, Count, Chip, Score, Bars, Thumb, Policy, Strike, Hazard, NicheCard, Q, Clip, CardBack, useShot, mix, EASE, fmt, fn } from './fn';
import type { ShotP } from './fn';
import data from '../fn_data.json';

const SPACE = (data as { space: { views: number; days: number; score: number; normal: number; channel: string; title: string }[] }).space;
const Deal: React.FC<{ t0: number; i: number; q: string; add: string; side?: React.ReactNode }> = ({ t0, i, q, add, side }) => (
  <Table light={`${NICHE[i].col}22`}>
    <NicheCard i={i} x={170} y={110} at={t0 + 0.05} t0={t0}>
      <Mono size={22} col={C.dim}>the question</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, lineHeight: 1.1, marginTop: 10 }}>{q}</div>
      <Mono size={22} col={C.dim} style={{ marginTop: 60 }}>what you add</Mono><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 50, color: C.ink, marginTop: 10, lineHeight: 1.1 }}>{add}</div>
    </NicheCard>
    <div style={{ position: 'absolute', left: 960, top: 150, width: 860 }}>{side}</div>
  </Table>
);
// ── N5 space
export const E1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tW = w('watch'), tS = w('space.');
  return <Deal t0={t0} i={4} q="What's outside the universe?" add="Accuracy"
    side={<><div style={{ marginTop: 80 }}><Say text="Number five is the big one for watch time," t0={t0} size={66} hot={['watch', 'time,']} hotCol={NICHE[4].col} /></div>
      <Big at={tS - 0.2} t0={t0} size={170} col={C.lime} style={{ marginTop: 40 }}>space.</Big></>} />;
};
export const E2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tN = w('normal'), tNot = w('not'), tN2 = w('normal', tNot);
  return (
    <Table>
      <Thumb id="7Rm0UNcKVXI" x={110} y={160} w={860} at={t0} t0={t0} channel="Jase Cosmology" title="What Is Actually Outside the Universe?" note="15:00 long · checked 24 Dec 2026" rot={-1.5} />
      <div style={{ position: 'absolute', left: 1060, top: 190 }}>
        <Mono size={26} col={C.sky}>their NORMAL video</Mono>
        <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: 120, color: C.white, letterSpacing: -4 }}><Count to={373881} at={tN} t0={t0} dur={1.6} /></div>
        <Mono size={26} col={C.mute}>views (median of recent uploads)</Mono>
        <div style={{ marginTop: 80, position: 'relative', display: 'inline-block' }}><Big at={tNot - 0.2} t0={t0} size={66} col={C.mute}>not the best one,</Big><Strike at={tNot + 0.7} t0={t0} col={C.mute} w={6} /></div>
        <Big at={tN2 - 0.5} t0={t0} size={80} col={C.lime}>the normal one.</Big>
      </div>
    </Table>
  );
};
export const E3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const t15 = w('15'), tM = w('monetization.');
  const ring = p(t15 - 0.1, 3.5, EASE.inOut);
  const R = 230, L = 2 * Math.PI * R;
  return (
    <Table>
      <Clip src="reel.mp4" x={1340} y={80} w={450} h={800} from={0} at={t0} t0={t0} label="our What If 3D studio" rot={2} />
      <svg width={600} height={600} style={{ position: 'absolute', left: 140, top: 200 }}>
        <circle cx="300" cy="300" r={R} stroke="rgba(255,255,255,.08)" strokeWidth="34" fill="none" />
        <circle cx="300" cy="300" r={R} stroke={NICHE[4].col} strokeWidth="34" fill="none" strokeDasharray={L} strokeDashoffset={L * (1 - ring)} transform="rotate(-90 300 300)" strokeLinecap="round" />
      </svg>
      <div style={{ position: 'absolute', left: 140, top: 430, width: 600, textAlign: 'center', fontFamily: F.disp, fontWeight: 900, fontSize: 110, color: C.white }}><Count to={15} at={t15 - 0.1} t0={t0} dur={3.5} />:00</div>
      <div style={{ position: 'absolute', left: 800, top: 230, width: 500 }}>
        <Say text="People will sit through 15 minutes on what's outside the universe," t0={t0} size={48} hot={['15', 'minutes']} hotCol={NICHE[4].col} />
        <div style={{ marginTop: 50 }}><Chip at={tM - 1.3} t0={t0} col={C.lime} size={30}>long watch time</Chip></div>
      </div>
    </Table>
  );
};
export const E4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const tW = w('wrong.');
  const nums = ['13.8 billion years', '93 billion light-years', '8.6 light-years', '100 billion galaxies', '−270 °C', '4.6 billion years'];
  return (
    <Table>
      <Hazard text="facts" at={t0 + 0.1} t0={t0} y={80} size={58} />
      {nums.map((n, i) => {
        const k = p(t0 + 0.5 + i * 0.18, 0.4); const q = p(tW - 0.3 + i * 0.08, 0.3, EASE.out);
        return <div key={i} style={{ position: 'absolute', left: 140 + (i % 2) * 880, top: 300 + Math.floor(i / 2) * 160, opacity: k, fontFamily: F.disp, fontWeight: 800, fontSize: 52, whiteSpace: 'nowrap', color: C.white, display: 'flex', alignItems: 'center', gap: 24 }}>
          {n}<span style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: C.ink, background: C.orange, padding: '4px 14px', borderRadius: 999, opacity: q, transform: `scale(${q})` }}>source?</span></div>;
      })}
      <div style={{ position: 'absolute', left: 140, top: 880 }}><Say text="Space is full of numbers people get wrong." t0={t0} from={w('space') - 0.1} size={52} hot={['wrong.']} hotCol={C.orange} /></div>
    </Table>
  );
};
export const E5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tA = w('accuracy.', t0 - 2.5), tN = w('nasa'), tS = w('say'), tH = w('honesty');
  const row = (txt: React.ReactNode, at: number, y: number) => {
    const k = p(at - 0.2, 0.4);
    return <div style={{ position: 'absolute', left: 140, top: y, display: 'flex', gap: 30, alignItems: 'center', opacity: k, transform: `translateX(${(1 - k) * -40}px)` }}>
      <div style={{ width: 70, height: 70, borderRadius: 16, background: C.lime, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.disp, fontWeight: 900, fontSize: 48, color: C.ink }}>✓</div>
      <div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 56, color: C.white, letterSpacing: -1 }}>{txt}</div></div>;
  };
  return (
    <Table>
      <div style={{ position: 'absolute', left: 140, top: 90 }}><Mono size={28} col={C.mute}>what you add</Mono><Big at={tA - 0.4} t0={t0} size={130} col={NICHE[4].col}>accuracy.</Big></div>
      {row(<>check every figure against <span style={{ color: C.lime }}>NASA</span> or a real paper</>, tN - 0.6, 420)}
      {row(<>say when science <span style={{ color: C.lime }}>isn't sure</span></>, tS, 560)}
      <div style={{ position: 'absolute', left: 140, top: 800 }}><Say text="That honesty is what keeps viewers coming back." t0={t0} from={tH - 0.4} size={58} hot={['honesty']} /></div>
    </Table>
  );
};
// ── N6 mythology
export const F1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tT = w('thousands'), tN = w('nobody');
  return <Deal t0={t0} i={5} q="Who wanted what, and what did it cost?" add="Your retelling"
    side={<><div style={{ marginTop: 60 }}><Say text="Number 6 takes us back to where we started," t0={t0} size={56} /></div>
      <Big at={w('mythology.') - 0.2} t0={t0} size={100} col={NICHE[5].col} style={{ marginTop: 30 }}>Mythology.</Big>
      <div style={{ marginTop: 50, display: 'flex', gap: 20, flexWrap: 'wrap' }}><Chip at={tT - 0.2} t0={t0} col={C.table2} fg={C.white}>thousands of years old</Chip><Chip at={tN - 0.2} t0={t0} col={C.lime}>nobody owns them</Chip></div></>} />;
};
export const F2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tR = w('reused'), tL = w('long'), tY = w('yours.');
  return (
    <Table>
      <Policy src="pol_reused_c.png" x={110} y={150} w={960} iw={1450} ih={960} at={t0} t0={t0} hl={[{ x: 70, y: 250, w: 250, h: 50, at: tR - 0.2 }, { x: 70, y: 318, w: 1320, h: 46, at: tR + 0.3 }]} caption="answer/1311392 · Reused content" />
      <div style={{ position: 'absolute', left: 1160, top: 220, width: 660 }}>
        <Say text="safe from the reused content rule," t0={t0} from={w('safe') - 0.1} size={60} hot={['reused']} hotCol={NICHE[5].col} />
        <Big at={tL - 0.2} t0={t0} size={66} col={C.lime} style={{ marginTop: 60 }}>as long as the retelling is yours.</Big>
      </div>
    </Table>
  );
};
export const F3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tF = w('four'), tG = w('got'), tN = w('normal');
  const k = p(tF - 0.3, 0.4, EASE.out);
  return (
    <Table>
      <Thumb id="laQLmJSutg4" x={1000} y={150} w={810} at={t0} t0={t0} channel="Wizards and Warriors" title="Greek Mythology Explained…" note="checked 24 Dec 2026" rot={1.5} />
      <div style={{ position: 'absolute', left: 110, top: 140, fontFamily: F.mono, fontWeight: 700, fontSize: 130, color: C.ink, background: NICHE[5].col, padding: '6px 30px', borderRadius: 18, opacity: k, transform: `scale(${mix(1.3, 1, k)})` }}>3:41:49</div>
      <Mono size={26} col={C.mute} style={{ position: 'absolute', left: 120, top: 340 }}>almost four hours long</Mono>
      <Bars x={110} y={480} w={800} a={63125} b={83878} atA={tG - 0.1} atB={tN - 0.1} t0={t0} la="this one, in 4 days" lb="their normal" colA={NICHE[5].col} />
    </Table>
  );
};
export const F4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tR = w('remember'), tW = w('warning.'), tH = w('hate');
  return (
    <Table>
      <Thumb id="0YzfXACnnuc" x={110} y={160} w={720} at={tR - 0.3} t0={t0} channel="Historically" title="My Favorite Greek Myths [No AI]" small rot={-2} />
      <div style={{ position: 'absolute', left: 920, top: 170, width: 900 }}>
        <Say text="remember that no AI title, that's the warning." t0={t0} from={tR - 0.2} size={58} hot={['no', 'ai', 'warning.']} hotCol={C.orange} />
      </div>
      <Hazard text="the same flat voice reading Wikipedia" at={tH - 0.3} t0={t0} y={700} size={46} />
    </Table>
  );
};
export const F5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tP = w('pick'), tS = w('story.'), tWh = w('who'), tC = w('cost');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 140, top: 140 }}><Say text="So pick one myth and tell it like a story." t0={t0} size={72} hot={['one', 'story.']} hotCol={NICHE[5].col} style={{ width: 1600 }} /></div>
      <div style={{ position: 'absolute', left: 140, top: 520 }}><Q text="Who wanted what?" at={tWh - 0.2} t0={t0} size={76} bg={NICHE[5].col} /></div>
      <div style={{ position: 'absolute', left: 760, top: 720 }}><Q text="…and what did it cost them?" at={tC - 0.7} t0={t0} size={76} /></div>
    </Table>
  );
};
// ── N7 sleep stories
export const G1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return <Deal t0={t0} i={6} q="What happens next, slowly?" add="A new story every time"
    side={<><div style={{ marginTop: 100 }}><Say text="And number seven is The Quiet One." t0={t0} size={70} hot={['quiet']} hotCol={NICHE[6].col} /></div>
      <Big at={w('sleep') - 0.2} t0={t0} size={120} col={NICHE[6].col} style={{ marginTop: 40 }}>Sleep stories.</Big></>} />;
};
export const G2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tT = w('three'), tH = w('hours'), tN = w('normal'), tV = w('viral.');
  const ids = ['Nug3AITWbuE', 'QhWAWVD-kIQ', '9B8wsE-Vuzw'];
  return (
    <Table light="rgba(91,141,239,.12)">
      {ids.map((id, i) => <Thumb key={id} id={id} x={110 + i * 580} y={140} w={540} at={tT - 0.3 + i * 0.2} t0={t0} channel={i === 0 ? 'Get Sleepy' : ''} small rot={(i - 1) * 1.5} />)}
      <div style={{ position: 'absolute', left: 110, top: 530, display: 'flex', gap: 24 }}>
        <Chip at={tH - 0.2} t0={t0} col={NICHE[6].col} fg={C.white} size={34}>about 3 hours each</Chip>
      </div>
      <div style={{ position: 'absolute', left: 110, top: 660 }}>
        <Mono size={26} col={C.sky}>their normal video</Mono>
        <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: 110, color: C.white, letterSpacing: -3, opacity: p(tN, 0.4) }}>26,000–28,000</div>
      </div>
      <div style={{ position: 'absolute', left: 110, top: 900 }}><Big at={tV - 0.6} t0={t0} size={60} col={C.mute}>doesn't sound viral…</Big></div>
    </Table>
  );
};
export const G3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tH = w('three', t0 + 1), tE = w('even'), tP = w('part'), tN = w('never');
  const k = p(tH - 0.2, 1.2, EASE.inOut);
  return (
    <Table light="rgba(91,141,239,.12)">
      <div style={{ position: 'absolute', left: 140, top: 100 }}><Say text="But do the maths." t0={t0} size={90} hot={['maths.']} hotCol={NICHE[6].col} /></div>
      <div style={{ position: 'absolute', left: 140, top: 330, width: 1640 }}>
        <Mono size={24} col={C.mute}>video length</Mono>
        <div style={{ marginTop: 12, height: 70, width: 1640 * k, background: NICHE[6].col, borderRadius: 12, display: 'flex', alignItems: 'center', paddingLeft: 26, boxSizing: 'border-box', fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: C.white, overflow: 'hidden', whiteSpace: 'nowrap' }}>a 3-hour sleep story</div>
        <div style={{ marginTop: 24, height: 70, width: 1640 * (10 / 180) * Math.min(1, k * 4), background: '#3C4650', borderRadius: 12 }} />
        <Mono size={24} col={C.mute} style={{ marginTop: 8 }}>a 10-minute video, for scale</Mono>
      </div>
      <div style={{ position: 'absolute', left: 140, top: 700, width: 1640 }}>
        <Say text="Even if people only stay for part of it, that's watch time most channels never see." t0={t0} from={tE - 0.1} size={54} hot={['watch', 'time']} />
      </div>
    </Table>
  );
};
export const G4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const tL = w('looped,'), tM = w('music'), tR = w('repetitive');
  return (
    <Table>
      <Hazard text="the easiest one to fall into" at={t0 + 0.1} t0={t0} y={70} size={46} />
      <div style={{ position: 'absolute', left: 140, top: 330, width: 640, height: 640 }}>
        <svg width={520} height={520} style={{ transform: `rotate(${f * 4}deg)`, opacity: p(tL - 0.4, 0.4) }}>
          <circle cx="260" cy="260" r="200" stroke={C.orange} strokeWidth="26" fill="none" strokeDasharray="980 280" />
          <polygon points="420,110 470,190 380,185" fill={C.orange} />
        </svg>
        <div style={{ position: 'absolute', left: 0, top: 210, width: 520, textAlign: 'center', fontFamily: F.disp, fontWeight: 800, fontSize: 40, color: C.white, lineHeight: 1.15, opacity: p(tL - 0.4, 0.4) }}>same story<br /><span style={{ opacity: p(tM - 0.3, 0.4) }}>same music</span><br /><span style={{ color: C.mute, fontSize: 30, opacity: p(tM, 0.4) }}>every night</span></div>
      </div>
      <Policy src="pol_inauth_c.png" x={820} y={330} w={980} iw={1450} ih={850} at={tR - 0.7} t0={t0} hl={[{ x: 100, y: 10, w: 1320, h: 90, at: tR }]} />
    </Table>
  );
};
export const G5: React.FC<ShotP> = ({ t0 }) => (
  <Table light="rgba(91,141,239,.14)">
    <div style={{ position: 'absolute', left: 160, top: 330, width: 1600 }}><Say text="A new, original story each time is the whole job." t0={t0} size={100} hot={['new,', 'original']} hotCol={C.lime} /></div>
  </Table>
);
// ── THREAD
const QS = ['Why did that brand fail?', 'What really happened on that road?', 'What if you break rule number four?', 'Why is that border there?'];
export const T1: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tC = w('common.');
  return (
    <Table light="rgba(200,245,66,.10)">
      {NICHE.map((nc, i) => {
        const k = p(t0 + i * 0.12, 0.5, EASE.out);
        return <div key={i} style={{ position: 'absolute', left: 120 + i * 244, top: 380, width: 220, height: 310, borderRadius: 20, overflow: 'hidden', background: C.card, opacity: k, transform: `translateY(${(1 - k) * 200}px) rotate(${(i - 3) * 2}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,.5)' }}>
          <div style={{ height: 100, background: nc.col, padding: 14, boxSizing: 'border-box', fontFamily: F.disp, fontWeight: 900, fontSize: 46, color: C.ink }}>{nc.n}</div>
          <div style={{ padding: 14, fontFamily: F.disp, fontWeight: 700, fontSize: 24, color: C.ink, lineHeight: 1.15 }}>{nc.name}</div></div>;
      })}
      <div style={{ position: 'absolute', left: 120, top: 120 }}><Say text="So here's what all seven have in common." t0={t0} size={70} hot={['common.']} /></div>
      <div style={{ position: 'absolute', left: 120, top: 800 }}><Fade at={w('promised') - 0.2} t0={t0}><Mono size={30} col={C.mute}>the promise from the start ↓</Mono></Fade></div>
    </Table>
  );
};
export const T2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tQ = w('question,'), tF = w('format.');
  const qt = [w('why', tF), w('what', tF + 1), w('what', tF + 3), w('why', tF + 5)];
  return (
    <Table>
      <div style={{ position: 'absolute', left: 120, top: 90, display: 'flex', alignItems: 'baseline', gap: 40 }}>
        <Big at={tQ - 0.3} t0={t0} size={110} col={C.lime}>a question,</Big>
        <div style={{ position: 'relative' }}><Big at={tF - 0.4} t0={t0} size={110} col={C.mute}>not a format.</Big></div>
      </div>
      {QS.map((q, i) => {
        const k = p(qt[i] - 0.2, 0.45);
        return <div key={i} style={{ position: 'absolute', left: 120 + (i % 2) * 860, top: 380 + Math.floor(i / 2) * 270, width: 820, height: 230, borderRadius: 26, background: C.card, overflow: 'hidden', opacity: k, transform: `rotateX(${(1 - k) * 80}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,.45)', display: 'flex' }}>
          <div style={{ width: 26, background: NICHE[i].col }} />
          <div style={{ padding: '30px 40px', fontFamily: F.disp, fontWeight: 800, fontSize: 52, color: C.ink, lineHeight: 1.1, letterSpacing: -1 }}>{q}</div></div>;
      })}
    </Table>
  );
};
export const T3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const tN = w('nothing.'), tFi = w('fills'), tQ = w('question', tFi), tR = w('reason');
  const turn = p(tQ - 0.1, 0.6);
  return (
    <Table>
      <div style={{ position: 'absolute', left: 120, top: 90 }}>
        {turn < 0.5 ? <Say text="A template answers nothing. It just fills time." t0={t0} size={66} hot={['nothing.']} hotCol={C.orange} />
          : <Say text="But a question gives every video a different reason to exist." t0={t0} from={tQ - 0.4} size={60} hot={['different', 'reason']} />}
      </div>
      {Array.from({ length: 12 }).map((_, i) => {
        const c = i % 6, r = Math.floor(i / 6); const k = p(t0 + i * 0.04, 0.3); const kk = p(tQ + i * 0.06, 0.4);
        const fill = turn < 0.5 ? Math.min(1, Math.max(0, (f / 30 - (tFi - t0)) / 2.2)) : 1;
        return <div key={i} style={{ position: 'absolute', left: 120 + c * 284, top: 390 + r * 300, width: 260, height: 260, borderRadius: 20, opacity: k, boxSizing: 'border-box', padding: 20,
          background: kk > 0.5 ? NICHE[i % 7].col : C.table2, border: '2px solid rgba(255,255,255,.1)', transform: `scale(${kk > 0 && kk < 1 ? 1 + Math.sin(kk * Math.PI) * 0.08 : 1})` }}>
          {kk > 0.5 ? <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: 120, color: 'rgba(18,20,23,.8)' }}>?</div>
            : <><div style={{ height: 120, borderRadius: 10, background: '#2A3038' }} /><div style={{ height: 14, marginTop: 30, borderRadius: 7, background: 'rgba(255,255,255,.08)' }}><div style={{ height: 14, width: `${fill * 100}%`, background: C.orange, borderRadius: 7 }} /></div><Mono size={16} col={C.dim} style={{ marginTop: 10 }}>filling time…</Mono></>}
        </div>;
      })}
    </Table>
  );
};
export const T4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tI = w('insight');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 120, top: 100, width: 1680 }}><Say text="And that's exactly what YouTube's policy means by your own insight and perspective." t0={t0} size={56} hot={['insight', 'perspective.']} /></div>
      <Policy src="pol_inauth_c.png" x={260} y={330} w={1400} iw={1450} ih={850} at={t0 + 0.3} t0={t0} hl={[{ x: 100, y: 326, w: 1320, h: 44, at: tI - 1.2 }, { x: 100, y: 370, w: 1000, h: 44, at: tI - 0.5 }]} />
    </Table>
  );
};
export const T5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const tW = w('write'), tL = w('line,'), tC = w('claude'), tR = w('rest.');
  const line = 'Why does everyone think Woodland is foreign?';
  const typed = Math.floor(line.length * p(tW - 0.1, 1.6, (x) => x));
  return (
    <Table light="rgba(200,245,66,.10)">
      <div style={{ position: 'absolute', left: 120, top: 100 }}><Say text="If you can write the question in one line," t0={t0} size={62} hot={['one', 'line,']} /></div>
      <div style={{ position: 'absolute', left: 120, top: 360, width: 1680, height: 150, borderRadius: 24, background: C.card, display: 'flex', alignItems: 'center', padding: '0 50px', boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,.5)' }}>
        <div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 52, color: C.ink, letterSpacing: -1 }}>{line.slice(0, typed)}<span style={{ opacity: Math.floor(f / 15) % 2 ? 1 : 0, color: C.ink }}>|</span></div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 600, display: 'flex', gap: 22, flexWrap: 'wrap', width: 1680 }}>
        {['research', 'script', 'visuals', 'charts', 'edit'].map((s, i) => <Chip key={s} at={tC - 0.1 + i * 0.15} t0={t0} col={C.table2} fg={C.white} size={34}>{s}</Chip>)}
      </div>
      <div style={{ position: 'absolute', left: 120, top: 800 }}><Big at={tC - 0.2} t0={t0} size={84} col={C.lime}>Claude can help you build the rest.</Big></div>
    </Table>
  );
};
// ── END: the free skill
export const Z1: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const tT = w('tool'), tF = w('free'), tS = w('skill.');
  const k = p(tT - 0.2, 0.6, EASE.out);
  return (
    <Table light="rgba(200,245,66,.12)">
      <div style={{ position: 'absolute', left: 120, top: 120, width: 760 }}><Say text="you don't have to take my list on trust." t0={t0} size={66} hot={['trust.']} /></div>
      <div style={{ position: 'absolute', left: 1080, top: 160, width: 600, height: 780, opacity: k, transform: `translateY(${(1 - k) * 100}px) rotate(${mix(10, 3, k) + Math.sin(f / 30) * 0.8}deg)` }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 30, background: C.card, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,.6)' }}>
          <div style={{ height: 170, background: C.lime, padding: '30px 40px', boxSizing: 'border-box' }}>
            <Mono size={22} col={C.ink} style={{ fontWeight: 700, letterSpacing: 3 }}>FREE CLAUDE SKILL</Mono>
            <div style={{ fontFamily: F.disp, fontWeight: 900, fontSize: 64, color: C.ink, marginTop: 10, letterSpacing: -2 }}>niche-scout</div>
          </div>
          <div style={{ padding: 40 }}>
            {['SKILL.md', 'scripts/niche_scout.py', 'NICHES.md', 'README.md'].map((n, i) => <Mono key={n} size={28} col={C.ink} style={{ marginBottom: 16, opacity: p(tF + i * 0.15, 0.3) }}>▸ {n}</Mono>)}
          </div>
          <div style={{ position: 'absolute', left: 40, bottom: 40, fontFamily: F.mono, fontSize: 24, color: C.dim }}>link in the description</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 520 }}><Chip at={tF - 0.1} t0={t0} col={C.lime} size={40}>free · in the description</Chip></div>
    </Table>
  );
};
export const Z2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tS = w('searches'), tSc = w('scores'), tT = w('table');
  const rows = [SPACE[0], SPACE[2], SPACE[3], SPACE[4]];
  const cmd = 'python niche_scout.py "space documentary" "universe explained"';
  const typed = Math.floor(cmd.length * p(t0 + 0.2, 1.4, (x) => x));
  return (
    <Table>
      <div style={{ position: 'absolute', left: 110, top: 80, width: 1700, height: 900, borderRadius: 24, background: '#0B0D0F', border: '2px solid rgba(255,255,255,.1)', boxShadow: '0 40px 90px rgba(0,0,0,.6)', padding: '40px 50px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 30 }}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />)}</div>
        <Mono size={28} col={C.white}><span style={{ color: C.lime }}>$ </span>{cmd.slice(0, typed)}</Mono>
        <Fade at={tS - 0.2} t0={t0}><Mono size={24} col={C.mute} style={{ marginTop: 16 }}>searching this week's uploads… 27 found · reading each channel's recent uploads…</Mono></Fade>
        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '520px 240px 260px 200px', rowGap: 18, fontFamily: F.mono, fontSize: 26 }}>
          {['channel', 'views', "channel's normal", 'score'].map((h, i) => <div key={h} style={{ color: C.dim, opacity: p(tS + 0.3, 0.3) }}>{h}</div>)}
          {rows.map((r, i) => {
            const k = p(tS + 0.6 + i * 0.35, 0.35); const ks = p(tSc + i * 0.15, 0.35, EASE.out);
            return (
              <React.Fragment key={i}>
                <div style={{ color: C.white, opacity: k }}>{r.channel}</div>
                <div style={{ color: C.white, opacity: k }}>{fmt(r.views)}</div>
                <div style={{ color: C.sky, opacity: k }}>{fmt(r.normal)}</div>
                <div style={{ opacity: ks }}><span style={{ background: r.score >= 2 ? C.lime : '#2A3038', color: r.score >= 2 ? C.ink : C.white, padding: '2px 14px', borderRadius: 999, fontWeight: 700 }}>{r.score.toFixed(1)}×</span></div>
              </React.Fragment>
            );
          })}
        </div>
        <Fade at={tT - 0.3} t0={t0} style={{ position: 'absolute', left: 50, bottom: 40 }}><Mono size={24} col={C.lime}>→ report.md written · the table from this video</Mono></Fade>
      </div>
      <Mono size={18} col={C.dim} style={{ position: 'absolute', right: 120, bottom: 30 }}>real output, run 24 Dec 2026 (rows trimmed)</Mono>
    </Table>
  );
};
export const Z3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tI = w('if'), tA = w('answer');
  return (
    <Table>
      <div style={{ position: 'absolute', left: 140, top: 160, width: 1640 }}><Say text="Run it on your niche before you make your first video." t0={t0} size={76} hot={['before']} /></div>
      <Fade at={tI - 0.3} t0={t0}><div style={{ position: 'absolute', left: 140, top: 560, width: 1640, padding: '40px 50px', boxSizing: 'border-box', background: C.table2, borderRadius: 26, borderLeft: `14px solid ${C.orange}` }}>
        <Say text="If nothing scores above its normal this week, that's your answer too." t0={t0} from={tI - 0.1} size={52} hot={['nothing', 'answer']} hotCol={C.orange} />
      </div></Fade>
    </Table>
  );
};
export const Z4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tM = w('make'), tT = w('then');
  return (
    <Table light="rgba(200,245,66,.12)">
      <div style={{ position: 'absolute', left: 160, top: 200 }}>
        <Big at={t0 + 0.1} t0={t0} size={110}>Pick one question.</Big>
        <Big at={tM - 0.2} t0={t0} size={110} style={{ marginTop: 30 }}>Make one video,</Big>
        <Big at={tT - 0.2} t0={t0} size={110} col={C.lime} style={{ marginTop: 30 }}>then make the next one different.</Big>
      </div>
    </Table>
  );
};
