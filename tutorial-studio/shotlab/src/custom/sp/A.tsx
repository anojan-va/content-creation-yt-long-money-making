// Video 8 shots: cold open, prompt 1 (outlier finder), prompt 2 (the detail only you know)
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo } from 'remotion';
import { C, D, F, EASE, mix, sp, useShot, Ground, Say, Fade, Pop, Mono, Note, Loop, Strike, Arrow, Tick, Card, Typed, Sheet, Chip, Lines, Count, TITLES, hash } from './sp';
import type { ShotP } from './sp';

// ── section intro: the numbered card rises out of the recipe box
export const Intro: React.FC<ShotP & { n: number; sub: string }> = ({ t0, n, sub }) => {
  const { p } = useShot(t0);
  const k = p(t0, 0.7, EASE.out);
  return (
    <Ground>
      {/* the box */}
      <div style={{ position: 'absolute', left: 360, right: 360, bottom: -40, height: 300, background: '#7A4A2A', borderRadius: '18px 18px 0 0', boxShadow: '0 -10px 40px rgba(0,0,0,.4)', zIndex: 3 }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 26, background: '#8F5A35', borderRadius: '18px 18px 0 0' }} />
        <div style={{ position: 'absolute', left: '50%', top: 90, width: 180, height: 40, marginLeft: -90, borderRadius: 8, border: `4px solid ${C.card2}`, opacity: 0.7 }} />
      </div>
      <Card w={1060} h={560} n={n} style={{ left: 430, top: mix(820, 210, k), transform: `rotate(${mix(4, -1.2, k)}deg)`, zIndex: 2 }} ruled>
        <div style={{ ...D(112, 800), color: C.ink, lineHeight: 1.0, marginTop: 30 }}>{TITLES[n - 1]}</div>
        <Note at={t0 + 0.6} t0={t0} size={56} col={C.berry} rot={-2} style={{ left: 0, top: 290 }}>{sub}</Note>
      </Card>
    </Ground>
  );
};

// ── COLD
export const K1: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const send = p(3.3, 0.3);
  return (
    <Ground tone="deep">
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 260, top: 380, width: 1400 }}>
        <Mono size={28} col={C.mute} style={{ marginBottom: 18 }}>the prompt most channels start with</Mono>
        <div style={{ background: '#16302C', border: `2px solid rgba(247,240,225,.18)`, borderRadius: 28, padding: '34px 40px', display: 'flex', alignItems: 'center', gap: 30 }}>
          <div style={{ flex: 1 }}><Typed lines={['Write me a YouTube script about [the topic]']} t0={t0} at={0.25} cps={22} size={44} col={C.cream} /></div>
          <div style={{ width: 84, height: 84, borderRadius: 42, background: send > 0 ? C.tan : 'rgba(247,240,225,.15)', transform: `scale(${1 + Math.sin(send * Math.PI) * 0.18})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width={40} height={40} viewBox="0 0 40 40"><path d="M20 32 V8 M9 18 L20 7 L31 18" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </Fade>
    </Ground>
  );
};
export const K2: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const same = w('same');
  return (
    <Ground tone="deep">
      {[0, 1, 2, 3, 4].map((i) => {
        const k = p(t0 + 0.25 + i * 0.22, 0.5, EASE.out);
        const a = (i - 2) * 9 * k;
        return (
          <Sheet key={i} w={420} h={540} head="SCRIPT" headCol={C.ink2} style={{ left: 750 + (i - 2) * 250 * k, top: 300 + Math.abs(i - 2) * 30 * k, transform: `rotate(${a}deg)`, opacity: Math.min(1, k * 3), zIndex: 5 - Math.abs(i - 2) }}>
            <div style={{ fontFamily: F.mono, fontSize: 24, color: C.ink, marginBottom: 20 }}>"In today's video, we're going to…"</div>
            <Lines n={9} seed={1} />
          </Sheet>
        );
      })}
      <Note at={same - 0.1} t0={t0} size={70} col={C.tan} rot={-4} style={{ left: 600, top: 120 }}>same prompt → same script</Note>
    </Ground>
  );
};
export const K3: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const ev = w('everyone');
  return (
    <Ground tone="deep">
      <div style={{ position: 'absolute', left: 90, top: 330, display: 'grid', gridTemplateColumns: 'repeat(10, 120px)', gap: 18 }}>
        {Array.from({ length: 40 }, (_, i) => {
          const k = p(ev + hash(i, 3) * 1.4, 0.3, EASE.out);
          return <div key={i} style={{ height: 150, background: '#FFFDF7', borderRadius: 4, opacity: k * 0.9, transform: `scale(${mix(0.6, 1, k)})`, padding: 10 }}><div style={{ height: 10, background: C.ink2, borderRadius: 4, width: '80%', marginBottom: 10 }} /><Lines n={5} gap={9} seed={2} /></div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 90, top: 110 }}><Say text="It gives everyone else who typed it." t0={t0} size={84} hot={['everyone']} /></div>
    </Ground>
  );
};
export const K4: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const ch = w('channel');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 100, top: 120 }}><Say text="Every video on this channel" t0={t0} size={86} hot={['every']} /></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', gap: 22 }}>
        {[1, 2, 3, 4, 5, 6, 7].map((i) => {
          const k = p(t0 + 0.4 + i * 0.12, 0.45, EASE.out);
          return (
            <div key={i} style={{ width: 236, opacity: k, transform: `translateY(${(1 - k) * 80}px) rotate(${(hash(i, 5) - 0.5) * 5}deg)` }}>
              <Img src={sp(`th${i}.jpg`)} style={{ width: 236, height: 133, objectFit: 'cover', borderRadius: 8, boxShadow: '0 16px 30px rgba(0,0,0,.4)' }} />
              <div style={{ ...D(30, 750), color: C.cream, marginTop: 12, textAlign: 'center' }}>video {i}</div>
            </div>
          );
        })}
      </div>
      <Note at={ch + 0.6} t0={t0} size={60} col={C.tan} rot={-2} style={{ left: 640, top: 700 }}>7 prompts each, in order</Note>
    </Ground>
  );
};
export const K5: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const one = w('one'), sev = w('seven');
  const k = p(sev, 0.5, EASE.out);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 380, top: 200, ...D(560, 800), color: C.mute, opacity: 1 - k * 0.6 }}>
        1<Strike at={one + 0.2} t0={t0} sw={14} />
      </div>
      <div style={{ position: 'absolute', left: 1000, top: 200, ...D(560, 800, true), color: C.tan, opacity: k, transform: `scale(${mix(1.5, 1, k)})` }}>7</div>
      <div style={{ position: 'absolute', left: 1000, top: 830, ...D(56, 600, true), color: C.cream, opacity: p(sev + 0.4) }}>in order.</div>
    </Ground>
  );
};
const PIPE = ['find the topic', 'the story', 'the hook', 'template check', 'receipts', 'shot list', 'upload check'];
export const K6: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const fi = w('finding'), last = w('check');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 160 }}><Say text="from finding the topic to the last check before upload" t0={t0} size={70} hot={['finding', 'check']} style={{ width: 1600 }} /></div>
      <div style={{ position: 'absolute', left: 200, right: 200, top: 600, height: 8, background: 'rgba(247,240,225,.15)', borderRadius: 4 }}>
        <div style={{ height: 8, background: C.tan, borderRadius: 4, width: `${p(fi, last - fi + 0.3, EASE.inOut) * 100}%` }} />
      </div>
      {PIPE.map((s, i) => {
        const x = 200 + (i * 1520) / 6, at = fi + ((last - fi) * i) / 6;
        const k = p(at, 0.35, EASE.out);
        return (
          <div key={i} style={{ position: 'absolute', left: x - 110, top: 560, width: 220, textAlign: 'center', opacity: k }}>
            <div style={{ width: 88, height: 88, margin: '0 auto', borderRadius: 44, background: C.card, ...D(46, 800), color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${mix(0.4, 1, k)})` }}>{i + 1}</div>
            <div style={{ fontFamily: F.hand, fontWeight: 700, fontSize: 36, color: C.cream, marginTop: 18 }}>{s}</div>
          </div>
        );
      })}
    </Ground>
  );
};
// seven cards stacked like a hand of recipe cards
export const Hand: React.FC<{ t0: number; at: number; lift?: number; liftAt?: number; dimOthers?: number; faceDown?: boolean; shake?: number }> = ({ t0, at, lift, liftAt, dimOthers = 0, faceDown, shake = 0 }) => {
  const { p, f } = useShot(t0);
  return (
    <>
      {[1, 2, 3, 4, 5, 6, 7].map((n) => {
        const k = p(at + n * 0.1, 0.5, EASE.out);
        const isLift = lift === n;
        const up = isLift ? p(liftAt ?? at + 0.9, 0.5, EASE.out) : 0;
        const sh = isLift && shake ? Math.sin(f * 1.6) * 7 * shake * up * Math.max(0, 1 - f / 75) : 0;
        return (
          <Card key={n} w={300} h={420} n={n} tabX={22} ruled={!faceDown} dim={!isLift && dimOthers ? dimOthers * 0.55 : 0}
            style={{ left: 115 + (n - 1) * 250 + sh, top: mix(1100, 430, k) - up * 170, transform: `rotate(${(n - 4) * 2.2 * (1 - up)}deg) scale(${1 + up * 0.18})`, zIndex: isLift ? 20 : n }}>
            {faceDown ? <div style={{ ...D(160, 800), color: C.ink2, opacity: 0.25, textAlign: 'center', marginTop: 40 }}>?</div>
              : <div style={{ ...D(36, 750), color: C.ink, lineHeight: 1.08, width: 220 }}>{TITLES[n - 1]}</div>}
          </Card>
        );
      })}
    </>
  );
};
export const K7: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const wd = w('word'), pr = w('produced');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 100 }}><Say text="all seven, word for word" t0={t0} size={84} hot={['word']} /></div>
      <Hand t0={t0} at={t0 + 0.2} />
      <Pop at={wd} t0={t0} rot={-4} style={{ position: 'absolute', left: 1230, top: 120 }}><Chip size={34}>the full prompt</Chip></Pop>
      <Pop at={pr} t0={t0} rot={3} style={{ position: 'absolute', left: 1230, top: 215 }}><Chip size={34} bg={C.mint}>+ what it really made</Chip></Pop>
    </Ground>
  );
};
export const K8: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const cg = w('caught');
  return (
    <Ground>
      <Hand t0={t0} at={t0 - 0.8} lift={4} dimOthers={1} shake={1} />
      <Note at={cg} t0={t0} size={70} col={C.berry} rot={-4} style={{ left: 980, top: 110 }}>caught me copying myself</Note>
      <Arrow x1={1060} y1={220} x2={960} y2={320} at={cg + 0.5} t0={t0} col={C.berry} />
    </Ground>
  );
};
export const K9: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const kp = w('keep');
  const g = p(kp, 0.6);
  return (
    <Ground tone="deep">
      <div style={{ position: 'absolute', left: 150, top: 100 }}><Say text="the one I'd keep if I could only keep one" t0={t0} size={76} hot={['one']} /></div>
      <Hand t0={t0} at={t0 - 3} faceDown />
      <div style={{ position: 'absolute', left: 120, right: 120, top: 360, height: 560, borderRadius: 30, boxShadow: `0 0 ${120 * g}px ${30 * g}px rgba(255,122,47,${0.25 * g}) inset` }} />
      <Note at={kp + 0.3} t0={t0} size={60} col={C.tan} rot={-3} style={{ left: 760, top: 900 }}>…at the end</Note>
    </Ground>
  );
};
export const K10: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const fr = w('free'), ps = w('pause');
  return (
    <Ground>
      <Fade at={t0} t0={t0} dy={60} style={{ position: 'absolute', left: 300, top: 230 }}>
        <Sheet w={640} h={640} head="seven-prompts.md" headCol={C.ink}>
          {TITLES.map((t, i) => <div key={i} style={{ fontFamily: F.mono, fontSize: 28, color: C.ink, margin: '14px 0' }}><span style={{ color: C.tan }}>## {i + 1}.</span> {t}</div>)}
        </Sheet>
      </Fade>
      <Pop at={fr} t0={t0} rot={-6} style={{ position: 'absolute', left: 1040, top: 330 }}><div style={{ ...D(150, 800), color: C.tan }}>FREE</div></Pop>
      <Fade at={fr + 0.3} t0={t0} style={{ position: 'absolute', left: 1050, top: 520 }}><div style={{ ...D(60, 600, true), color: C.cream }}>in the description</div></Fade>
      <Fade at={ps - 0.3} t0={t0} style={{ position: 'absolute', left: 1050, top: 640, display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ position: 'relative', display: 'flex', gap: 14 }}><div style={{ width: 26, height: 90, background: C.cream, borderRadius: 4 }} /><div style={{ width: 26, height: 90, background: C.cream, borderRadius: 4 }} /><Strike at={ps} t0={t0} sw={10} style={{ transform: 'rotate(-30deg)' }} /></div>
        <div style={{ fontFamily: F.hand, fontWeight: 700, fontSize: 52, color: C.cream }}>no need to pause</div>
      </Fade>
    </Ground>
  );
};

// ── PROMPT 1: the outlier finder
const TREND = ['AI tools to try in 2027', '10 ChatGPT tricks', 'passive income ideas', 'faceless channel ideas', 'best AI video apps'];
export const A2: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const tr = w('trending'), sm = w('same');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 120, top: 90 }}><Say text="trending means everybody already has the same list" t0={t0} from={tr + 1} size={66} hot={['same']} style={{ width: 1700 }} /></div>
      {[0, 1, 2, 3].map((i) => {
        const k = p(tr + i * 0.35, 0.5, EASE.out);
        return (
          <Sheet key={i} w={380} h={500} head="TRENDING TOPICS" headCol={C.ink2} style={{ left: 120 + i * 430, top: mix(1080, 400, k), transform: `rotate(${(i - 1.5) * 1.5}deg)` }}>
            {TREND.map((s, j) => <div key={j} style={{ fontFamily: F.mono, fontSize: 24, color: C.ink, padding: '14px 0', borderBottom: '2px solid rgba(30,36,33,.08)' }}>{j + 1}. {s}</div>)}
          </Sheet>
        );
      })}
      {[0, 1, 2, 3].map((i) => <Loop key={i} x={110 + i * 430} y={470} w={400} h={70} at={sm + i * 0.12} t0={t0} col={C.berry} sw={5} />)}
    </Ground>
  );
};
const P1 = ['Take every upload in my niche [NICHE]', 'from the last 7 days.', "Compare each one to its own channel's", 'normal views (median of its last 10).', 'Show me the ones doing more than', '3x their normal, sorted by score.', "Don't guess numbers."];
export const PromptCard: React.FC<{ t0: number; n: number; lines: string[]; at?: number; hi?: Record<number, number>; cps?: number; w?: number; h?: number; x?: number; y?: number; size?: number }> = ({ t0, n, lines, at, hi, cps = 60, w = 1180, h = 720, x = 120, y = 220, size = 32 }) => {
  const { p } = useShot(t0); const k = p(t0, 0.55, EASE.out);
  return (
    <Card w={w} h={h} n={n} title={`Prompt ${n}: ${TITLES[n - 1]}`} style={{ left: x, top: mix(y + 200, y, k), opacity: k, transform: 'rotate(-0.8deg)' }}>
      <Typed lines={lines} t0={t0} at={at ?? t0 + 0.3} cps={cps} hi={hi} size={size} />
    </Card>
  );
};
export const A3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tk = w('take'), cm = w('compare'), th = w('three');
  return (
    <Ground>
      <PromptCard t0={t0} n={1} lines={P1} at={t0 + 1.4} cps={26} hi={{ 0: tk, 2: cm, 3: cm + 1, 4: th - 0.4, 5: th }} />
      <Note at={cm + 0.6} t0={t0} size={50} col={C.cream} rot={-3} style={{ left: 1380, top: 380 }}>{'its own normal,\nnot the big channels'}</Note>
      <Note at={th + 0.4} t0={t0} size={58} col={C.tan} rot={2} style={{ left: 1400, top: 640 }}>{'3x or more\n= proven topic'}</Note>
    </Ground>
  );
};
export const A4: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const bc = w('bonnie'), n = w('252');
  const k = p(n, 0.5, EASE.out);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 130, top: 100 }}><Chip bg={C.mint} size={28}>REAL RESULT · research for video 6 · checked 24 Dec 2026</Chip></Fade>
      <Fade at={bc - 0.2} t0={t0} dy={40} style={{ position: 'absolute', left: 130, top: 200, width: 1660 }}>
        <Sheet w={1660} h={300} style={{ position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 230px 230px', gap: 20, fontFamily: F.mono, fontSize: 24, color: C.ink2, paddingBottom: 12, borderBottom: '2px solid rgba(30,36,33,.12)' }}><div>VIDEO</div><div>VIEWS (4 DAYS)</div><div>CHANNEL NORMAL</div></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 230px 230px', gap: 20, alignItems: 'center', paddingTop: 26 }}>
            <div><div style={{ ...D(44, 700), color: C.ink }}>What Actually Happened to Bonnie and Clyde? 3D Analysis</div><Mono size={24} style={{ marginTop: 8 }}>RED STEP · faceless 3D history</Mono></div>
            <div style={{ ...D(54, 800), color: C.ink }}><Count to={203651} at={bc} t0={t0} /></div>
            <div style={{ ...D(54, 800), color: C.ink2 }}>808</div>
          </div>
        </Sheet>
      </Fade>
      <div style={{ position: 'absolute', left: 130, top: 600, display: 'flex', alignItems: 'baseline', gap: 40, opacity: p(n - 0.6) }}>
        <div style={{ ...D(70, 600), color: C.mute }}>203,651 ÷ 808 =</div>
        <div style={{ ...D(300, 800, true), color: C.mint, transform: `scale(${mix(1.4, 1, k)})`, transformOrigin: 'left bottom' }}><Count to={252} at={n} t0={t0} dur={0.9} />×</div>
      </div>
      <Note at={n + 1.2} t0={t0} size={54} col={C.tan} rot={-3} style={{ left: 1150, top: 900 }}>its channel's usual views</Note>
    </Ground>
  );
};
export const A5: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const sm = w('small'), nv = w('nerve.');
  const k = p(t0 + 0.2, 1.2, EASE.out);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 140, bottom: 160, display: 'flex', alignItems: 'flex-end', gap: 120 }}>
        <div style={{ textAlign: 'center' }}><div style={{ width: 200, height: 3 + 2.6 * k, background: C.cream, borderRadius: 4 }} /><Mono size={26} col={C.cream} style={{ marginTop: 14 }}>normal: 808</Mono></div>
        <div style={{ textAlign: 'center' }}><div style={{ width: 200, height: 660 * k, background: C.mint, borderRadius: 8 }} /><Mono size={26} col={C.cream} style={{ marginTop: 14 }}>this video: 203,651</Mono></div>
      </div>
      <div style={{ position: 'absolute', left: 860, top: 260 }}>
        <Say text="Not a big channel." t0={t0} size={96} />
        <div style={{ height: 30 }} />
        <Note at={sm} t0={t0} size={84} col={C.tan} rot={-3} style={{ position: 'relative' }}>{'a small one'}</Note>
        <Note at={nv - 0.4} t0={t0} size={84} col={C.mint} rot={-2} style={{ position: 'relative', marginTop: 20 }}>{'that hit a nerve.'}</Note>
      </div>
    </Ground>
  );
};
export const A6: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const pv = w('proves'), nt = w('not');
  return (
    <Ground tone="cream">
      <div style={{ position: 'absolute', left: 185, top: 170 }}><Say text="That's the kind of topic you want," t0={t0} size={60} col={C.ink2} weight={500} /></div>
      <div style={{ position: 'absolute', left: 180, top: 330, width: 1560 }}>
        <Say text="It proves people care," t0={t0} from={pv - 0.3} size={120} col={C.ink} hot={['care']} hotCol={C.mintD} />
        <div style={{ height: 30 }} />
        <Say text="not just big channels." t0={t0} from={nt - 0.3} size={120} col={C.ink2} weight={500} italic />
      </div>
      <div style={{ position: 'absolute', left: 1580, top: 290 }}><Tick at={pv + 0.4} t0={t0} size={140} col={C.mintD} /></div>
    </Ground>
  );
};

// ── PROMPT 2: the detail only you know
export const B2: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const av = w('average');
  const k = p(t0 + 0.2, 1.4, EASE.inOut);
  const pts = Array.from({ length: 61 }, (_, i) => { const x = i / 60; return `${260 + x * 1400},${900 - 560 * Math.exp(-((x - 0.5) ** 2) / 0.02)}`; }).join(' ');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 140, top: 90 }}><Say text="ask for a story, get the most average version" t0={t0} size={66} hot={['average']} style={{ width: 1700 }} /></div>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        <line x1={240} y1={905} x2={1680} y2={905} stroke="rgba(247,240,225,.3)" strokeWidth={3} />
        <polyline points={pts} fill="none" stroke={C.cream} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} strokeLinejoin="round" />
        <circle cx={960} cy={340} r={22 * p(av, 0.35, EASE.out)} fill={C.tan} />
      </svg>
      <Note at={av + 0.1} t0={t0} size={56} col={C.tan} rot={-2} style={{ left: 1010, top: 250 }}>what everyone gets</Note>
      <Mono size={24} col={C.mute} style={{ position: 'absolute', left: 260, top: 930 }}>rare</Mono>
      <Mono size={24} col={C.mute} style={{ position: 'absolute', left: 1600, top: 930 }}>rare</Mono>
    </Ground>
  );
};
const P2 = ['Write a story about [TOPIC] in six beats.', 'Build it around this real detail', 'from my life: [YOUR DETAIL]', 'The detail must matter to the ending.'];
export const B3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const jb = w('job'), lm = w('limit.');
  return (
    <Ground>
      <PromptCard t0={t0} n={2} lines={P2} at={t0 + 0.3} cps={75} y={230} />
      <Pop at={jb} t0={t0} rot={-5} style={{ position: 'absolute', left: 1380, top: 330 }}><Chip size={40} bg={C.cream}>a job</Chip></Pop>
      <Pop at={lm} t0={t0} rot={4} style={{ position: 'absolute', left: 1420, top: 450 }}><Chip size={40}>a limit</Chip></Pop>
    </Ground>
  );
};
const BEATS = ['ordinary place', 'small wrong', 'explained away', 'comes back closer', 'someone confirms', 'one last image'];
export const B4: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const dt = w('detail'), hb = w('habit,'), sd = w('sound,'), pl = w('place.');
  const g = p(dt, 0.5);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 120, right: 120, top: 150, display: 'flex', gap: 22 }}>
        {BEATS.map((b, i) => {
          const k = p(t0 + i * 0.12, 0.4, EASE.out);
          return <div key={i} style={{ flex: 1, height: 190, background: C.card, borderRadius: 10, padding: 20, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}><div style={{ ...D(60, 800), color: C.tan }}>{i + 1}</div><div style={{ ...D(32, 650), color: C.ink, marginTop: 6 }}>{b}</div></div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 460, top: 450, width: 1000, height: 200, borderRadius: 20, border: `5px dashed ${C.mint}`, boxShadow: `0 0 ${80 * g}px rgba(125,224,180,${0.35 * g})`, opacity: g, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ ...D(66, 750, true), color: C.mint }}>+ one detail only you know</div>
      </div>
      {[[hb, 'a real habit', 330], [sd, 'a real sound', 820], [pl, 'a real place', 1300]].map(([t, s, x], i) => (
        <Note key={i} at={(t as number) - 0.3} t0={t0} size={64} col={C.cream} rot={(i - 1) * 3} style={{ left: x as number, top: 760 }}>{s as string}</Note>
      ))}
    </Ground>
  );
};
export const B5: React.FC<ShotP> = ({ t0 }) => {
  const { p, f, w } = useShot(t0);
  const nt = w('not'), tp = w('topic.');
  const k = p(t0 + 0.2, 0.8, EASE.out);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 120, top: 90 }}><Say text="build the story around that detail, not the topic" t0={t0} size={64} hot={['detail,', 'detail']} hotCol={C.mint} style={{ width: 1700 }} /></div>
      <div style={{ position: 'absolute', left: 760, top: 440, width: 400, height: 400, borderRadius: 200, background: C.mint, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', transform: `scale(${mix(0.4, 1, k)})` }}>
        <div style={{ ...D(56, 800), color: C.ink, lineHeight: 1.05 }}>YOUR<br />DETAIL</div>
      </div>
      {BEATS.map((b, i) => {
        const a = (i / 6) * Math.PI * 2 + f / 220;
        const r = 360 * k;
        return <div key={i} style={{ position: 'absolute', left: 960 + Math.cos(a) * r * 1.35 - 26, top: 640 + Math.sin(a) * r * 0.78 - 26, width: 52, height: 52, borderRadius: 26, background: C.card, ...D(30, 800), color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</div>;
      })}
      <div style={{ position: 'absolute', left: 1560, top: 860, opacity: p(nt - 0.2), transform: `translateX(${p(tp, 0.6) * 80}px)` }}>
        <div style={{ position: 'relative', ...D(56, 650), color: C.mute }}>topic<Strike at={tp} t0={t0} /></div>
      </div>
    </Ground>
  );
};
export const B6: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const cl = w('closet'), nb = w('neighbor');
  const k = p(t0, 0.5, EASE.out);
  return (
    <Ground tone="deep">
      <div style={{ position: 'absolute', left: 90, top: 170, width: 1100, height: 619, borderRadius: 12, overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,.5)', opacity: k, transform: `rotate(-1deg) scale(${mix(0.92, 1, k)})` }}>
        <OffthreadVideo src={sp('knock.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <Fade at={t0 + 0.2} t0={t0} style={{ position: 'absolute', left: 100, top: 820 }}><Mono size={26} col={C.mute}>"The Second Knock" · the horror video's story, video 4</Mono></Fade>
      <Note at={cl - 0.2} t0={t0} size={54} col={C.tan} rot={-3} style={{ left: 1250, top: 260 }}>{'a closet that\nnever quite shuts'}</Note>
      <Note at={nb - 0.3} t0={t0} size={54} col={C.mint} rot={2} style={{ left: 1260, top: 540 }}>{'a neighbour whose TV\nyou hear through the floor'}</Note>
    </Ground>
  );
};
export const B7: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const sm = w('small,'), br = w('boring,'), rl = w('real.'), kn = w('knock');
  return (
    <Ground tone="cream">
      {[[sm, 'Small.', 0], [br, 'Boring.', 1], [rl, 'Real.', 2]].map(([t, s, i]) => (
        <Pop key={i as number} at={(t as number) - 0.1} t0={t0} rot={((i as number) - 1) * -3} style={{ position: 'absolute', left: 120 + (i as number) * 600, top: 300 }}>
          <div style={{ ...D(160, 800, (i as number) === 2), color: (i as number) === 2 ? C.mintD : C.ink }}>{s as string}</div>
        </Pop>
      ))}
      <Fade at={kn - 0.6} t0={t0} style={{ position: 'absolute', left: 140, top: 640 }}><div style={{ ...D(64, 600, true), color: C.ink2 }}>That's what made "The Second Knock" believable.</div></Fade>
    </Ground>
  );
};
export const B8: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const bt = w('beats.'), inv = w('invent'), yr = w('yours.');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 120, top: 200, width: 800, height: 620, borderRadius: 20, background: 'rgba(247,240,225,.06)', padding: 50 }}>
        <Chip size={30} bg={C.cream}>CLAUDE</Chip>
        <div style={{ ...D(76, 700), color: C.cream, marginTop: 50, opacity: p(t0 + 0.2) }}>writes the beats <Tick at={bt} t0={t0} size={70} /></div>
        <div style={{ ...D(76, 700), color: C.mute, marginTop: 40, opacity: p(inv - 0.2), position: 'relative', display: 'inline-block' }}>invents your detail<Strike at={inv + 0.3} t0={t0} sw={9} /></div>
      </div>
      <div style={{ position: 'absolute', left: 1000, top: 200, width: 800, height: 620, borderRadius: 20, background: C.card, padding: 50, opacity: p(inv) }}>
        <Chip size={30}>YOU</Chip>
        <Note at={inv + 0.4} t0={t0} size={110} col={C.ink} rot={-3} style={{ left: 50, top: 170 }}>the detail.</Note>
        <Note at={yr - 0.6} t0={t0} size={64} col={C.berry} rot={-2} style={{ left: 60, top: 400 }} under>that part is yours</Note>
      </div>
    </Ground>
  );
};
