// Video 5 shots: "card" (the style card), "fingerprint" (keep vs change), "topic", "build".
import React from 'react';
import { Img } from 'remotion';
import D from '../cv_data.json';
import { C, F, EASE, mix, cv, useShot, Sheet, Halftone, Ink, Mono, Hi, Stamp, Chip, Count, Phone, Card, Arrow, Ticks, Clue } from './cv';
import type { ShotP } from './cv';

const CREDIT = 'Short by @buildtangle';
const rt = (i: number) => `rt${String(i).padStart(2, '0')}.jpg`;
const ot = (i: number) => `ot${String(i).padStart(2, '0')}.jpg`;
const Thumb: React.FC<{ src: string; x: number; y: number; w: number; at: number; t0: number; col?: string; rot?: number }> = ({ src, x, y, w, at, t0, col = C.pink, rot = 0 }) => {
  const { p } = useShot(t0); const k = p(at, 0.35);
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: w * 16 / 9, borderRadius: 10, overflow: 'hidden', boxShadow: `6px 6px 0 ${col}`, opacity: k, transform: `translateY(${(1 - k) * 40}px) rotate(${rot}deg)` }}>
    <Img src={cv(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>;
};

// ── CARD ──────────────────────────────────────────────────────────────
export const D1: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const no = w('write'), how = w('how');
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 150, top: 110 }}><Ink at={t0 + 0.15} t0={t0} size={60} col={C.ink} weight={600}>So I asked a different question.</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 300 }}>
        <div style={{ position: 'relative' }}>
          <Ink at={no} t0={t0} size={120} col={C.mute} under={C.paper2}>"Write me this."</Ink>
          <div style={{ position: 'absolute', left: -10, top: 62, height: 12, width: `${p(no + 0.55, 0.3) * 102}%`, background: C.pink, borderRadius: 6 }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 150, top: 540 }}><Ink at={how} t0={t0} size={150}>"How is this made?"</Ink></div>
    </Sheet>
  );
};
export const D2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const cut = w('cut'), word = w('word'), card = w('card');
  const words = 'If you live next to a flowing river you might think you could just'.split(' ');
  return (
    <Sheet>
      <Phone src="ref.mp4" x={110} y={210} h={560} from={60} t0={t0} at={t0 + 0.05} tint={C.pink} credit={CREDIT} />
      <Arrow x1={470} y1={490} x2={600} y2={490} at={w('finds')} t0={t0} />
      <Card x={630} y={160} w={560} h={300} at={cut - 0.2} t0={t0} shadow={C.blue}>
        <Mono size={24} col={C.mute}>1 · find every cut</Mono>
        <div style={{ position: 'relative', height: 140, marginTop: 20 }}>
          {D.refCuts.slice(0, 18).map((c, i) => <div key={i} style={{ position: 'absolute', left: (c / 50) * 480, top: 0, width: 6, height: 120, background: C.blue, opacity: p(cut + i * 0.04, 0.2) }} />)}
        </div>
      </Card>
      <Card x={630} y={510} w={560} h={300} at={word - 0.2} t0={t0} shadow={C.blue}>
        <Mono size={24} col={C.mute}>2 · transcribe every word</Mono>
        <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {words.map((x, i) => <span key={i} style={{ fontFamily: F.mono, fontSize: 24, background: C.blueT, padding: '2px 8px', borderRadius: 4, opacity: p(word + i * 0.06, 0.2) }}>{x}</span>)}
        </div>
      </Card>
      <Arrow x1={1210} y1={490} x2={1330} y2={490} at={card - 0.5} t0={t0} />
      <Card x={1360} y={190} w={450} h={600} at={card - 0.3} t0={t0} rot={2} shadow={C.pink} bg={C.yel}>
        <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 64, color: C.ink, lineHeight: 0.95 }}>STYLE<br />CARD</div>
        {['cuts', 'shot lengths', 'words / minute', 'cut words', 'music level'].map((s, i) => <div key={s} style={{ opacity: p(card + 0.2 + i * 0.1, 0.25) }}><Mono size={26} style={{ marginTop: 14 }}>▢ {s}</Mono></div>)}
      </Card>
    </Sheet>
  );
};
export const D3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const n = w('47'), ev = w('every');
  const bins = Array.from({ length: 10 }, (_, i) => D.refShots.filter((s) => s >= i && s < i + 1).length);
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 120, display: 'flex', alignItems: 'baseline', gap: 24 }}>
        <Ink at={n} t0={t0} size={170} col={C.pink} under={C.blue}><Count to={47} at={n - 0.7} t0={t0} dur={0.7} /></Ink>
        <Ink at={n + 0.2} t0={t0} size={70} col={C.ink} weight={600}>shots in two minutes</Ink>
      </div>
      <Ticks x={120} y={420} w={1680} dur={D.refDur} cuts={D.refCuts} t0={t0} at={t0 + 0.2} speed={D.refDur / Math.max(1.5, n - t0)} col={C.pink} h={110} label="THEIR CUTS · 2:15" />
      <div style={{ position: 'absolute', left: 120, top: 640, display: 'flex', alignItems: 'flex-end', gap: 16, height: 300 }}>
        {bins.map((b, i) => <div key={i} style={{ textAlign: 'center' }}>
          <div style={{ width: 90, height: b * 22 * p(ev - 0.2 + i * 0.05, 0.4), background: i === 2 ? C.pink : C.blue, borderRadius: '8px 8px 0 0' }} />
          <Mono size={18} col={C.mute}>{i}–{i + 1}s</Mono></div>)}
      </div>
      <div style={{ position: 'absolute', left: 1200, top: 700 }}><Ink at={ev} t0={t0} size={84} col={C.ink}>median 2.4 s</Ink></div>
    </Sheet>
  );
};
// their real cut-on-word moments (cuts.txt + ref_words.json, see research.md)
const CW: [string, number][] = [["But there's a problem", 10.4], ['you need', 16.6], ['So,', 21.1], ['Except', 46.0], ['Great.', 68.4]];
export const D4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const tw = w('turn');
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 110 }}><Ink at={w('timer')} t0={t0} size={100} col={C.ink}>Not on a timer.</Ink></div>
      <div style={{ position: 'absolute', left: 120, top: 250 }}><Ink at={tw} t0={t0} size={100}>On the turn words.</Ink></div>
      {CW.map(([s, t], i) => {
        const k = p(tw + 0.2 + i * 0.3, 0.35);
        return <div key={i} style={{ position: 'absolute', left: 140 + i * 340, top: 470, width: 300, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
          <div style={{ height: 160, width: 8, background: C.pink, borderRadius: 4, marginLeft: 20 }} />
          <div style={{ marginTop: 14, fontFamily: F.disp, fontWeight: 700, fontSize: 46, color: C.ink, lineHeight: 1 }}>{s}</div>
          <Mono size={22} col={C.mute}>cut at {t.toFixed(1)} s</Mono>
        </div>;
      })}
      <div style={{ position: 'absolute', left: 120, bottom: 50, fontFamily: F.mono, fontSize: 20, color: C.mute }}>measured from {CREDIT}: each cut lands on the word it introduces</div>
    </Sheet>
  );
};
export const D5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const wpm = w('170'), mu = w('music');
  const ang = mix(-120, mix(-120, 120, 174 / 240), p(wpm - 0.4, 0.9, EASE.out));
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 170, top: 180, width: 640, height: 640 }}>
        <svg width={640} height={640} style={{ position: 'absolute' }}>
          <path d="M 70 430 A 260 260 0 1 1 570 430" fill="none" stroke={C.faint} strokeWidth={40} strokeLinecap="round" />
        </svg>
        <div style={{ position: 'absolute', left: 316, top: 80, width: 8, height: 250, background: C.pink, borderRadius: 4, transformOrigin: '50% 100%', transform: `rotate(${ang}deg)` }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center' }}>
          <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 130, color: C.ink }}><Count to={174} at={wpm - 0.4} t0={t0} dur={0.9} /></div>
          <Mono size={28} col={C.mute}>words per minute</Mono>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1000, top: 250 }}>
        <Mono size={28} col={C.mute} style={{ opacity: p(mu - 0.3, 0.3) }}>loudness while he talks</Mono>
        {[['voice', 1, C.blue], ['music', 0.35, C.pink]].map(([l, v, c], i) => (
          <div key={String(l)} style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 24 }}>
            <Mono size={32} style={{ width: 140 }}>{l}</Mono>
            <div style={{ width: 620 * (v as number) * p(mu + i * 0.25, 0.6, EASE.out), height: 60, background: c as string, borderRadius: 8 }} />
          </div>))}
        <div style={{ marginTop: 40 }}><Ink at={w('barely')} t0={t0} size={64} col={C.ink} weight={600}>≈ 8 dB under the voice</Ink></div>
      </div>
    </Sheet>
  );
};
export const D6: React.FC<ShotP> = ({ t0 }) => {
  const { w, p, f } = useShot(t0);
  const steps: [string, string, number][] = [['idea', C.ink, w('simple')], ['problem', C.pink, w('problem')], ['fix', C.blue, w('fix')], ['new problem', C.pink, w('new')]];
  const sev = w('seven'), joke = w('joke');
  const spin = p(sev, 1.2, EASE.out) * 720;
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 90 }}><Ink at={w('engine')} t0={t0} size={96} col={C.ink}>One engine.</Ink></div>
      {steps.map(([s, c, at], i) => {
        const k = p(at, 0.35); const a = (i / 4) * Math.PI * 2 - Math.PI / 2 + (spin * Math.PI) / 180;
        return <div key={s} style={{ position: 'absolute', left: 820 + Math.cos(a) * 300 - 150, top: 560 + Math.sin(a) * 300 - 50, width: 300, height: 100, borderRadius: 50, background: c, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.disp, fontWeight: 700, fontSize: 44, opacity: k, transform: `scale(${mix(0.6, 1, k)})` }}>{s}</div>;
      })}
      <div style={{ position: 'absolute', left: 720, top: 510, width: 200, textAlign: 'center', fontFamily: F.disp, fontWeight: 800, fontSize: 90, color: C.pink, opacity: p(sev, 0.3) }}>×<Count to={7} at={sev} t0={t0} dur={1.2} /></div>
      <div style={{ position: 'absolute', left: 1360, top: 470, transform: `rotate(${4 + Math.sin(f / 6) * 2}deg)`, opacity: p(joke, 0.3) }}>
        <Chip at={joke} t0={t0} col={C.yel} fg={C.ink} size={46}>…then a joke</Chip>
      </div>
    </Sheet>
  );
};
export const D7: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet tone="blue">
      <div style={{ position: 'absolute', left: 150, top: 260 }}><Ink at={w('grammar')} t0={t0} size={190} col="#fff" under={C.pink}>Grammar.</Ink></div>
      <div style={{ position: 'absolute', left: 160, top: 520 }}><Ink at={w('isn\'t')} t0={t0} size={86} col={C.yel} under={C.pink} weight={600}>Nobody owns it.</Ink></div>
    </Sheet>
  );
};

// ── FINGERPRINT ───────────────────────────────────────────────────────
export const F1: React.FC<ShotP> = ({ t0 }) => (
  <Sheet tone="pink">
    <div style={{ position: 'absolute', left: 150, top: 300 }}><Ink at={t0 + 0.05} t0={t0} size={150} col="#fff" under={C.blue}>Except, there's</Ink></div>
    <div style={{ position: 'absolute', left: 150, top: 470 }}><Ink at={t0 + 0.8} t0={t0} size={150} col={C.ink} under={C.blue}>another problem.</Ink></div>
    <Clue n={3} />
  </Sheet>
);
export const F2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const items: [string, string, string][] = [['worker', rt(11), 'the worker in the orange hard hat'], ['dog', rt(7), 'the dog'], ['river', rt(5), 'the river'], ['tags', rt(20), 'black label tags'], ['catchphrase', rt(35), 'their catchphrase']];
  const at = [w('worker'), w('dog'), w('river'), w('tags'), w('catchphrase')];
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 80 }}><Ink at={w('world')} t0={t0} size={84} col={C.ink}>It describes their world too.</Ink></div>
      {items.map(([, src, l], i) => (
        <div key={i}>
          <Thumb src={src} x={120 + i * 345} y={290} w={300} at={at[i]} t0={t0} rot={(i % 2 ? 1.5 : -1.5)} />
          <div style={{ position: 'absolute', left: 120 + i * 345, top: 850, width: 300 }}><Chip at={at[i] + 0.1} t0={t0} col={C.pink} size={22}>{l}</Chip></div>
        </div>
      ))}
      <div style={{ position: 'absolute', left: 120, bottom: 36, fontFamily: F.mono, fontSize: 20, color: C.mute }}>frames: {CREDIT}</div>
    </Sheet>
  );
};
export const F3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const fp = w('fingerprint');
  return (
    <Sheet>
      <svg width={700} height={800} style={{ position: 'absolute', left: 1080, top: 140 }}>
        {Array.from({ length: 16 }, (_, i) => {
          const r = 40 + i * 20; const L = 2 * Math.PI * r;
          return <ellipse key={i} cx={350} cy={420} rx={r * 0.8} ry={r} fill="none" stroke={C.pink} strokeWidth={9} strokeLinecap="round"
            strokeDasharray={`${L * 0.7} ${L}`} strokeDashoffset={L * (1 - p(fp - 0.6 + i * 0.04, 0.5)) + i * 37} transform={`rotate(${i * 9} 350 420)`} />;
        })}
      </svg>
      <div style={{ position: 'absolute', left: 150, top: 230 }}><Ink at={w('none')} t0={t0} size={96} col={C.ink}>None of that is grammar.</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 390 }}><Ink at={fp} t0={t0} size={110} col={C.pink} under={C.blue}>It's their fingerprint.</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 560 }}><Ink at={w('recognize')} t0={t0} size={60} col={C.ink} weight={500}>the stuff people recognise</Ink></div>
    </Sheet>
  );
};
const Col: React.FC<{ t0: number; at: number; x: number; title: string; col: string; items: [string, number][]; stampAt?: number }> = ({ t0, at, x, title, col, items, stampAt }) => {
  const { p } = useShot(t0);
  return (
    <Card x={x} y={170} w={780} h={800} at={at} t0={t0} shadow={col}>
      <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 72, color: col }}>{title}</div>
      {items.map(([s, t], i) => {
        const k = p(t, 0.35);
        return <div key={i} style={{ marginTop: 26, display: 'flex', alignItems: 'center', gap: 20, opacity: k, transform: `translateX(${(1 - k) * 60}px)` }}>
          <div style={{ width: 20, height: 20, borderRadius: 10, background: col }} />
          <div style={{ fontFamily: F.disp, fontWeight: 600, fontSize: 44, color: C.ink }}>{s}</div></div>;
      })}
      {stampAt != null && <Stamp text="WITHOUT EXCEPTION" at={stampAt} t0={t0} x={420} y={700} size={46} rot={-6} />}
    </Card>
  );
};
export const F4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const two = w('two');
  return (
    <Sheet>
      <Card x={mix(570, 120, p(two, 0.5))} y={170} w={780} h={800} at={t0 + 0.05} t0={t0} shadow={C.blue}><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 72, color: C.blue, opacity: p(two, 0.4) }}>KEEP</div><Mono size={26} col={C.mute} style={{ opacity: 1 - p(two, 0.3) }}>STYLE CARD</Mono></Card>
      <div style={{ opacity: p(two, 0.3) }}><Card x={mix(570, 1020, p(two, 0.5))} y={170} w={780} h={800} at={two} t0={t0} shadow={C.pink}><div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 72, color: C.pink }}>CHANGE</div></Card></div>
    </Sheet>
  );
};
export const F5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const keep: [string, number][] = [['the rhythm', w('rhythm')], ['a label on the word that matters', w('label')], ['one character + a sidekick', w('character')], ['the problem chain', w('chain')], ['the joke at the end', w('joke')]];
  return (
    <Sheet>
      <Col t0={t0} at={t0} x={120} title="KEEP" col={C.blue} items={keep} />
      <Col t0={t0} at={t0} x={1020} title="CHANGE" col={C.pink} items={[]} />
    </Sheet>
  );
};
export const F6: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const keep: [string, number][] = [['the rhythm', t0 - 5], ['a label on the word that matters', t0 - 5], ['one character + a sidekick', t0 - 5], ['the problem chain', t0 - 5], ['the joke at the end', t0 - 5]];
  const ch: [string, number][] = [['the person', w('person')], ['the animal', w('animal')], ['the place', w('place')], ['the colours', w('colors')], ['every sentence', w('sentence')]];
  return (
    <Sheet>
      <Col t0={t0} at={t0 - 5} x={120} title="KEEP" col={C.blue} items={keep} />
      <Col t0={t0} at={t0 - 5} x={1020} title="CHANGE" col={C.pink} items={ch} stampAt={w('exception')} />
    </Sheet>
  );
};

// ── TOPIC ─────────────────────────────────────────────────────────────
export const T1: React.FC<ShotP> = ({ t0 }) => {
  const { w, f } = useShot(t0);
  const slow = w('slow');
  return (
    <Sheet tone="yel">
      <div style={{ position: 'absolute', left: 150, top: 260 }}><Ink at={w('topic')} t0={t0} size={170} col={C.ink} under={C.pink}>The topic.</Ink></div>
      <div style={{ position: 'absolute', left: 160, top: 500, letterSpacing: Math.min(40, Math.max(0, (f / 30 + t0 - slow)) * 16) }}>
        <Ink at={slow - 0.3} t0={t0} size={80} col={C.blue} under={C.pink} weight={600}>slow down here</Ink>
      </div>
    </Sheet>
  );
};
export const T2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <Card x={160} y={150} w={760} h={480} at={t0 + 0.05} t0={t0} rot={-4} shadow={C.pink}><Mono size={22} col={C.mute}>RUN 1</Mono><div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 54, marginTop: 20, color: C.ink }}>Turning seawater into drinking water</div></Card>
      <Card x={760} y={470} w={760} h={480} at={w('seawater') + 0.2} t0={t0} rot={3} shadow={C.pink}><Mono size={22} col={C.mute}>RUN 2</Mono><div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 54, marginTop: 20, color: C.ink }}>If You Live Next to the Ocean… (seawater)</div></Card>
      <Stamp text="TWICE" at={w('twice')} t0={t0} x={1500} y={400} rot={8} size={110} />
    </Sheet>
  );
};
export const T3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const ev = w('everybody');
  return (
    <Sheet>
      {Array.from({ length: 36 }, (_, i) => {
        const r = 380 + (i % 3) * 70, a = (i / 36) * Math.PI * 2; const k = p(w('picks') + i * 0.02, 0.3);
        const x = 960 + Math.cos(a) * r * 1.5, y = 560 + Math.sin(a) * r * 0.85;
        return <div key={i} style={{ position: 'absolute', left: x - 18, top: y - 30, opacity: k }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: C.ink, opacity: 0.8 }} /><div style={{ width: 52, height: 30, marginLeft: -8, marginTop: 4, borderRadius: '26px 26px 4px 4px', background: C.ink, opacity: 0.8 }} />
        </div>;
      })}
      {Array.from({ length: 36 }, (_, i) => {
        const r = 380 + (i % 3) * 70, a = (i / 36) * Math.PI * 2;
        return <Arrow key={i} x1={960 + Math.cos(a) * r * 1.35} y1={560 + Math.sin(a) * r * 0.75} x2={960 + Math.cos(a) * 250} y2={560 + Math.sin(a) * 140} at={ev - 0.4 + (i % 6) * 0.03} t0={t0} col={C.pinkT} w={3} />;
      })}
      <Card x={700} y={450} w={520} h={220} at={w('get')} t0={t0} shadow={C.pink} style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 60, color: C.pink, marginTop: 14 }}>seawater</div><Mono size={22} col={C.mute}>the topic it gives everybody</Mono>
      </Card>
    </Sheet>
  );
};
export const T4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <Card x={240} y={150} w={1440} h={780} at={t0 + 0.05} t0={t0} rot={-1} shadow={C.blue} style={{ background: '#FBF8F1 repeating-linear-gradient(180deg, transparent 0 78px, rgba(46,91,234,.22) 78px 81px)' }}>
        <div style={{ position: 'absolute', left: 120, top: 0, bottom: 0, width: 3, background: C.pinkT }} />
        <div style={{ marginLeft: 120, marginTop: 30 }}><Ink at={w('pick')} t0={t0} size={84} col={C.ink}>Pick something you've</Ink></div>
        <div style={{ marginLeft: 120, marginTop: 10 }}><Ink at={w('actually')} t0={t0} size={84}>actually wondered about.</Ink></div>
      </Card>
    </Sheet>
  );
};
export const T5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const cut = w('cut'), idea = w('idea');
  const dark = p(cut - 0.2, 0.15);
  return (
    <Sheet tone="ink">
      <div style={{ position: 'absolute', inset: 0, background: C.paper, opacity: 1 - dark }} />
      <div style={{ position: 'absolute', left: 150, top: 190 }}><Ink at={w('power')} t0={t0} size={130} col={dark > 0.5 ? '#fff' : C.ink} under={C.pink}>Power cut.</Ink></div>
      <div style={{ position: 'absolute', left: 160, top: 360 }}><Ink at={w('summer')} t0={t0} size={60} col={C.yel} under={C.pink} weight={500}>last summer</Ink></div>
      {/* fridge outline */}
      <div style={{ position: 'absolute', left: 1250, top: 170, width: 380, height: 720, border: `8px solid ${C.yel}`, borderRadius: 30, opacity: p(idea - 0.6, 0.4) }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 250, height: 8, background: C.yel }} />
        <div style={{ position: 'absolute', right: 40, top: 90, width: 14, height: 90, background: C.yel, borderRadius: 7 }} />
        <div style={{ position: 'absolute', right: 40, top: 300, width: 14, height: 140, background: C.yel, borderRadius: 7 }} />
      </div>
      <div style={{ position: 'absolute', left: 160, top: 560, width: 980 }}><Ink at={idea} t0={t0} size={76} col="#fff" under={C.pink} weight={600}>How did people keep food cold before fridges?</Ink></div>
    </Sheet>
  );
};
export const T6: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <Phone src="short.mp4" x={1150} y={110} h={800} from={23} t0={t0} at={t0 + 0.05} tint={C.blue} credit="our Short" rot={2} />
      <div style={{ position: 'absolute', left: 150, top: 220 }}><Ink at={w('fridge')} t0={t0} size={110} col={C.ink}>A fridge made of</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 360 }}><Ink at={w('clay')} t0={t0} size={130}>two clay pots</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 530 }}><Ink at={w('wet')} t0={t0} size={110} col={C.ink}>+ wet sand.</Ink></div>
    </Sheet>
  );
};
export const T7: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const ch = w('chain');
  const probs = ['too much sun', 'sand dry by 4 pm', 'a humid week'];
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 150, top: 120 }}><Ink at={ch} t0={t0} size={96} col={C.ink}>A whole chain of problems.</Ink></div>
      <div style={{ position: 'absolute', left: 150, top: 300, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'flex-start' }}>
        {probs.map((s, i) => <div key={s} style={{ marginLeft: i * 120, display: 'flex', alignItems: 'center', gap: 24 }}>
          {i > 0 && <span style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 60, color: C.ink, opacity: p(ch + 0.4 + i * 0.35, 0.3) }}>↳</span>}
          <Chip at={ch + 0.4 + i * 0.35} t0={t0} col={C.pink} size={50}>! {s}</Chip></div>)}
      </div>
      <Stamp text="PERFECT" at={w('perfect')} t0={t0} x={1300} y={760} rot={-7} size={110} col={C.blue} />
    </Sheet>
  );
};

// ── BUILD ─────────────────────────────────────────────────────────────
export const B1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const files = ['engine/world3d.js', 'render.mjs', 'audio/mix.py', 'tools/tts.py', 'projects/clay-pot-fridge/'];
  return (
    <Sheet>
      <Card x={150} y={170} w={900} h={700} at={w('studio') - 0.2} t0={t0} rot={-1.5}>
        <Mono size={24} col={C.mute}>free · open in Claude Code</Mono>
        <div style={{ fontFamily: F.disp, fontWeight: 800, fontSize: 66, color: C.blue, marginTop: 8 }}>whatif-3d-studio/</div>
        {files.map((f, i) => <Mono key={f} size={32} style={{ marginTop: 18 }}>├─ {f}</Mono>)}
      </Card>
      <div style={{ position: 'absolute', left: 1180, top: 300 }}><Ink at={w('3d')} t0={t0} size={100} col={C.ink}>a free 3D studio</Ink></div>
      <div style={{ position: 'absolute', left: 1180, top: 440 }}><Ink at={w('claude', w('for'))} t0={t0} size={100}>for Claude</Ink></div>
      <div style={{ position: 'absolute', left: 1180, top: 640 }}><Chip at={w('description')} t0={t0} col={C.ink} size={36}>↓ link in the description</Chip></div>
    </Sheet>
  );
};
const CODE = [
  "export function girl() {",
  "  const g = new THREE.Group(), skin = M(COL.skin), …",
  "  const torso = cap(0.17, 0.3, shirt); torso.position.y = 0.9; …",
  "  const head = new THREE.Group(); head.position.y = 1.36; …",
  "",
  "S('s14', { build(s, T) { addFridge(s, T, [0, 0, 0], …",
  "  draw(s, t) { s.wi.update(t + 2); },",
  "  ov(g, t, info) { pill(g, t, 'IT DRIES OFF',",
  "    { at: L(info, 'dries') ?? 0.2, … }); } });",
];
export const B2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const sc = w('script'), cd = w('builds');
  return (
    <Sheet>
      <Card x={110} y={170} w={420} h={250} at={sc} t0={t0} rot={-2} shadow={C.blue}><Mono size={22} col={C.mute}>input</Mono><div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 50 }}>script.txt</div></Card>
      <Card x={110} y={480} w={420} h={250} at={w('card', sc)} t0={t0} rot={1.5} shadow={C.pink} bg={C.yel}><Mono size={22} col={C.mute}>input</Mono><div style={{ fontFamily: F.disp, fontWeight: 700, fontSize: 50 }}>STYLE_CARD.md</div></Card>
      <Arrow x1={560} y1={460} x2={680} y2={460} at={cd - 0.3} t0={t0} />
      <div style={{ position: 'absolute', left: 710, top: 150, width: 1100, height: 760, borderRadius: 16, background: C.ink, boxShadow: `14px 14px 0 ${C.blue}`, padding: 34, boxSizing: 'border-box', opacity: p(cd, 0.4) }}>
        <Mono size={20} col="rgba(255,255,255,.45)">sets/yard.js + shots/01_all.js · real code from our Short</Mono>
        {CODE.map((l, i) => <div key={i} style={{ opacity: p(cd + 0.2 + i * 0.18, 0.2) }}><Mono size={29} col={l.includes("'") ? C.yel : '#E9E6DE'} style={{ whiteSpace: 'pre' }}>{l}</Mono></div>)}
      </div>
      <div style={{ position: 'absolute', left: 1120, top: 860, opacity: p(w('code'), 0.3) }}><Chip at={w('code')} t0={t0} col={C.pink} size={34}>every shot = a 3D scene, in code</Chip></div>
    </Sheet>
  );
};
export const B3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 90 }}><Ink at={w('characters')} t0={t0} size={90} col={C.ink}>Our characters</Ink></div>
      <Thumb src="sf_3.jpg" x={150} y={260} w={380} at={w('girl')} t0={t0} col={C.blue} rot={-2} />
      <Thumb src="ot33.jpg" x={640} y={260} w={380} at={w('goat')} t0={t0} col={C.blue} rot={2} />
      <div style={{ position: 'absolute', left: 1120, top: 330, display: 'flex', flexDirection: 'column', gap: 30, alignItems: 'flex-start' }}>
        <Chip at={w('girl')} t0={t0} size={40}>a girl in a red cap</Chip>
        <Chip at={w('goat')} t0={t0} size={40}>a goat…</Chip>
        <Chip at={w('plant')} t0={t0} col={C.pink} size={40}>…with its eye on her plant</Chip>
      </div>
    </Sheet>
  );
};
export const B4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Sheet>
      <Phone src="short.mp4" x={300} y={100} h={820} from={35.6} t0={t0} at={t0 + 0.05} tint={C.blue} />
      <Phone src="short.mp4" x={1100} y={100} h={820} from={38.9} t0={t0} at={w('arrow') - 0.2} tint={C.blue} />
      <div style={{ position: 'absolute', left: 300, top: 960 }}><Chip at={w('label')} t0={t0} col={C.ink} size={30}>a label on the word that matters</Chip></div>
      <div style={{ position: 'absolute', left: 1100, top: 960 }}><Chip at={w('heat')} t0={t0} col={C.ink} size={30}>an arrow: where the heat goes</Chip></div>
    </Sheet>
  );
};
export const B5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const same = w('same');
  return (
    <Sheet>
      <div style={{ position: 'absolute', left: 120, top: 80 }}><Ink at={same} t0={t0} size={90} col={C.ink}>Same pieces, every shot.</Ink></div>
      <div style={{ position: 'absolute', left: 120, top: 250, width: 1700, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {Array.from({ length: 34 }, (_, i) => {
          const k = p(t0 + 0.1 + i * 0.07, 0.25);
          return <div key={i} style={{ width: 92, height: 164, borderRadius: 8, overflow: 'hidden', opacity: k, boxShadow: `4px 4px 0 ${C.blue}` }}><Img src={cv(ot(i))} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 120, bottom: 60 }}><Chip at={w('identical')} t0={t0} size={34}>identical from the first shot to the last</Chip></div>
    </Sheet>
  );
};
export { Halftone, Hi };
