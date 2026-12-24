// Video 5 shots: "cold" (the hook) and "lazy" (just paste it in and say clone it).
import React from 'react';
import { Img } from 'remotion';
import D from '../cv_data.json';
import { C, F, EASE, mix, cv, useShot, Sheet, Halftone, Ink, Mono, Hi, Stamp, Chip, Count, Phone, Card, Arrow, Term, Ticks, Clue } from './cv';
import type { ShotP } from './cv';

const REF = 'ref.mp4', OURS = 'short.mp4';
const CREDIT = 'Short by @buildtangle';
// text with phrases marked (pink by default) from given times
export const Marked: React.FC<{ text: string; t0: number; marks: { s: string; at: number; col?: string }[] }> = ({ text, t0, marks }) => {
  const parts: React.ReactNode[] = []; let rest = text; let k = 0;
  while (rest.length) {
    let best: { i: number; m: { s: string; at: number; col?: string } } | null = null;
    for (const m of marks) { const i = rest.indexOf(m.s); if (i >= 0 && (!best || i < best.i)) best = { i, m }; }
    if (!best) { parts.push(rest); break; }
    parts.push(rest.slice(0, best.i)); parts.push(<Hi key={k++} at={best.m.at} t0={t0} col={best.m.col}>{best.m.s}</Hi>); rest = rest.slice(best.i + best.m.s.length);
  }
  return <>{parts}</>;
};
const REF_OPEN = "If you live next to a flowing river, you might think you could just place a turbine in the water, connect it to your house, and generate free electricity. And technically, you're onto something. But there's a problem. Just because water is moving doesn't mean it has enough energy to power your home.";
const RUN1_OPEN = "If you live next to the ocean, you might think you could just drop a pump in the water, connect it to your house, and get free drinking water for life. And technically, you're onto something. But there's a problem. Just because you're surrounded by water doesn't mean you can drink it.";
const RUN2_OPEN = "If you live next to the ocean, you might think you could just drop a pump in the water, connect it to your house, and get free drinking water. And technically, you're onto something. But there's a problem. Seawater is about three and a half percent salt.";

// ── COLD ──────────────────────────────────────────────────────────────
export const K1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <Halftone x={1500} y={240} r={300} col={C.blue} op={0.25} />
      <Halftone x={380} y={860} r={260} op={0.3} />
      <Phone src={REF} x={500} y={150} h={720} from={0} t0={t0} at={t0 + 0.15} tint={C.pink} credit={CREDIT} rot={-2} />
      <Phone src={OURS} x={1015} y={150} h={720} from={0} t0={t0} at={w('right') - 0.2} tint={C.blue} credit="mine" rot={2} />
      <div style={{ position: 'absolute', left: 500, top: 80 }}><Chip at={w('left')} t0={t0} col={C.pink}>THEIRS · viral</Chip></div>
      <div style={{ position: 'absolute', left: 1080, top: 80 }}><Chip at={w('right')} t0={t0}>MY VERSION</Chip></div>
    </Sheet>
  );
};
export const K2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const rc = D.refCuts.filter((c) => c < 24), oc = D.ourCuts.filter((c) => c < 24);
  return (
    <Sheet>
      <Phone src={REF} x={110} y={130} h={500} from={5} t0={t0} tint={C.pink} />
      <Phone src={OURS} x={420} y={130} h={500} from={5} t0={t0} tint={C.blue} />
      <div style={{ position: 'absolute', left: 110, top: 700, width: 600, fontFamily: F.mono, fontSize: 22, color: C.ink, opacity: 0.6 }}>{CREDIT} · mine</div>
      <div style={{ position: 'absolute', left: 820, top: 150 }}><Ink at={w('same')} t0={t0} size={104}>Same beats.</Ink></div>
      <Ticks x={820} y={420} w={980} dur={24} cuts={rc} t0={t0} at={t0 + 0.2} speed={5.5} col={C.pink} label="THEIR CUTS · first 24 s" />
      <Ticks x={820} y={600} w={980} dur={24} cuts={oc} t0={t0} at={t0 + 0.2} speed={5.5} label="MY CUTS · first 24 s" />
      <div style={{ position: 'absolute', left: 820, top: 780, opacity: p(w('story'), 0.4) }}><Chip at={w('story')} t0={t0} col={C.ink}>same kind of story</Chip></div>
    </Sheet>
  );
};
export const K3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <Halftone x={960} y={560} r={480} col={C.blue} op={0.18} step={22} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: F.mono, fontSize: 40, letterSpacing: 8, color: C.ink }}>SENTENCES COPIED FROM THE ORIGINAL</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 240, display: 'flex', justifyContent: 'center' }}>
        <Ink at={w('single')} t0={t0} size={560} weight={800}>0</Ink>
      </div>
    </Sheet>
  );
};
export const K4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const N = D.naive[0]; const ws = N.text.split(' ');
  const a = w('lazy'), b = w('six');
  return (
    <Sheet>
      <Card x={110} y={110} w={1060} h={860} at={t0 + 0.05} t0={t0} rot={-1} shadow={C.pink}>
        <Mono size={20} col={C.mute}>RUN 1 · claude -p "…clone it…"</Mono>
        <div style={{ marginTop: 14, fontFamily: F.mono, fontSize: 24, lineHeight: 1.62, color: C.ink }}>
          {ws.slice(0, 95).map((x, i) => (
            <span key={i}>{N.hit[i] ? <Hi at={mix(a, b, i / 95)} t0={t0}>{x}</Hi> : x} </span>
          ))}
        </div>
      </Card>
      <div style={{ position: 'absolute', left: 1240, top: 150 }}><Chip at={w('first')} t0={t0} col={C.ink}>MY FIRST TRY</Chip></div>
      <div style={{ position: 'absolute', left: 1240, top: 300 }}><Ink at={w('one')} t0={t0} size={170} col={C.pink} under={C.blue}>1 in 6</Ink></div>
      <div style={{ position: 'absolute', left: 1250, top: 540, width: 560 }}><Ink at={w('word')} t0={t0} size={54} col={C.ink} under={C.pink} weight={600}>words came straight from the original</Ink></div>
    </Sheet>
  );
};
export const K5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet tone="ink">
      <div style={{ position: 'absolute', left: 150, top: 250 }}><Ink at={t0 + 0.1} t0={t0} size={130} col="#fff" under={C.pink}>The kind of copy</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 400 }}><Ink at={w('youtube')} t0={t0} size={130} col="#fff" under={C.pink}>YouTube stops</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 550 }}><Ink at={w('paying')} t0={t0} size={130} col={C.yel} under={C.pink}>paying for.</Ink></div>
      <Stamp text="REUSED CONTENT" at={w('paying') + 0.35} t0={t0} x={1450} y={800} rot={-9} size={70} />
    </Sheet>
  );
};
const Result: React.FC<{ t0: number; at: number; y: number; img: string; title: string; ch: string; hi: number }> = ({ t0, at, y, img, title, ch, hi }) => {
  const { p } = useShot(t0); const k = p(at, 0.45);
  return (
    <div style={{ position: 'absolute', left: 230, top: y, display: 'flex', gap: 34, opacity: k, transform: `translateX(${(1 - k) * 80}px)` }}>
      <Img src={cv(img)} style={{ width: 360, height: 202, objectFit: 'cover', borderRadius: 14, filter: 'saturate(.55)', opacity: 0.85 }} />
      <div style={{ width: 1060 }}>
        <div style={{ fontFamily: F.disp, fontWeight: 600, fontSize: 44, lineHeight: 1.15, color: C.ink }}><Hi at={hi} t0={t0} col={C.pinkT} dur={0.6}>{title}</Hi></div>
        <div style={{ marginTop: 14, fontFamily: F.mono, fontSize: 24, color: C.mute }}>{ch}</div>
      </div>
    </div>
  );
};
export const K6: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const T = 'How I Clone ANY Viral Video Style with Gemini for FREE & Unlimited [Full Course]';
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 230, top: 90, display: 'flex', alignItems: 'center', gap: 18, background: '#fff', border: `3px solid ${C.ink}`, borderRadius: 40, padding: '14px 30px', width: 1060 }}>
        <span style={{ fontFamily: F.mono, fontSize: 28, color: C.ink }}>clone viral video style</span>
      </div>
      <Result t0={t0} at={w('two')} y={250} img="yt_fS5xRwMqB6E.jpg" title={T} ch="DeeTion 2.O" hi={w('same')} />
      <Result t0={t0} at={w('channels')} y={560} img="yt_fK5qgDrTx_E.jpg" title={T} ch="Sristi Ai" hi={w('same') + 0.3} />
      <Stamp text="WORD FOR WORD" at={w('word', w('cloning'))} t0={t0} x={1500} y={900} rot={-6} size={64} />
      <div style={{ position: 'absolute', left: 230, bottom: 40, fontFamily: F.mono, fontSize: 20, color: C.mute }}>two different channels · titles as shown on YouTube</div>
    </Sheet>
  );
};
export const K7: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const a = w('pulls'), b = w('47'), flip = w('rebuild');
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 70, display: 'flex', alignItems: 'baseline', gap: 26 }}>
        <Ink at={b} t0={t0} size={130} col={C.pink} under={C.blue}><Count to={47} at={b - 0.6} t0={t0} dur={0.6} /></Ink>
        <Ink at={b} t0={t0} size={70} col={C.ink} weight={600}>shots</Ink>
      </div>
      <div style={{ position: 'absolute', left: 1200, top: 100 }}><Chip at={flip} t0={t0}>→ rebuilt around something new</Chip></div>
      <div style={{ position: 'absolute', left: 120, top: 270, width: 1700, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {Array.from({ length: 47 }, (_, i) => {
          const k = p(mix(a, b, i / 47), 0.25);
          const fl = p(flip + i * 0.025, 0.3);
          const src = fl > 0.5 ? `ot${String(i % 34).padStart(2, '0')}.jpg` : `rt${String(i).padStart(2, '0')}.jpg`;
          return <div key={i} style={{ width: 96, height: 170, borderRadius: 8, overflow: 'hidden', opacity: k, transform: `scaleX(${Math.abs(1 - 2 * fl) || 0.02}) translateY(${(1 - k) * 20}px)`, boxShadow: `4px 4px 0 ${fl > 0.5 ? C.blue : C.pink}` }}>
            <Img src={cv(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 120, bottom: 40, fontFamily: F.mono, fontSize: 20, color: C.mute }}>one frame from each shot · {CREDIT}, then ours</div>
    </Sheet>
  );
};
export const K8: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const ck = w('checker'), fix = w('before');
  const files = ['SKILL.md', 'scripts/style_card.py', 'scripts/copy_check.py', 'README.md'];
  const lines = ["you might think you could just", "the ground is cooler than the air", "and technically you're onto something", "so you move it into the shade"];
  return (
    <Sheet>
      <Card x={130} y={170} w={760} h={600} at={t0 + 0.05} t0={t0} rot={-2}>
        <Mono size={26} col={C.mute}>free skill</Mono>
        <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 62, color: C.blue, marginTop: 6 }}>clone-viral-style/</div>
        {files.map((f, i) => <div key={f} style={{ opacity: p(t0 + 0.4 + i * 0.15, 0.3) }}><Mono size={32} style={{ marginTop: 18 }}>├─ {f}</Mono></div>)}
      </Card>
      <Stamp text="FREE" at={w('free')} t0={t0} x={780} y={240} rot={10} size={90} col={C.blue} />
      <Card x={1000} y={260} w={800} h={520} at={ck} t0={t0} rot={1.5} shadow={C.pink}>
        <Mono size={24} col={C.mute}>copy_check.py</Mono>
        {lines.map((l, i) => {
          const bad = i % 2 === 0; const g = p(fix + i * 0.12, 0.3);
          const col = bad ? (g > 0.5 ? C.blue : C.pink) : C.ink;
          return <div key={i} style={{ marginTop: 22, display: 'flex', gap: 16, alignItems: 'center', opacity: p(ck + 0.2 + i * 0.12, 0.3) }}>
            <div style={{ width: 22, height: 22, borderRadius: 11, background: col }} />
            <Mono size={27} col={col}>{bad && g > 0.5 ? 'rewritten in my words' : l}</Mono></div>;
        })}
      </Card>
    </Sheet>
  );
};
export const K9: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const hid = w('hiding'), end = w('end', hid);
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 150, top: 230 }}><Ink at={w('keep')} t0={t0} size={120} col={C.ink}>Keep half an eye</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 370 }}><Ink at={w('video')} t0={t0} size={120}>on this video.</Ink></div>
      <div style={{ position: 'absolute', left: 1170, top: 600, width: 560, height: 260, background: C.yel, transform: `rotate(${mix(-14, -4, p(hid, 0.35))}deg) translateY(${(1 - p(hid, 0.35)) * 80}px)`, opacity: p(hid, 0.2),
        boxShadow: '10px 12px 0 rgba(30,29,38,.15)', padding: 36, boxSizing: 'border-box', fontFamily: F.disp, fontWeight: 800, fontSize: 56, color: C.ink, lineHeight: 1.02 }}>It's hiding something.</div>
      {/* the clue dot, shown once */}
      <div style={{ position: 'absolute', right: 70, bottom: 54, width: 18, height: 18, borderRadius: 9, background: C.pink, opacity: p(end, 0.2) * (0.6 + 0.4 * Math.sin(f / 3)) }} />
    </Sheet>
  );
};

// ── LAZY ──────────────────────────────────────────────────────────────
export const L1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <Halftone x={430} y={540} r={420} op={0.22} />
      <Phone src={REF} x={240} y={110} h={780} from={38} t0={t0} at={t0 + 0.1} tint={C.pink} credit={CREDIT} rot={-1.5} />
      <div style={{ position: 'absolute', left: 900, top: 150 }}><Ink at={w('buildtangle')} t0={t0} size={110} col={C.pink} under={C.blue}>@buildtangle</Ink></div>
      <div style={{ position: 'absolute', left: 905, top: 330, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'flex-start' }}>
        <Chip at={w('two')} t0={t0} col={C.ink} size={34}>about 2 minutes</Chip>
        <Chip at={w('power')} t0={t0} col={C.ink} size={34}>a little power station on a river</Chip>
        <Chip at={w('dog')} t0={t0} col={C.ink} size={34}>+ his dog, supervising</Chip>
      </div>
    </Sheet>
  );
};
export const L2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const rip = w('rip');
  return (
    <Sheet tone="pink">
      <div style={{ position: 'absolute', left: 150, top: 260 }}><Ink at={w('really')} t0={t0} size={120} col="#fff" under={C.blue}>I really like this channel.</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 470, display: 'flex', gap: 30, alignItems: 'center' }}>
        <Ink at={w('exactly')} t0={t0} size={80} col={C.ink} under={C.blue} weight={600}>So I didn't want to</Ink>
        <div style={{ position: 'relative' }}>
          <Ink at={rip} t0={t0} size={80} col="#fff" under={C.blue}>rip it off.</Ink>
          <div style={{ position: 'absolute', left: -10, top: 44, height: 10, width: `${p(rip + 0.4, 0.3) * 105}%`, background: C.ink, borderRadius: 5 }} />
        </div>
      </div>
    </Sheet>
  );
};
export const L3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const ps = w('paste'), cl = w('clone', w('say'));
  return (
    <Sheet>
      <Term x={150} y={120} w={1300} h={700} t0={t0} at={t0 + 0.05} size={30} title="claude" lines={[
        { at: t0 + 0.3, pre: '$ ', text: 'claude', cps: 30 },
        { at: t0 + 0.9, text: '' },
        { at: Math.min(ps - 0.4, t0 + 1.2), pre: '> ', text: 'Here is the transcript of a viral YouTube Short. Clone it: write me a script for my channel in the exact same style, same length.', cps: 75 },
        { at: ps + 1.4, text: '' },
        { at: ps + 1.5, text: '[ pasted transcript · 391 words ]', col: C.pink, cps: 200 },
      ]} />
      <div style={{ position: 'absolute', left: 1300, top: 700, transform: `rotate(-6deg) scale(${mix(1.6, 1, p(cl, 0.2))})`, opacity: p(cl, 0.15) }}>
        <Ink at={cl} t0={t0} size={130} col={C.pink} under={C.blue}>"Clone it."</Ink>
      </div>
      <div style={{ position: 'absolute', left: 150, bottom: 50, fontFamily: F.mono, fontSize: 20, color: C.mute }}>the real prompt · run 3 times in fresh sessions</div>
      <Clue n={0} />
    </Sheet>
  );
};
export const L4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet tone="blue">
      <div style={{ position: 'absolute', left: 150, top: 300 }}><Ink at={w('technically')} t0={t0} size={130} col="#fff" under={C.pink}>And technically,</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 460 }}><Ink at={w("you're")} t0={t0} size={130} col={C.yel} under={C.pink}>you're onto something.</Ink></div>
      <Clue n={1} />
    </Sheet>
  );
};
export const L5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <Card x={150} y={150} w={1100} h={720} at={t0 + 0.05} t0={t0} rot={-1}>
        <Mono size={22} col={C.mute}>RUN 1 · output</Mono>
        <div style={{ marginTop: 26, fontFamily: F.mono, fontSize: 30, lineHeight: 1.55, color: C.ink }}>
          I kept the format and moved it to a new topic, so it won't read as a re-upload: <Hi at={w('seawater')} t0={t0} col={C.blueT}>turning seawater into drinking water at home</Hi>.
        </div>
        <div style={{ marginTop: 40, height: 260, background: 'repeating-linear-gradient(180deg, rgba(30,29,38,.13) 0 4px, transparent 4px 46px)' }} />
      </Card>
      <div style={{ position: 'absolute', left: 1340, top: 260, display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' }}>
        <Chip at={w('fair')} t0={t0} size={34}>to be fair:</Chip>
        <Chip at={w('topic')} t0={t0} size={34}>✓ new topic</Chip>
      </div>
    </Sheet>
  );
};
export const L6: React.FC<ShotP> = ({ t0 }) => (
  <Sheet tone="pink">
    <div style={{ position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center' }}>
      <Ink at={t0 + 0.1} t0={t0} size={170} col="#fff" under={C.blue}>But there's a problem.</Ink>
    </div>
    <Clue n={2} />
  </Sheet>
);
export const L7: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const kept = w('kept'), n = w('11');
  const RUN = "And technically, you're onto something. But there's a problem. Just because";
  return (
    <Sheet>
      <Card x={110} y={170} w={820} h={700} at={t0 + 0.05} t0={t0} rot={-1.5} shadow={C.ink}>
        <Mono size={22} col={C.mute}>THEIR SHORT · transcript · {CREDIT}</Mono>
        <div style={{ marginTop: 18, fontFamily: F.mono, fontSize: 27, lineHeight: 1.6 }}><Marked text={REF_OPEN} t0={t0} marks={[{ s: RUN, at: kept }]} /></div>
      </Card>
      <Card x={990} y={170} w={820} h={700} at={t0 + 0.25} t0={t0} rot={1.2} shadow={C.pink}>
        <Mono size={22} col={C.mute}>RUN 1 · "seawater"</Mono>
        <div style={{ marginTop: 18, fontFamily: F.mono, fontSize: 27, lineHeight: 1.6 }}><Marked text={RUN1_OPEN} t0={t0} marks={[{ s: RUN, at: kept + 0.3 }]} /></div>
      </Card>
      <Stamp text="11 WORDS IN A ROW" at={n} t0={t0} x={960} y={950} rot={-3} size={62} />
    </Sheet>
  );
};
export const L8: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const same = w('same');
  const OPEN = 'If you live next to the ocean, you might think you could just drop a pump in the water, connect it to your house, and get free drinking water';
  return (
    <Sheet>
      <Card x={110} y={170} w={820} h={640} at={t0 + 0.05} t0={t0} rot={-1.5} shadow={C.pink}>
        <Mono size={22} col={C.mute}>RUN 1</Mono>
        <div style={{ marginTop: 18, fontFamily: F.mono, fontSize: 28, lineHeight: 1.6 }}><Marked text={RUN1_OPEN} t0={t0} marks={[{ s: OPEN, at: same, col: C.blueT }]} /></div>
      </Card>
      <Card x={990} y={170} w={820} h={640} at={w('fresh')} t0={t0} rot={1.5} shadow={C.pink}>
        <Mono size={22} col={C.mute}>RUN 2 · fresh chat</Mono>
        <div style={{ marginTop: 18, fontFamily: F.mono, fontSize: 28, lineHeight: 1.6 }}><Marked text={RUN2_OPEN} t0={t0} marks={[{ s: OPEN, at: same + 0.3, col: C.blueT }]} /></div>
      </Card>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 870, display: 'flex', justifyContent: 'center', gap: 30 }}>
        <Chip at={w('seawater', w('luck'))} t0={t0} col={C.ink} size={34}>seawater, again</Chip>
        <Chip at={same} t0={t0} col={C.blue} size={34}>the same opening line</Chip>
      </div>
    </Sheet>
  );
};
export const L9: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const sw = w('swapped'), hu = w('hundred');
  const pairs: [string, string][] = [['a flowing river', 'the ocean'], ['place a turbine', 'drop a pump'], ['generate free electricity', 'get free drinking water']];
  const wall = p(hu - 0.3, 0.5);
  return (
    <Sheet>
      <div style={{ opacity: 1 - wall }}>
        <div style={{ position: 'absolute', left: 150, top: 110 }}><Ink at={w('their')} t0={t0} size={96} col={C.ink}>Their video, nouns swapped.</Ink></div>
        <div style={{ position: 'absolute', left: 150, top: 300, fontFamily: F.mono, fontSize: 34, lineHeight: 2.3, color: C.ink, width: 1600 }}>
          If you live next to {pairs.map(([a, b], i) => {
            const k = p(sw + i * 0.35 - 0.6, 0.3);
            const seg = <span key={i}><span style={{ position: 'relative', color: C.pink }}>{a}<span style={{ position: 'absolute', left: 0, top: '52%', height: 4, width: `${k * 100}%`, background: C.ink }} /></span>
              <span style={{ display: 'inline-block', marginLeft: 12, color: C.blue, fontWeight: 700, opacity: k, transform: `translateY(${(1 - k) * -20}px)` }}>{b}</span></span>;
            return i === 0 ? <span key={i}>{seg}, you might think you could just </span> : i === 1 ? <span key={i}>{seg} in the water, connect it to your house, and </span> : seg;
          })}.
        </div>
      </div>
      <div style={{ position: 'absolute', left: 260, top: 90, width: 1400, display: 'flex', flexWrap: 'wrap', gap: 14, opacity: wall }}>
        {Array.from({ length: 100 }, (_, i) => (
          <div key={i} style={{ width: 126, height: 74, borderRadius: 6, background: '#FBF8F1', boxShadow: `3px 3px 0 ${C.pink}`, opacity: p(hu - 0.3 + i * 0.008, 0.2), padding: 8, boxSizing: 'border-box' }}>
            <div style={{ height: 6, width: '80%', background: C.pinkT, marginBottom: 6 }} /><div style={{ height: 5, width: '95%', background: C.faint, marginBottom: 5 }} /><div style={{ height: 5, width: '70%', background: C.faint }} />
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 60, display: 'flex', justifyContent: 'center', opacity: wall }}>
        <Ink at={hu + 0.2} t0={t0} size={64} col={C.ink} weight={600}>…the same one a hundred other people get.</Ink>
      </div>
    </Sheet>
  );
};
export { Arrow };
