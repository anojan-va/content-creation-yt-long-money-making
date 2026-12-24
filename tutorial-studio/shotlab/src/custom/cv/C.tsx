// Video 5 shots: "rhythm", "check", "showcase", "rules", "end".
import React from 'react';
import { Img } from 'remotion';
import D from '../cv_data.json';
import { C, F, EASE, mix, cv, useShot, Sheet, Halftone, Ink, Mono, Hi, Stamp, Chip, Count, Phone, Card, Arrow, Term, Ticks, Clue } from './cv';
import type { ShotP } from './cv';

const CREDIT = 'Short by @buildtangle';
const SW = D.sWords as [string, number][];
const WIN = 14; // seconds of our Short shown on the word rulers
const WordRuler: React.FC<{ x: number; y: number; w: number; t0: number; at: number }> = ({ x, y, w, t0, at }) => {
  const { p } = useShot(t0);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: 60 }}>
      {SW.filter(([, s]) => s < WIN).map(([word, s], i) => (
        <span key={i} style={{ position: 'absolute', left: (s / WIN) * w, top: (i % 3) * 30, fontFamily: F.mono, fontSize: 20, color: C.ink, opacity: 0.75 * p(at + s * 0.04, 0.3), whiteSpace: 'nowrap' }}>{word.replace(/[.,]/g, '')}</span>
      ))}
    </div>
  );
};

// ── RHYTHM ────────────────────────────────────────────────────────────
export const R1: React.FC<ShotP> = ({ t0 }) => (
  <Sheet tone="ink">
    <div style={{ position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center' }}>
      <Ink at={t0 + 0.1} t0={t0} size={170} col={C.yel} under={C.pink}>But here's the catch.</Ink>
    </div>
    <Clue n={4} />
  </Sheet>
);
export const R2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const met = w('metronome'), off = w('off');
  const ticks = Array.from({ length: 5 }, (_, i) => (i + 1) * 2.5);
  const swing = Math.sin(f / 7.5) * 28;
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 110 }}><Ink at={w('cut')} t0={t0} size={88} col={C.ink}>Cut every 2.5 s, like a metronome…</Ink></div>
      <div style={{ position: 'absolute', left: 1700, top: 30, width: 0, height: 0 }}>
        <div style={{ position: 'absolute', left: -90, top: 180, width: 180, height: 150, background: C.ink, clipPath: 'polygon(30% 0, 70% 0, 100% 100%, 0 100%)', opacity: p(met - 0.3, 0.3) }} />
        <div style={{ position: 'absolute', left: -4, top: 10, width: 8, height: 250, background: C.pink, transformOrigin: '50% 100%', transform: `rotate(${swing}deg)`, opacity: p(met - 0.3, 0.3) }} />
      </div>
      <WordRuler x={120} y={640} w={1680} t0={t0} at={t0 + 0.2} />
      {ticks.map((c, i) => <div key={i} style={{ position: 'absolute', left: 120 + (c / WIN) * 1680 - 3, top: 470, width: 6, height: 150, borderRadius: 3, background: C.pink, opacity: p(met + i * 0.1, 0.2) }} />)}
      <div style={{ position: 'absolute', left: 120, top: 430, fontFamily: F.mono, fontSize: 22, color: C.mute }}>our Short's first 14 s · cuts on a timer</div>
      <Stamp text="FEELS OFF" at={off} t0={t0} x={1450} y={880} rot={-6} size={80} />
    </Sheet>
  );
};
export const R3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, t } = useShot(t0);
  const but = w('but');
  const flash = Math.max(0, 1 - Math.abs(t - but) * 4);
  return (
    <Sheet>
      {/* their clip lined up so its real cut at 10.4 s lands as our narration says "but" */}
      <Phone src="ref.mp4" x={240} y={110} h={800} from={10.4 - (but - t0)} t0={t0} tint={C.pink} credit={CREDIT} />
      <div style={{ position: 'absolute', left: 240 - 12, top: 110 - 12, width: 800 * 9 / 16 + 24, height: 824, borderRadius: 38, border: `10px solid ${C.yel}`, opacity: flash }} />
      <div style={{ position: 'absolute', left: 880, top: 220 }}><Ink at={w('follow')} t0={t0} size={100} col={C.ink}>Their cuts follow</Ink></div>
      <div style={{ position: 'absolute', left: 880, top: 350 }}><Ink at={w('voice')} t0={t0} size={100}>the voice.</Ink></div>
      <div style={{ position: 'absolute', left: 880, top: 560, display: 'flex', alignItems: 'center', gap: 24, opacity: p(but - 0.1, 0.2) }}>
        <Chip at={but - 0.1} t0={t0} col={C.pink} size={44}>"But…"</Chip><Mono size={34}>→ cut</Mono>
      </div>
    </Sheet>
  );
};
export const R4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const snap = w('turn');
  const cuts = D.ourCutWords as [number, string][];
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 110 }}><Ink at={w('puts')} t0={t0} size={88}>Every cut on its turn word.</Ink></div>
      <WordRuler x={120} y={640} w={1680} t0={t0} at={t0 - 2} />
      {cuts.map(([c, word], i) => {
        const from = (i + 1) * 2.5; const k = p(snap + i * 0.12, 0.6, EASE.snappy); const x = mix(from, c, k);
        return <div key={i}>
          <div style={{ position: 'absolute', left: 120 + (x / WIN) * 1680 - 3, top: 470, width: 6, height: 150, borderRadius: 3, background: k > 0.9 ? C.blue : C.pink }} />
          <div style={{ position: 'absolute', left: 120 + (c / WIN) * 1680 - 60, top: 400, width: 120, textAlign: 'center', fontFamily: F.mono, fontSize: 22, color: C.blue, opacity: p(snap + i * 0.12 + 0.5, 0.3) }}>{word.replace(/[.,]/g, '')}</div>
        </div>;
      })}
      <div style={{ position: 'absolute', left: 120, top: 760, opacity: p(w('timings'), 0.3) }}><Chip at={w('timings')} t0={t0} col={C.ink} size={30}>from the voiceover's word timings</Chip></div>
    </Sheet>
  );
};
export const R5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const om = w('median'), th = w('against');
  const bin = (a: number[]) => Array.from({ length: 8 }, (_, i) => a.filter((s) => s >= i && s < i + 1).length / a.length);
  const rb = bin(D.refShots), ob = bin(D.ourShots);
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 150, top: 160, display: 'flex', gap: 120 }}>
        <div><Mono size={28} col={C.blue}>OURS · median shot</Mono><Ink at={om} t0={t0} size={200}>2.7 s</Ink></div>
        <div><Mono size={28} col={C.pink}>THEIRS · median shot</Mono><Ink at={th} t0={t0} size={200} col={C.pink} under={C.blue}>2.4 s</Ink></div>
      </div>
      <div style={{ position: 'absolute', left: 150, top: 560, display: 'flex', alignItems: 'flex-end', gap: 30, height: 300 }}>
        {rb.map((v, i) => <div key={i} style={{ position: 'relative', width: 150, height: 300 }}>
          <div style={{ position: 'absolute', bottom: 34, left: 0, width: 150, height: v * 620 * p(th, 0.5), background: C.pinkT, borderRadius: '6px 6px 0 0' }} />
          <div style={{ position: 'absolute', bottom: 34, left: 30, width: 90, height: ob[i] * 620 * p(om, 0.5), background: C.blue, opacity: 0.85, borderRadius: '6px 6px 0 0' }} />
          <Mono size={20} col={C.mute} style={{ position: 'absolute', bottom: 0, width: 150, textAlign: 'center' }}>{i}–{i + 1}s</Mono></div>)}
      </div>
      <div style={{ position: 'absolute', left: 1450, top: 600, width: 400 }}><Ink at={w('familiar')} t0={t0} size={56} col={C.ink} weight={600}>familiar, not the same</Ink></div>
    </Sheet>
  );
};

// ── CHECK ─────────────────────────────────────────────────────────────
export const X1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet tone="blue">
      <div style={{ position: 'absolute', left: 150, top: 300 }}><Ink at={t0 + 0.1} t0={t0} size={150} col="#fff" under={C.pink}>Problem solved, right?</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 480 }}><Ink at={w('not')} t0={t0} size={150} col={C.yel} under={C.pink}>Not quite.</Ink></div>
      <Clue n={5} />
    </Sheet>
  );
};
export const X2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const sn = w('sneaking');
  const para = 'So you move it into the shade, where a breeze can reach it, because moving air dries the clay faster.'.split(' ');
  const sneak: Record<number, string> = { 2: 'just', 7: 'technically', 13: "there's a problem", 17: 'sufficient' };
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 150, top: 120 }}><Ink at={w('words', w('their'))} t0={t0} size={80} col={C.ink}>Their words sneak back in.</Ink></div>
      <Card x={150} y={330} w={1620} h={520} at={t0 + 0.1} t0={t0} shadow={C.blue}>
        <div style={{ fontFamily: F.mono, fontSize: 44, lineHeight: 1.9, color: C.blue }}>
          {para.map((x, i) => {
            const s = sneak[i]; const k = s ? p(sn + Object.keys(sneak).indexOf(String(i)) * 0.35, 0.4, EASE.snappy) : 0;
            return <span key={i}>{x} {s && <span style={{ display: 'inline-block', color: C.pink, background: C.pinkT, padding: '0 8px', borderRadius: 6, opacity: k, transform: `translateY(${(1 - k) * -60}px)`, fontWeight: 700 }}>{s}</span>} </span>;
          })}
        </div>
      </Card>
    </Sheet>
  );
};
export const X3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const run = w('checks');
  return (
    <Sheet>
      <Term x={150} y={110} w={1620} h={800} t0={t0} at={t0 + 0.05} size={27} title="copy_check.py" lines={[
        { at: run - 0.2, pre: '$ ', text: 'python3 copy_check.py ref_transcript.txt lazy_clone.txt', cps: 80 },
        { at: w('flags') - 0.3, text: '599 words, 17% inside phrases of 4+ words copied from the reference, 12 copied phrases', col: C.yel, cps: 160 },
        { at: w('flags') + 0.4, text: "  [11] and technically you're onto something but there's a problem just because", col: C.pink, cps: 200 },
        { at: w('flags') + 0.8, text: '  [ 9] in the water connect it to your house and', col: C.pink, cps: 200 },
        { at: w('flags') + 1.2, text: '  [ 6] you just have to hope the', col: C.pink, cps: 200 },
        { at: w('flags') + 1.6, text: '  [ 6] problem solved right not quite because', col: C.pink, cps: 200 },
        { at: w('flags') + 2.0, text: '  [ 6] you might think you could just', col: C.pink, cps: 200 },
      ]} />
      <div style={{ position: 'absolute', left: 980, top: 945 }}><Chip at={w('four')} t0={t0} col={C.pink} size={30}>any phrase of 4+ words that matches</Chip></div>
    </Sheet>
  );
};
export const X4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const z = w('zero');
  return (
    <Sheet>
      <Card x={170} y={190} w={740} h={640} at={w('lazy')} t0={t0} rot={-2} shadow={C.pink}>
        <Mono size={30} col={C.mute}>the lazy clone</Mono>
        <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 300, color: C.pink, lineHeight: 1 }}><Count to={12} at={w('12') - 0.4} t0={t0} dur={0.5} /></div>
        <Mono size={30}>copied phrases</Mono>
      </Card>
      <Card x={1010} y={190} w={740} h={640} at={w('short')} t0={t0} rot={2} shadow={C.blue}>
        <Mono size={30} col={C.mute}>our Short's script</Mono>
        <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 300, color: C.blue, lineHeight: 1 }}>0</div>
        <Mono size={30}>copied phrases</Mono>
      </Card>
      <Stamp text="CLEAN" at={w('clean')} t0={t0} x={1560} y={250} rot={9} size={80} col={C.blue} />
      <Stamp text="ZERO" at={z} t0={t0} x={1380} y={900} rot={-4} size={70} col={C.blue} />
    </Sheet>
  );
};

// ── SHOWCASE (our Short plays with its own audio; this shot starts exactly on the slot) ─
export const S1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p, t } = useShot(t0);
  const end = p(t1 - 0.6, 0.5);
  return (
    <Sheet>
      <Halftone x={960} y={540} r={560} col={C.blue} op={0.16} step={24} />
      <Phone src="short.mp4" x={960 - (980 * 9 / 16) / 2} y={50} h={980} from={0} t0={t0} tint={C.blue} />
      <div style={{ position: 'absolute', left: 120, top: 380, width: 440, opacity: 1 - end }}>
        <Ink at={t0 + 0.3} t0={t0} size={64} col={C.ink}>The Fridge</Ink>
        <Ink at={t0 + 0.6} t0={t0} size={64}>Made of Clay</Ink>
        <Mono size={24} col={C.mute} style={{ marginTop: 22, opacity: p(t0 + 1.2, 0.4) }}>our Short · 88 s · made with Claude</Mono>
      </div>
      <div style={{ position: 'absolute', left: 1420, top: 330, width: 400, opacity: p(t0 + 1.6, 0.5) * (1 - end), display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Mono size={24} col={C.blue}>34 shots · median 2.7 s</Mono>
        <Mono size={24} col={C.blue}>cuts on turn words</Mono>
        <Mono size={24} col={C.blue}>0 copied phrases</Mono>
        <Mono size={24} col={C.mute} style={{ marginTop: 20 }}>style learned from {CREDIT}</Mono>
      </div>
      {t < t0 - 1 && <span />}
    </Sheet>
  );
};

// ── RULES ─────────────────────────────────────────────────────────────
export const U1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 150, top: 230 }}><Ink at={w('youtube')} t0={t0} size={110} col={C.ink}>Does YouTube care that</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 370 }}><Ink at={w('borrowed')} t0={t0} size={110}>you borrowed a style?</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 600 }}><Ink at={w('not')} t0={t0} size={150} col={C.pink} under={C.blue}>Not really.</Ink></div>
    </Sheet>
  );
};
export const U2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const ct = w('content');
  const tilt = mix(0, 12, p(ct, 0.8, EASE.out));
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 960 - 650, top: 560, width: 1300, height: 14, background: C.ink, borderRadius: 7, transform: `rotate(${tilt}deg)` }}>
        <div style={{ position: 'absolute', left: 40, top: -150, width: 340, height: 150, border: `8px solid ${C.blue}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.disp, fontWeight: 800, fontSize: 64, color: C.blue, transform: `rotate(${-tilt}deg)` }}>style</div>
        <div style={{ position: 'absolute', right: 40, top: -230, width: 380, height: 230, background: C.pink, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.disp, fontWeight: 800, fontSize: 72, color: '#fff', transform: `rotate(${-tilt}deg)` }}>content</div>
      </div>
      <div style={{ position: 'absolute', left: 930, top: 570, width: 0, height: 0, borderLeft: '60px solid transparent', borderRight: '60px solid transparent', borderBottom: `110px solid ${C.ink}`, transform: 'translateX(-30px)' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center' }}><Ink at={ct} t0={t0} size={80} col={C.ink}>It cares about the content.</Ink></div>
    </Sheet>
  );
};
// policy capture: support.google.com/youtube/answer/1311392 (captured 24 Dec 2026), 1720×960 at 2x
const POL = { w: 1720, h: 960 };
const PolicyPage: React.FC<{ t0: number; s: number; x: number; y: number; hl: { x: number; y: number; w: number; at: number }[] }> = ({ t0, s, x, y, hl }) => {
  const { p } = useShot(t0);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: POL.w * s, height: POL.h * s, borderRadius: 16, overflow: 'hidden', boxShadow: `14px 14px 0 ${C.ink}`, background: '#fff' }}>
      <Img src={cv('policy_reused.png')} style={{ width: POL.w * s, height: POL.h * s }} />
      {hl.map((h, i) => <div key={i} style={{ position: 'absolute', left: h.x * s, top: h.y * s, height: 40 * s, width: h.w * s * p(h.at, 0.5, EASE.out), background: 'rgba(255,212,71,.55)', mixBlendMode: 'multiply' }} />)}
    </div>
  );
};
export const U3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const a = w('channels'), b = w('already'), c = w('significant');
  return (
    <Sheet>
      <PolicyPage t0={t0} s={0.95} x={140} y={90} hl={[{ x: 418, y: 322, w: 940, at: a }, { x: 80, y: 370, w: 1320, at: b }, { x: 80, y: 418, w: 252, at: c }]} />
      <div style={{ position: 'absolute', left: 140, bottom: 40, fontFamily: F.mono, fontSize: 20, color: C.mute }}>YouTube Help · YouTube channel monetization policies (answer 1311392)</div>
      <div style={{ position: 'absolute', left: 1500, top: 80 }}><Chip at={w('reused')} t0={t0} col={C.pink} size={34}>"reused content"</Chip></div>
    </Sheet>
  );
};
export const U4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <PolicyPage t0={t0} s={1.25} x={-40} y={60} hl={[{ x: 108, y: 106, w: 1300, at: w('generic') - 0.3 }, { x: 108, y: 154, w: 1290, at: w('mass') - 0.2 }]} />
      <div style={{ position: 'absolute', left: 90, top: 960 }}><Chip at={w('newer')} t0={t0} col={C.ink} size={34}>a newer line</Chip></div>
    </Sheet>
  );
};
export const U5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const chips: [string, number][] = [['their sentences', w('sentences')], ['their character', w('character')], ['their footage', w('footage')]];
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 560, height: 10, background: C.ink }} />
      <div style={{ position: 'absolute', left: 120, top: 590, fontFamily: F.mono, fontSize: 24, color: C.mute }}>THE LINE</div>
      {chips.map(([s, at], i) => <div key={s} style={{ position: 'absolute', left: 300 + i * 480, top: 480 }}><Chip at={at} t0={t0} col={C.pink} size={44}>{s}</Chip></div>)}
      <div style={{ position: 'absolute', left: 120, top: 170 }}><Ink at={w('clone')} t0={t0} size={96} col={C.ink}>A clone that keeps…</Ink></div>
      <Stamp text="RIGHT ON THE LINE" at={w('line')} t0={t0} x={1300} y={800} rot={-5} size={64} />
    </Sheet>
  );
};
export const U6: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const chips: [string, number][] = [['its own topic', w('topic')], ['its own world', w('world')], ['its own words', w('words')]];
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, height: 10, background: C.ink, opacity: 0.4 }} />
      <div style={{ position: 'absolute', left: 120, top: 175, fontFamily: F.mono, fontSize: 24, color: C.mute }}>THE LINE</div>
      {chips.map(([s, at], i) => <div key={s} style={{ position: 'absolute', left: 260 + i * 520, top: 640 + (i % 2) * 70 }}><Chip at={at} t0={t0} col={C.blue} size={46}>{s}</Chip></div>)}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 360, display: 'flex', justifyContent: 'center' }}><Ink at={w('nowhere')} t0={t0} size={130}>Nowhere near it.</Ink></div>
    </Sheet>
  );
};
export const U7: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const nm = w('name');
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 100 }}><Ink at={w('two')} t0={t0} size={90} col={C.ink}>Two last things.</Ink></div>
      <Card x={160} y={300} w={1600} h={240} at={w('keep')} t0={t0} shadow={C.pink}>
        <Mono size={22} col={C.mute}>title</Mono>
        <div style={{ position: 'relative', display: 'inline-block', fontFamily: F.disp, fontWeight: 700, fontSize: 58, color: C.ink }}>I cloned <span style={{ color: C.pink }}>@buildtangle</span>'s viral Short
          <div style={{ position: 'absolute', left: -6, top: 36, height: 8, width: `${p(nm + 0.3, 0.3) * 103}%`, background: C.pink, borderRadius: 4 }} /></div>
      </Card>
      <Card x={160} y={600} w={1600} h={240} at={w('thumbnail')} t0={t0} shadow={C.blue}>
        <Mono size={22} col={C.mute}>title</Mono>
        <div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 58, color: C.blue }}>The Fridge Made of Clay</div>
      </Card>
      <div style={{ position: 'absolute', left: 1500, top: 900 }}><Chip at={w('thumbnail')} t0={t0} col={C.ink} size={28}>same for the thumbnail</Chip></div>
    </Sheet>
  );
};
export const U8: React.FC<ShotP> = ({ t0 }) => {
  const { w, t } = useShot(t0);
  const ins = w('inspired');
  const txt = 'Style inspired by @buildtangle. Go watch their channel.'; const n = Math.max(0, Math.floor((t - ins) * 30));
  return (
    <Sheet>
      <Card x={160} y={200} w={1600} h={420} at={t0 + 0.05} t0={t0} shadow={C.blue}>
        <Mono size={24} col={C.mute}>description</Mono>
        <div style={{ marginTop: 20, fontFamily: F.mono, fontSize: 44, color: C.ink, lineHeight: 1.5 }}>The Fridge Made of Clay: a fridge with no plug.<br /><span style={{ color: C.blue }}>{txt.slice(0, n)}</span>{n < txt.length && t > ins && <span style={{ background: C.ink }}>&nbsp;</span>}</div>
      </Card>
      <div style={{ position: 'absolute', left: 160, top: 720 }}><Ink at={w('nothing')} t0={t0} size={80} col={C.ink}>Costs you nothing.</Ink></div>
      <div style={{ position: 'absolute', left: 1100, top: 730 }}><Chip at={w('creators')} t0={t0} col={C.pink} size={44}>creators notice ♥</Chip></div>
    </Sheet>
  );
};

// ── END ───────────────────────────────────────────────────────────────
// the eight borrowed turn lines, with the moment each was printed in this video (cued live)
const TURNS: [string, string, string][] = [
  ['you might think you could just', 'might', 'lazy'], ["and technically you're onto something", 'technically', 'lazy'], ["but there's a problem", 'problem', 'lazy'],
  ["except there's another problem", 'another', 'fingerprint'], ["but here's the catch", 'catch', 'rhythm'], ['problem solved, right? not quite', 'solved', 'check'],
  ['and the best part', 'best', 'end'], ['you just have to hope', 'hope', 'end'],
];
export const E1: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const hid = w('hiding');
  const times = [66.3, 71.9, 81.9, 157.0, 255.0, 284.0, 464.8, 470.2];
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 160 }}><Ink at={w('thing')} t0={t0} size={100} col={C.ink}>The thing this video</Ink></div>
      <div style={{ position: 'absolute', left: 120, top: 290 }}><Ink at={hid} t0={t0} size={100} col={C.pink} under={C.blue}>was hiding.</Ink></div>
      <div style={{ position: 'absolute', left: 120, top: 640, width: 1680, height: 12, background: C.faint, borderRadius: 6 }} />
      <div style={{ position: 'absolute', left: 120, top: 640, width: 1680 * p(t0 + 0.2, 1.4, EASE.out), height: 12, background: C.ink, borderRadius: 6 }} />
      {times.map((tm, i) => <div key={i} style={{ position: 'absolute', left: 120 + (tm / 472.9) * 1680 - 14, top: 632, width: 28, height: 28, borderRadius: 14, background: C.pink, opacity: p(hid + 0.2 + i * 0.08, 0.2), transform: `scale(${mix(2, 1, p(hid + 0.2 + i * 0.08, 0.3))})` }} />)}
      <div style={{ position: 'absolute', left: 120, top: 690, fontFamily: F.mono, fontSize: 22, color: C.mute }}>this video · the pink dots you may have spotted in the corner</div>
    </Sheet>
  );
};
export const E2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const steps: [string, string, string, number][] = [['idea', '"paste it in, say clone it"', C.ink, w('simple')], ['problem', 'it kept their sentences', C.pink, w('problem')], ['fix', 'the style card', C.blue, w('fix')], ['another problem', 'their fingerprint…', C.pink, w('another')]];
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 90 }}><Ink at={w('engine')} t0={t0} size={90} col={C.ink}>It ran on their engine.</Ink></div>
      {steps.map(([a, b, c, at], i) => {
        const k = p(at, 0.35);
        return <div key={i} style={{ position: 'absolute', left: 120 + i * 440, top: 400, width: 400, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
          <div style={{ background: c, color: '#fff', borderRadius: 50, padding: '22px 0', textAlign: 'center', fontFamily: F.disp, fontWeight: 700, fontSize: 44 }}>{a}</div>
          <Mono size={26} style={{ marginTop: 18, textAlign: 'center' }}>{b}</Mono>
        </div>;
      })}
    </Sheet>
  );
};
export const E3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const fl = w('flagged'), n8 = w('eight');
  return (
    <Sheet>
      <Card x={120} y={110} w={1150} h={860} at={t0 + 0.05} t0={t0} shadow={C.pink}>
        <Mono size={22} col={C.mute}>copy_check.py ref_transcript.txt this_video_script.txt</Mono>
        {TURNS.map(([s], i) => <div key={i} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', opacity: p(w('borrowed') + i * 0.15, 0.25) }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: p(fl + i * 0.1, 0.2) > 0.5 ? C.pink : C.faint }} />
          <Mono size={32} col={p(fl + i * 0.1, 0.2) > 0.5 ? C.pink : C.ink}>{s}</Mono></div>)}
      </Card>
      <div style={{ position: 'absolute', left: 1380, top: 260 }}><Ink at={n8} t0={t0} size={360} col={C.pink} under={C.blue}><Count to={8} at={n8 - 0.5} t0={t0} dur={0.5} /></Ink></div>
      <div style={{ position: 'absolute', left: 1400, top: 680 }}><Chip at={w('purpose')} t0={t0} col={C.ink} size={30}>borrowed on purpose</Chip></div>
    </Sheet>
  );
};
export const E4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const rw = w('rewrite');
  return (
    <Sheet>
      <Card x={120} y={110} w={1150} h={860} at={t0 - 5} t0={t0} shadow={C.blue}>
        <Mono size={22} col={C.mute}>your own video</Mono>
        {TURNS.map(([s], i) => { const k = p(rw + i * 0.1, 0.3); return <div key={i} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center' }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: k > 0.5 ? C.blue : C.pink }} />
          <Mono size={32} col={k > 0.5 ? C.blue : C.pink}>{k > 0.5 ? '✓ rewritten in your own words' : s}</Mono></div>; })}
      </Card>
      <div style={{ position: 'absolute', left: 1360, top: 380 }}><Ink at={rw} t0={t0} size={110} col={C.blue}>Rewrite</Ink></div>
      <div style={{ position: 'absolute', left: 1360, top: 510 }}><Ink at={rw + 0.3} t0={t0} size={110} col={C.ink}>those too.</Ink></div>
    </Sheet>
  );
};
export const E5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet tone="yel">
      <div style={{ position: 'absolute', left: 150, top: 190 }}><Ink at={w('best')} t0={t0} size={130} col={C.ink} under={C.pink}>And the best part?</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 420, width: 1600 }}><Ink at={w('nobody')} t0={t0} size={96} col={C.blue} under={C.pink}>Nobody can clone the topic</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 530, width: 1600 }}><Ink at={w('actually')} t0={t0} size={96} col={C.blue} under={C.pink}>you actually care about.</Ink></div>
      <Clue n={7} />
    </Sheet>
  );
};
export const E6: React.FC<ShotP> = ({ t0, t1 }) => {
  const { w, p } = useShot(t0);
  const cl = w('clones'), ti = w('title', cl);
  const k = p(cl - 0.2, 0.7, EASE.snappy);
  const TITLE = 'How to Clone Any Viral Video Style with Claude for FREE';
  const card = (dx: number, dy: number, col: string, shadow: string, op: number) => (
    <div style={{ position: 'absolute', left: 260 + dx, top: 330 + dy, width: 1400, padding: '50px 60px', boxSizing: 'border-box', background: '#FBF8F1', borderRadius: 20, boxShadow: `14px 14px 0 ${shadow}`, opacity: op }}>
      <Mono size={24} col={C.mute}>my title</Mono>
      <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 82, lineHeight: 1.02, color: col, marginTop: 10 }}>{TITLE}</div>
    </div>
  );
  return (
    <Sheet>
      {card(mix(700, 40, k), mix(260, 34, k), C.pink, C.pink, p(cl - 0.2, 0.2))}
      {card(0, 0, C.blue, C.blue, 1)}
      <Stamp text="COPY" at={ti} t0={t0} x={1520} y={330} rot={10} size={100} />
      <Clue n={8} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', fontFamily: F.mono, fontSize: 24, color: C.mute, opacity: p(t1 - 1.6, 0.6) }}>free skill + 3D studio · links in the description</div>
    </Sheet>
  );
};
export { Halftone, Hi, Arrow, Ticks };
