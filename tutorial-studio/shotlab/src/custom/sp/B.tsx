// Video 8 shots: prompts 3-7 and the ending
import React from 'react';
import { C, D, F, EASE, mix, useShot, Ground, Say, Fade, Pop, Mono, Note, Loop, Strike, Arrow, Tick, Card, Typed, Sheet, Chip, Lines, Count, TITLES, WORDS, norm, hash } from './sp';
import type { ShotP } from './sp';
import { PromptCard, Hand } from './A';

// ── PROMPT 3: first line is the plot
export const C2: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const sb = w('sent'), st = w('strict');
  return (
    <Ground>
      {[0, 1, 2].map((i) => {
        const k = p(t0 + i * 0.3, 0.45, EASE.out);
        return (
          <Sheet key={i} w={520} h={340} head={`HOOK · DRAFT ${i + 1}`} headCol={C.ink2} style={{ left: 150 + i * 330, top: 300 + i * 60, transform: `rotate(${(i - 1) * 4}deg) translateY(${(1 - k) * 600}px)`, zIndex: i }}>
            <Lines n={6} seed={i + 4} />
          </Sheet>
        );
      })}
      {[0, 1, 2].map((i) => (
        <Pop key={i} at={sb + i * 0.25} t0={t0} rot={-12} style={{ position: 'absolute', left: 230 + i * 330, top: 470 + i * 60, zIndex: 10 }}>
          <div style={{ border: `6px solid ${C.berry}`, color: C.berry, ...D(54, 800), padding: '4px 22px', borderRadius: 8, background: 'rgba(255,253,247,.85)' }}>SENT BACK</div>
        </Pop>
      ))}
      <div style={{ position: 'absolute', left: 1420, top: 380, width: 440 }}>
        <Say text="So now the prompt is strict." t0={t0} from={st - 1.2} size={72} hot={['strict.']} />
      </div>
    </Ground>
  );
};
export const C3: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const l1 = t0 + 0.15, s15 = w('15'), s30 = w('30');
  const M: [number, number, string, string][] = [[0, l1, 'LINE 1', "the plot — and what's on screen"], [0.5, s15, '15 s', 'why it matters'], [1, s30, '30 s', 'one question, not answered yet']];
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 130, top: 110 }}><Mono size={30} col={C.mute}>PROMPT 3 · the first 30 seconds</Mono></div>
      <div style={{ position: 'absolute', left: 180, right: 180, top: 420, height: 10, background: 'rgba(247,240,225,.15)', borderRadius: 5 }}>
        <div style={{ height: 10, borderRadius: 5, background: C.tan, width: `${p(l1, s30 - l1 + 0.4, EASE.inOut) * 100}%` }} />
      </div>
      {M.map(([x, t, a, b], i) => {
        const k = p(t - 0.1, 0.4, EASE.out);
        return (
          <div key={i} style={{ position: 'absolute', left: 180 + x * 1560 - (i === 2 ? 470 : i === 1 ? 235 : 0), top: 330, width: 470, textAlign: i === 2 ? 'right' : i === 1 ? 'center' : 'left', opacity: k }}>
            <div style={{ ...D(56, 800), color: C.tan }}>{a}</div>
            <div style={{ position: 'absolute', left: i === 2 ? 'auto' : i === 1 ? 225 : 0, right: i === 2 ? 0 : 'auto', top: 80, width: 20, height: 20, borderRadius: 10, background: C.cream, transform: `scale(${k})` }} />
            <Card w={470} h={300} style={{ position: 'relative', top: 140, left: 0, transform: `translateY(${(1 - k) * 40}px) rotate(${(i - 1) * 1.5}deg)` }} ruled={false}>
              <div style={{ ...D(50, 700), color: C.ink, textAlign: 'left', marginTop: -10 }}>{b}</div>
            </Card>
          </div>
        );
      })}
    </Ground>
  );
};
export const C4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const n1 = t0 + 0.15, n2 = w('channel'), n3 = w("today's");
  const B: [number, string][] = [[n1, '"Hey guys!"'], [n2, '"Welcome back to the channel…"'], [n3, '"In today\'s video…"']];
  return (
    <Ground tone="deep">
      <div style={{ position: 'absolute', left: 150, top: 120 }}><Mono size={30} col={C.mute}>never in the opening:</Mono></div>
      {B.map(([t, s], i) => (
        <Fade key={i} at={t - 0.2} t0={t0} style={{ position: 'absolute', left: 150 + i * 90, top: 240 + i * 230 }}>
          <div style={{ position: 'relative', display: 'inline-block', ...D(110, 650, true), color: C.cream }}>{s}<Strike at={t + 0.3} t0={t0} sw={12} /></div>
        </Fade>
      ))}
    </Ground>
  );
};
export const C5: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const fv = w('five'), pk = w('pick'), fs = w('first');
  const pick = 3;
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 130, top: 100 }}><Say text="five versions. you pick one." t0={t0} from={fv - 0.3} size={84} hot={['five', 'pick']} /></div>
      {[1, 2, 3, 4, 5].map((v) => {
        const k = p(fv + v * 0.12, 0.45, EASE.out);
        const chosen = v === pick ? p(pk, 0.5, EASE.out) : 0;
        const fade = v !== pick ? p(pk + 0.2, 0.5) * 0.55 : 0;
        return (
          <Card key={v} w={300} h={400} n={`v${v}`} tabX={20} tabCol={v === pick ? C.mint : C.tan} dim={fade}
            style={{ left: 140 + (v - 1) * 340, top: mix(1100, 420, k) - chosen * 60, transform: `rotate(${(v - 3) * 2}deg) scale(${1 + chosen * 0.12})`, zIndex: v === pick ? 9 : v }}>
            <div style={{ ...D(34, 700), color: C.ink }}>Opening {v}</div>
            <div style={{ marginTop: 26 }}><Lines n={5} seed={v + 10} /></div>
            {v === 1 && <div style={{ position: 'absolute', left: 60, top: 60 }}><Tick at={fs + 0.2} t0={t0} size={150} cross /></div>}
          </Card>
        );
      })}
      <Note at={fs} t0={t0} size={56} col={C.tan} rot={-3} style={{ left: 120, top: 900 }}>the first one is almost never the one</Note>
    </Ground>
  );
};

// ── PROMPT 4: the template detector
const P4 = ['NEW: [new script]', 'OLD: [last three scripts]', 'List every structure, phrase and', 'opening these share. Be harsh.'];
export const D2: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const nw = w('new'), th = w('three,'), ls = w('list'), bh = w('harsh.');
  const docs: [string, number, string][] = [['NEW', nw, C.tan], ['OLD 1', th - 0.2, C.card2], ['OLD 2', th, C.card2], ['OLD 3', th + 0.2, C.card2]];
  return (
    <Ground>
      <PromptCard t0={t0} n={4} lines={P4} at={nw - 0.3} cps={24} hi={{ 2: ls, 3: bh }} x={620} w={1180} y={260} />
      {docs.map(([s, t, col], i) => {
        const k = p(t, 0.5, EASE.out);
        return (
          <div key={i} style={{ position: 'absolute', left: 120 + (i % 2) * 230, top: 280 + Math.floor(i / 2) * 300, width: 200, height: 260, background: '#FFFDF7', borderRadius: 6, padding: 16, opacity: k, transform: `translate(${(1 - k) * -200}px, 0) rotate(${(hash(i, 7) - 0.5) * 8}deg)`, boxShadow: '0 16px 30px rgba(0,0,0,.35)' }}>
            <div style={{ fontFamily: F.mono, fontSize: 22, background: col, color: C.ink, padding: '4px 10px', borderRadius: 4, display: 'inline-block', marginBottom: 14 }}>{s}</div>
            <Lines n={7} gap={12} seed={i + 20} />
          </div>
        );
      })}
    </Ground>
  );
};
// the real chapter skeletons (videos 2 and 3 as published; video 4's first draft from its script notes)
const COLS: [string, string[]][] = [
  ['Video 2 · AI micro-dramas', ['Hook: watch this', 'Showcase', 'The trap', 'Step 1', 'Step 2', 'Result']],
  ['Video 3 · 3D What If', ['Hook: watch this', 'Showcase', 'The trap', 'Step 1', 'Step 2', 'Result']],
  ['Video 4 · horror, first draft', ['Hook', 'Showcase', 'The trap', 'Step 1', 'Step 2', 'Result']],
];
export const D3: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const rows = [w('hook,'), w('showcase,'), w('trap,'), w('step'), w('step', w('step') + 0.2), w('result.')];
  return (
    <Ground>
      {COLS.map(([h, items], c) => {
        const k = p(t0 + c * 0.2, 0.45, EASE.out);
        return (
          <div key={c} style={{ position: 'absolute', left: 130 + c * 570, top: 120, width: 520, opacity: k, transform: `translateY(${(1 - k) * 60}px)` }}>
            <Mono size={26} col={c === 2 ? C.tan : C.mute} style={{ marginBottom: 18 }}>{h}</Mono>
            {items.map((s, r) => {
              const hk = p(rows[r] - 0.05, 0.25);
              return <div key={r} style={{ height: 98, marginBottom: 14, borderRadius: 10, background: hk > 0.5 ? C.card : 'rgba(247,240,225,.10)', display: 'flex', alignItems: 'center', padding: '0 26px', ...D(42, 700), color: hk > 0.5 ? C.ink : C.cream, transform: `scale(${1 + Math.sin(hk * Math.PI) * 0.04})` }}>{s}</div>;
            })}
          </div>
        );
      })}
      {rows.map((t, r) => {
        const k = p(t + 0.1, 0.3, EASE.inOut);
        return <div key={r} style={{ position: 'absolute', left: 115, top: 174 + r * 112, height: 110, width: `${k * 1690}px`, border: `5px solid ${C.berry}`, borderRadius: 14, opacity: 0.9 }} />;
      })}
    </Ground>
  );
};
export const D4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const sm = w('same');
  return (
    <Ground tone="cream">
      <div style={{ position: 'absolute', left: 170, top: 270 }}>
        <Say text="Different topic," t0={t0} size={170} col={C.ink2} weight={500} italic />
        <Say text="same video." t0={t0} from={sm - 0.3} size={210} col={C.berry} weight={800} />
      </div>
    </Ground>
  );
};
export const D5: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const rp = w('repetitive'), sc = w('same');
  const k = p(t0, 0.5, EASE.out);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 200, top: 220, width: 1520, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
        <Mono size={28} col={C.mute}>YOUTUBE CHANNEL MONETIZATION POLICIES · "inauthentic content"</Mono>
        <div style={{ ...D(64, 500), color: C.cream, lineHeight: 1.3, marginTop: 30 }}>
          “content that looks like it's made with a template, or that may feel{' '}
          <span style={{ position: 'relative', color: C.tan, fontStyle: 'italic' }}>repetitive<Loop x={-30} y={-14} w={360} h={110} at={rp} t0={t0} /></span>{' '}
          to viewers after watching several videos in a row from <span style={{ background: `linear-gradient(${C.tan},${C.tan}) left bottom / ${p(sc, 0.4) * 100}% 8px no-repeat`, paddingBottom: 6 }}>the same channel.</span>”
        </div>
        <Mono size={24} col={C.mute} style={{ marginTop: 40 }}>support.google.com/youtube/answer/1311392</Mono>
      </div>
    </Ground>
  );
};
const HORROR = ['I asked for a scary story four times', 'The Second Knock', 'The moment it turned', 'What I actually asked for', 'Reading it like a secret', 'The camera never opens the closet', 'The loudest part is silence', 'One closet, not four baby monitors'];
export const D6: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const rw = w('rewrote'), ch = w('chapters'), st = w('story');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 130, top: 150, width: 420 }}>
        <Mono size={26} col={C.mute} style={{ marginBottom: 18 }}>before</Mono>
        {['Hook', 'Showcase', 'The trap', 'Step 1', 'Step 2', 'Result'].map((s, i) => (
          <div key={i} style={{ position: 'relative', ...D(40, 600), color: C.mute, margin: '0 0 22px' }}><span style={{ position: 'relative' }}>{s}<Strike at={rw + i * 0.08} t0={t0} sw={5} /></span></div>
        ))}
      </div>
      <Arrow x1={560} y1={520} x2={700} y2={520} at={rw + 0.3} t0={t0} bend={0} />
      <div style={{ position: 'absolute', left: 760, top: 150, width: 1040 }}>
        <Mono size={26} col={C.mint} style={{ marginBottom: 18 }}>the published horror video's chapters</Mono>
        {HORROR.map((s, i) => {
          const k = p(ch + i * 0.18, 0.35, EASE.out);
          return <div key={i} style={{ background: C.card, borderRadius: 8, padding: '10px 22px', marginBottom: 12, ...D(36, 700), color: C.ink, opacity: k, transform: `translateX(${(1 - k) * 60}px)` }}><span style={{ color: C.tan, marginRight: 16 }}>{i + 1}</span>{s}</div>;
        })}
      </div>
      <Note at={st + 0.2} t0={t0} size={54} col={C.tan} rot={-3} style={{ left: 130, top: 860 }}>chapters follow the story</Note>
    </Ground>
  );
};
export const D7: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const yu = w('you,');
  return (
    <Ground tone="deep">
      <div style={{ position: 'absolute', left: 160, top: 300, width: 1600 }}>
        <Say text="the only prompt that's really about" t0={t0} size={90} />
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 50, marginTop: 20 }}>
          <Pop at={yu - 0.1} t0={t0}><div style={{ ...D(240, 800, true), color: C.mint }}>you</div></Pop>
          <Fade at={yu + 0.6} t0={t0}><div style={{ position: 'relative', ...D(100, 500), color: C.mute }}>not the topic<Strike at={yu + 1.1} t0={t0} sw={8} /></div></Fade>
        </div>
      </div>
    </Ground>
  );
};

// ── PROMPT 5: receipts
export const E2: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const sr = w('source'), cut = w('cut');
  const R: [string, string, string, number][] = [
    ['A faceless Bonnie and Clyde video did about 252x its channel\'s usual views.', 'research.md · checked 24 Dec 2026', C.mintD, sr],
    ['YouTube won\'t pay for content that feels mass-produced.', 'support.google.com/youtube/answer/1311392', C.mintD, sr + 0.4],
    ['Channels like this earn thousands a month.', 'NO SOURCE → CUT', C.berry, cut],
  ];
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 130, top: 90 }}>
        <Mono size={30} col={C.cream}><span style={{ color: C.tan }}>PROMPT 5 ›</span> every number, name and claim: source + date. none? mark it CUT.</Mono>
      </Fade>
      <Sheet w={1660} h={720} head="SCRIPT · claims checked" style={{ left: 130, top: 200 }}>
        {R.map(([c, src, col, t], i) => {
          const k = p(t, 0.4, EASE.out);
          return (
            <div key={i} style={{ padding: '24px 0', borderBottom: '2px solid rgba(30,36,33,.08)' }}>
              <div style={{ position: 'relative', display: 'inline-block', ...D(42, 600), color: C.ink }}>{c}{i === 2 && <Strike at={cut + 0.4} t0={t0} sw={6} />}</div>
              <div style={{ marginTop: 14, opacity: k, transform: `translateX(${(1 - k) * 30}px)` }}><Chip size={24} bg={col} fg={C.cream}>{src}</Chip></div>
            </div>
          );
        })}
        <Mono size={20} col={C.ink2} style={{ marginTop: 18 }}>row 3 is a made-up example of an unsourced claim</Mono>
      </Sheet>
    </Ground>
  );
};
export const E3: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const su = w('sure.'), ev = w('everything.');
  const k = p(t0, 0.45, EASE.out);
  return (
    <Ground tone="deep">
      <div style={{ position: 'absolute', left: 200, top: 300, width: 1000, background: C.card, borderRadius: '40px 40px 40px 6px', padding: '50px 60px', transform: `scale(${mix(0.8, 1, k)})`, opacity: k }}>
        <div style={{ ...D(60, 650), color: C.ink, lineHeight: 1.2 }}>"Most viewers can't tell AI voices apart from real ones, so…"</div>
      </div>
      <Pop at={su} t0={t0} rot={-10} style={{ position: 'absolute', left: 1020, top: 230 }}>
        <div style={{ border: `8px solid ${C.berry}`, color: C.berry, ...D(90, 800), padding: '6px 30px', borderRadius: 12, background: 'rgba(10,33,30,.85)' }}>SOURCE?</div>
      </Pop>
      <Mono size={22} col={C.mute} style={{ position: 'absolute', left: 210, top: 250 }}>an example of a sure-sounding line</Mono>
      <div style={{ position: 'absolute', left: 200, top: 760 }}><Say text="AI is very good at sounding sure." t0={t0} size={70} hot={['sure.']} /></div>
      <Note at={ev - 0.2} t0={t0} size={54} col={C.mint} rot={-2} style={{ left: 1320, top: 600 }}>{'so prompt 5 runs\non everything'}</Note>
    </Ground>
  );
};
export const E4: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const bk = w('bank'), gs = w('guessing');
  return (
    <Ground tone="cream">
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 160, top: 120 }}><Mono size={28}>video 6 · 7 Faceless Niches That Still Get Paid</Mono></Fade>
      <div style={{ position: 'absolute', left: 160, top: 190 }}><Say text="It's why, in an earlier video, I said:" t0={t0} size={60} col={C.ink2} weight={500} /></div>
      <div style={{ position: 'absolute', left: 160, top: 300, width: 1600 }}>
        <Say text={'"I can\'t see anybody\'s bank account."'} t0={t0} from={bk - 1.2} size={104} col={C.ink} hot={['bank']} hotCol={C.berry} />
      </div>
      <div style={{ position: 'absolute', left: 170, top: 680, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, opacity: p(gs - 0.3) }}><Tick at={gs} t0={t0} size={70} cross /><div style={{ ...D(66, 650), color: C.ink }}>earnings: not guessed</div></div>
      </div>
    </Ground>
  );
};
export const E5: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const sh = w('showed'), dt = w('date');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 170, top: 180 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}><Tick at={t0 + 0.4} t0={t0} size={80} /><div style={{ ...D(80, 650), color: C.cream }}>views were public</div></div>
      </div>
      <Fade at={sh - 0.2} t0={t0} dy={50} style={{ position: 'absolute', left: 260, top: 400 }}>
        <div style={{ ...D(190, 800), color: C.cream }}>203,651 <span style={{ ...D(90, 500, true), color: C.mute }}>views</span></div>
      </Fade>
      <Pop at={dt} t0={t0} rot={-6} style={{ position: 'absolute', left: 1080, top: 680 }}>
        <div style={{ border: `7px solid ${C.mint}`, color: C.mint, ...D(58, 800), padding: '8px 28px', borderRadius: 10 }}>CHECKED 24 DEC 2026</div>
      </Pop>
    </Ground>
  );
};
export const E6: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const rm = w('remember');
  return (
    <Ground tone="deep">
      <div style={{ position: 'absolute', left: 170, top: 300, width: 1600 }}>
        <Say text="Wrong numbers don't just look bad." t0={t0} size={96} col={C.mute} weight={500} />
        <div style={{ height: 40 }} />
        <Say text="People remember them." t0={t0} from={rm - 0.6} size={150} hot={['remember']} hotCol={C.berry} weight={800} />
      </div>
    </Ground>
  );
};

// ── PROMPT 6: shot list on the words
// the real words of prompt 1's result line and their real timings, replayed: the counter fires on "252"
const DEMO = (() => {
  const i0 = WORDS.findIndex((x) => norm(x.w) === '252');
  return WORDS.slice(i0 - 2, i0 + 5);
})();
const Wave: React.FC<{ t0: number; seed?: number }> = ({ t0, seed = 1 }) => {
  const { f } = useShot(t0);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5, height: 120 }}>
      {Array.from({ length: 150 }, (_, i) => <div key={i} style={{ width: 6, borderRadius: 3, background: 'rgba(247,240,225,.35)', height: 10 + 100 * Math.abs(Math.sin(i * 0.37 + seed) * Math.sin(i * 0.11 + f / 40)) }} />)}
    </div>
  );
};
export const F2: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const dr = w('drift'), sd = w('said.');
  const k = p(dr, 1.2, EASE.inOut);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 140, top: 110 }}><Say text="the pictures drift away from what's being said" t0={t0} size={64} hot={['drift']} hotCol={C.berry} style={{ width: 1650 }} /></div>
      <div style={{ position: 'absolute', left: 140, top: 420 }}><Wave t0={t0} /></div>
      <div style={{ position: 'absolute', left: 520, top: 400, width: 6, height: 160, background: C.tan }} />
      <Mono size={26} col={C.tan} style={{ position: 'absolute', left: 470, top: 360 }}>"252"</Mono>
      <div style={{ position: 'absolute', left: 520 + k * 330, top: 620, width: 420, height: 236, borderRadius: 10, background: C.card, padding: 20 }}>
        <div style={{ ...D(110, 800), color: C.ink }}>252×</div>
        <Mono size={22}>the picture for "252"</Mono>
      </div>
      <Pop at={sd} t0={t0} rot={-5} style={{ position: 'absolute', left: 1330, top: 660 }}><Chip size={40} bg={C.berry} fg={C.cream}>LATE +1.2 s</Chip></Pop>
    </Ground>
  );
};
const P6 = ['Here are the word timings of my voiceover.', 'Plan one visual per idea.', 'Start each shot just before the word', 'that introduces it.', 'Change the picture every 4 to 6 seconds.', 'Never put two similar layouts together.'];
export const F3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tm = w('timings'), pl = w('plan'), stt = w('start');
  return (
    <Ground>
      <PromptCard t0={t0} n={6} lines={P6} at={t0 + 0.4} cps={30} hi={{ 1: pl, 2: stt, 3: stt + 0.6 }} x={680} w={1130} y={250} size={30} />
      <Fade at={tm - 0.2} t0={t0} dx={-60} dy={0} style={{ position: 'absolute', left: 110, top: 300 }}>
        <Sheet w={500} h={520} head="words.json" headCol={C.ink}>
          {DEMO.map((x, i) => <div key={i} style={{ fontFamily: F.mono, fontSize: 25, color: C.ink, margin: '10px 0' }}>{'{'}<span style={{ color: C.mintD }}>"{x.w}"</span>, <span style={{ color: C.tan }}>{x.s.toFixed(2)}</span>{'}'}</div>)}
        </Sheet>
      </Fade>
    </Ground>
  );
};
export const F4: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const ch = w('change'), nv = w('never'), lay = w('layouts');
  const ticks = [0.05, 0.2, 0.36, 0.52, 0.66, 0.84];
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 140, top: 230 }}><Wave t0={t0} seed={3} /></div>
      {ticks.map((x, i) => {
        const k = p(t0 + 0.3 + i * 0.25, 0.35, EASE.out);
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: 140 + x * 1640, top: 200, width: 4, height: 180, background: C.tan, opacity: 0.8 }} />
            <div style={{ position: 'absolute', left: 140 + x * 1640 - 18, top: 420, width: (ticks[i + 1] ?? 0.98) * 1640 - x * 1640 - 8, height: 120, borderRadius: 10, background: i % 2 ? C.card : C.mint, opacity: k, transform: `translateY(${(1 - k) * -80}px)` }} />
          </React.Fragment>
        );
      })}
      <Fade at={ch - 0.2} t0={t0} style={{ position: 'absolute', left: 140, top: 600 }}>
        <div style={{ ...D(76, 700), color: C.cream }}>a new picture every <span style={{ color: C.tan }}>4–6 s</span></div>
      </Fade>
      <Fade at={nv - 0.2} t0={t0} style={{ position: 'absolute', left: 140, top: 740, display: 'flex', alignItems: 'center', gap: 30 }}>
        <div style={{ width: 200, height: 112, borderRadius: 8, background: C.card }} /><div style={{ width: 200, height: 112, borderRadius: 8, background: C.card }} />
        <Tick at={lay} t0={t0} size={90} cross />
        <div style={{ ...D(56, 600, true), color: C.cream }}>two look-alikes in a row</div>
      </Fade>
    </Ground>
  );
};
export const F5: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  // replay the real timings of "…doing about 252 times its channel's usual views" starting 0.5 s into the shot
  const base = t0 + 0.6 - DEMO[0].s;
  const t252 = DEMO.find((x) => norm(x.w) === '252')!.s + base;
  const k = p(t252, 0.35, EASE.out);
  const sy = w('says');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 140, top: 110 }}><Mono size={30} col={C.mute}>every number appears on the word that says it</Mono></div>
      <div style={{ position: 'absolute', left: 140, top: 230, display: 'flex', gap: 22, flexWrap: 'wrap', width: 1640 }}>
        {DEMO.map((x, i) => {
          const on = p(x.s + base, 0.12);
          return <div key={i} style={{ ...D(76, 700), color: on > 0.5 ? (norm(x.w) === '252' ? C.tan : C.cream) : 'rgba(247,240,225,.25)' }}>{x.w}</div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 540, top: 430, ...D(330, 800, true), color: C.tan, opacity: k, transform: `scale(${mix(1.5, 1, k)})`, transformOrigin: 'left center' }}><Count to={252} at={t252} t0={t0} dur={0.6} />×</div>
      <Note at={sy + 0.4} t0={t0} size={58} col={C.mint} rot={-3} style={{ left: 1260, top: 820 }}>not a second late</Note>
    </Ground>
  );
};
export const F6: React.FC<ShotP> = ({ t0 }) => {
  const { p, f, w } = useShot(t0);
  const vd = w('video.');
  const k = p(vd, 0.5);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 130, top: 230, width: 780, height: 500, borderRadius: 14, background: '#2A3D39', opacity: p(t0 + 0.3), padding: 40 }}>
        <div style={{ width: '100%', height: 300, background: 'rgba(247,240,225,.12)', borderRadius: 8 }} />
        <div style={{ ...D(64, 700), color: C.mute, marginTop: 30 }}>a slideshow</div>
      </div>
      <div style={{ position: 'absolute', left: 1010, top: 230, width: 780, height: 500, borderRadius: 14, background: C.card, opacity: k, padding: 40, overflow: 'hidden' }}>
        <div style={{ position: 'relative', width: '100%', height: 300, background: C.ground2, borderRadius: 8, overflow: 'hidden' }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: ((f * (3 + i * 2) + i * 200) % 900) - 120, top: 40 + i * 80, width: 120, height: 60, borderRadius: 30, background: [C.tan, C.mint, C.cream][i] }} />)}
        </div>
        <div style={{ ...D(64, 800), color: C.ink, marginTop: 30 }}>a video</div>
      </div>
      <div style={{ position: 'absolute', left: 130, top: 800 }}><Say text="it's a small thing, but it's the difference" t0={t0} size={58} /></div>
    </Ground>
  );
};

// ── PROMPT 7: the upload check
const P7 = ['Check this script, title and thumbnail text', "against YouTube's monetization and ad rules.", 'Quote the exact policy line for every problem.', 'Ask me what you can\'t see: reused clips, music,', 'anything realistic that was made with AI.'];
export const G2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const qt = w('quote');
  return (
    <Ground>
      <PromptCard t0={t0} n={7} lines={P7} at={t0 + 0.2} cps={34} hi={{ 2: qt }} x={200} w={1520} y={260} />
    </Ground>
  );
};
export const G3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const T: [number, string, string][] = [[w('swearing'), 'swearing in the title', 'limited or no ads'], [w('gore'), 'gore in the first seconds', 'limited ads'], [w('persona'), 'an AI persona giving money advice', 'channel-level risk'], [w('realistic'), 'a realistic scene, AI box not ticked', 'disclosure needed']];
  return (
    <Ground>
      {T.map(([t, a, b], i) => (
        <Pop key={i} at={t - 0.1} t0={t0} rot={(i % 2 ? 1 : -1) * 1.5} style={{ position: 'absolute', left: 130 + (i % 2) * 850, top: 170 + Math.floor(i / 2) * 400 }}>
          <Card w={800} h={330} ruled={false}>
            <div style={{ ...D(58, 750), color: C.ink, lineHeight: 1.1, marginTop: -30 }}>{a}</div>
            <div style={{ marginTop: 30 }}><Chip size={28} bg={i === 2 ? C.berry : C.tanSoft} fg={i === 2 ? C.cream : C.ink}>{b}</Chip></div>
          </Card>
        </Pop>
      ))}
    </Ground>
  );
};
// the real output of upload_check.py from video 7 (a demo script written to fail)
const REPORT: [string, 'warn' | 'ok' | 'q' | 'no'][] = [
  ['Swearing up front / title / thumbnail', 'warn'], ['Gore as the hook', 'warn'], ["Reading someone else's words", 'warn'], ["Other people's clips or songs", 'ok'],
  ['Slideshow / scrolling text', 'q'], ['Random AI clips, fake real events', 'warn'], ['AI persona giving expert advice', 'no'], ['AI disclosure', 'q'], ['Same template as past videos', 'q'], ['Channel-wide risk', 'no'],
];
export const G4: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const sk = w('skill');
  const col = { warn: C.tan, ok: C.mintD, q: C.ink2, no: C.berry };
  const lab = { warn: 'LIMITED', ok: 'OK', q: 'ASKS YOU', no: 'FIX FIRST' };
  return (
    <Ground>
      <Sheet w={1100} h={820} head="upload-check · report" headCol={C.ink} style={{ left: 120, top: 130, transform: 'rotate(-0.8deg)' }}>
        {REPORT.map(([s, k], i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 0', borderBottom: '2px solid rgba(30,36,33,.07)', opacity: p(t0 + 0.1 + i * 0.12, 0.3) }}>
            <div style={{ fontFamily: F.mono, fontSize: 27, color: C.ink }}>{i + 1}. {s}</div>
            <Chip size={20} bg={col[k]} fg={C.cream}>{lab[k]}</Chip>
          </div>
        ))}
      </Sheet>
      <Pop at={sk} t0={t0} rot={4} style={{ position: 'absolute', left: 1300, top: 300 }}><Chip size={40}>free skill · video 7</Chip></Pop>
      <Note at={sk + 0.4} t0={t0} size={46} col={C.cream} rot={-3} style={{ left: 1290, top: 430 }}>{'a real run on a script\nwritten to fail'}</Note>
    </Ground>
  );
};
export const G5: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const mo = w('money'), ef = w('effort.');
  return (
    <Ground tone="cream">
      <div style={{ position: 'absolute', left: 200, top: 260, display: 'flex', flexDirection: 'column', gap: 70 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}><div style={{ ...D(90, 750), color: C.ink, width: 520 }}>money saved</div><div style={{ height: 70, width: 900 * p(mo, 0.7, EASE.out), background: C.mintD, borderRadius: 10 }} /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}><div style={{ ...D(90, 750), color: C.ink, width: 520 }}>effort</div><div style={{ height: 70, width: 130 * p(ef, 0.5, EASE.out), background: C.tan, borderRadius: 10 }} /></div>
      </div>
    </Ground>
  );
};

// ── END
export const Z1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const up = w('upload');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 100 }}><Say text="If I could only keep one…" t0={t0} size={84} /></div>
      <Hand t0={t0} at={t0 - 0.3} lift={7} liftAt={up - 0.3} />
      <div style={{ position: 'absolute', left: 1560, top: 300 }}><Tick at={up + 0.4} t0={t0} size={150} cross /></div>
    </Ground>
  );
};
export const Z2: React.FC<ShotP> = ({ t0 }) => {
  const { p, w } = useShot(t0);
  const tw = w('two,'), dt = w('detail');
  return (
    <Ground>
      {[1, 2, 3, 4, 5, 6, 7].map((n) => {
        const out = n === 2 ? 0 : p(tw + 0.1 + Math.abs(n - 2) * 0.05, 0.6, EASE.inOut);
        const ctr = n === 2 ? p(tw, 0.7, EASE.inOut) : 0;
        return (
          <Card key={n} w={300} h={420} n={n} tabX={22} tabCol={n === 2 ? C.mint : C.tan}
            style={{ left: mix(115 + (n - 1) * 250, 790, ctr) + (n < 2 ? -1 : 1) * out * 1600, top: 430 - ctr * 180, transform: `rotate(${(n - 4) * 2.2 * (1 - ctr)}deg) scale(${1 + ctr * 0.55})`, zIndex: n === 2 ? 20 : n, opacity: 1 - out * 0.3 }}>
            <div style={{ ...D(36, 750), color: C.ink, lineHeight: 1.08, width: 220 }}>{TITLES[n - 1]}</div>
          </Card>
        );
      })}
      <Note at={dt + 0.3} t0={t0} size={60} col={C.mint} rot={-3} style={{ left: 1320, top: 760 }}>keep this one</Note>
    </Ground>
  );
};
export const Z3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const bt = w('better.'), yr = w('yours.');
  return (
    <Ground tone="deep">
      <Fade at={t0 + 0.1} t0={t0} style={{ position: 'absolute', left: 170, top: 260 }}><div style={{ ...D(76, 600), color: C.mute }}>every other prompt → <span style={{ color: C.cream }}>a better video</span></div></Fade>
      <Fade at={bt + 0.3} t0={t0} style={{ position: 'absolute', left: 170, top: 470 }}><div style={{ ...D(96, 750), color: C.cream }}>prompt 2 →</div></Fade>
      <Pop at={yr - 0.2} t0={t0} rot={-3} style={{ position: 'absolute', left: 820, top: 420 }}><div style={{ ...D(200, 800, true), color: C.mint }}>yours.</div></Pop>
    </Ground>
  );
};
export const Z4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const fr = w('free'), wd = w('word'), sk = w('skill'), od = w('order.');
  return (
    <Ground>
      <Fade at={t0 + 0.1} t0={t0} dy={60} style={{ position: 'absolute', left: 160, top: 210 }}>
        <Sheet w={620} h={620} head="seven-prompts.md" headCol={C.ink}>
          {TITLES.map((t, i) => <div key={i} style={{ fontFamily: F.mono, fontSize: 27, color: C.ink, margin: '14px 0' }}><span style={{ color: C.tan }}>## {i + 1}.</span> {t}</div>)}
        </Sheet>
      </Fade>
      <Fade at={sk - 0.3} t0={t0} dy={60} style={{ position: 'absolute', left: 860, top: 330 }}>
        <Sheet w={560} h={400} head="seven-prompts / SKILL.md" headCol={C.mintD}>
          {['1 find the topic', '2 the story', '3 the hook', '4 template check', '5 receipts', '6 shot list', '7 upload check'].map((s, i) => <div key={i} style={{ fontFamily: F.mono, fontSize: 24, color: C.ink, margin: '6px 0' }}>→ {s}</div>)}
        </Sheet>
      </Fade>
      <Pop at={fr} t0={t0} rot={-6} style={{ position: 'absolute', left: 1490, top: 200 }}><div style={{ ...D(130, 800), color: C.tan }}>FREE</div></Pop>
      <Note at={wd} t0={t0} size={50} col={C.cream} rot={-3} style={{ left: 1480, top: 380 }}>word for word</Note>
      <Note at={od - 0.2} t0={t0} size={50} col={C.mint} rot={2} style={{ left: 1000, top: 780 }}>runs them in order</Note>
    </Ground>
  );
};
export const Z5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const T: [number, string, string][] = [[t0 + 0.1, 'Copy them.', C.cream], [w('change'), 'Change them.', C.cream], [w('make'), 'Make them yours.', C.mint]];
  return (
    <Ground tone="deep">
      {T.map(([t, s, col], i) => <Note key={i} at={t - 0.1} t0={t0} size={i === 2 ? 130 : 100} col={col} rot={-3 + i * 1.5} style={{ left: 200 + i * 140, top: 180 + i * 230 }}>{s}</Note>)}
    </Ground>
  );
};
export const Z6: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const wh = w('what');
  return (
    <Ground tone="cream">
      <div style={{ position: 'absolute', left: 170, top: 270, width: 1600 }}>
        <Say text="The prompt doesn't make the video yours." t0={t0} size={94} col={C.ink2} weight={500} />
        <div style={{ height: 50 }} />
        <Say text="What you put into it does." t0={t0} from={wh - 0.3} size={130} col={C.ink} weight={800} hot={['you']} hotCol={C.mintD} />
      </div>
    </Ground>
  );
};
