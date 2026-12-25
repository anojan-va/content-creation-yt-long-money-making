// Video 7 shots: mistakes 8-10 and the free upload-check skill.
import React from 'react';
import { C, F, X, EASE, mix, useShot, Ground, Say, Big, Mono, Fade, Pop, Tag, Slip, Circle, Row, Ico, AiToggle, Cursor, Tile, Credit } from './tm';
import type { ShotP } from './tm';
import { Intro } from './A';

// ── MISTAKE 8: disclosure
export const H1: React.FC<ShotP> = ({ t0, t1 }) => (
  <>
    <Intro t0={t0} t1={t1} n={8} line="Now, back to the opening." />
  </>
);
export const H2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const a = w('real'), b = w('footage'), c = w('realistic', b), d = w('music');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 110 }}><Say text="Disclose AI content that seems realistic:" t0={t0} from={w('disclose') - 0.1} size={58} hot={['realistic:']} style={{ width: 1650 }} /></div>
      <div style={{ position: 'absolute', left: 150, top: 300, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <Row kind="warn" at={a - 0.2} t0={t0} size={50}>A real person saying something they didn't</Row>
        <Row kind="warn" at={b - 0.1} t0={t0} size={50}>Footage of a real place, altered</Row>
        <Row kind="warn" at={c - 0.2} t0={t0} size={50}>A realistic scene that never happened</Row>
        <Row kind="warn" at={d - 0.3} t0={t0} size={50}>AI music as the main focus</Row>
      </div>
      <Credit>YouTube, "Disclosing use of GenAI content" (support.google.com/youtube/answer/14328491)</Credit>
    </Ground>
  );
};
export const H3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const cart = w('cartoons,'), unreal = w('unreal'), scr = w('scripts,'), thumb = w('thumbnails,'), cap = w('captions');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 110 }}><Mono size={30} col={C.ink} weight={700} style={{ letterSpacing: 3 }}>NO DISCLOSURE NEEDED</Mono></div>
      <div style={{ position: 'absolute', left: 150, top: 220, display: 'grid', gridTemplateColumns: '780px 780px', rowGap: 50, columnGap: 60 }}>
        <Row kind="ok" at={cart - 0.15} t0={t0} size={52}>Cartoons</Row>
        <Row kind="ok" at={unreal - 0.2} t0={t0} size={52}>Obviously unreal scenes</Row>
        <Row kind="ok" at={scr - 0.15} t0={t0} size={52}>Scripts made with AI</Row>
        <Row kind="ok" at={thumb - 0.15} t0={t0} size={52}>Thumbnails made with AI</Row>
        <Row kind="ok" at={cap - 0.15} t0={t0} size={52}>Captions made with AI</Row>
      </div>
    </Ground>
  );
};
export const H4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tick = w('tick'), cost = w('cost');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 120 }}><Say text="If it looks real, tick the box." t0={t0} size={70} hot={['tick', 'box.']} hotCol={C.green} /></div>
      <AiToggle x={150} y={330} t0={t0} at={t0 + 0.2} yesAt={tick + 0.1} />
      <Cursor t0={t0} from={[900, 950]} to={[210, 610]} at={t0 + 0.6} click={tick + 0.05} />
      <Pop at={cost - 0.1} t0={t0} rot={-6} style={{ position: 'absolute', left: 1130, top: 360 }}>
        <div style={{ width: 520, height: 330, background: C.green, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ ...X(200, 900), color: C.white }}>$0</div>
          <Mono size={28} col={C.white} weight={700} style={{ letterSpacing: 3 }}>NO REACH, NO EARNINGS LOST</Mono>
        </div>
      </Pop>
    </Ground>
  );
};
export const H5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const lab = w('label'), rem = w('removed,'), sus = w('suspension');
  return (
    <Ground>
      <Slip src="pol_disclose_risk" x={150} y={170} w={1020} at={t0 + 0.05} t0={t0} head="RISKS OF NOT DISCLOSING" url="answer/14328491" marks={[{ line: 0, to: 3, at: w('consistently') - 0.1, kind: 'band' }]} />
      <div style={{ position: 'absolute', left: 1260, top: 190, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <Pop at={lab - 0.1} t0={t0} rot={-2}><Tag kind="limited" size={38}>A LABEL ADDED FOR YOU</Tag></Pop>
        <Pop at={rem - 0.1} t0={t0} rot={2}><Tag kind="mistake" size={38}>CONTENT REMOVED</Tag></Pop>
        <Pop at={sus - 0.1} t0={t0} rot={-2}><Tag kind="mistake" size={38} style={{ background: C.ink }}>YPP SUSPENSION</Tag></Pop>
      </div>
    </Ground>
  );
};

// ── MISTAKE 9: repetitive
const SAME = ['#C2410C', '#C2410C', '#C2410C', '#C2410C'];
export const I1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { w } = useShot(t0);
  return (
    <>
      <Intro t0={t0} t1={t1} n={9} line="The one we covered in the 2027 rules video, so quickly." from={w('the') - 0.1} />
    </>
  );
};
export const I2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 120 }}><Mono size={30} col={C.ink} weight={700} style={{ letterSpacing: 3 }}>YOUTUBE'S TEST, IN ONE LINE</Mono></div>
      <Slip src="pol_repetitive" x={150} y={210} w={1300} at={t0 + 0.05} t0={t0} head="INAUTHENTIC CONTENT · GENERIC OR REPETITIVE" url="answer/1311392" marks={[{ line: 1, to: 2, at: w('feel') - 0.1, x0: 470 }]} />
      <div style={{ position: 'absolute', left: 150, top: 560, display: 'flex', gap: 30 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => <Tile key={i} x={0} y={0} w={240} col={SAME[i % 4]} title={`Part ${i + 1}: the same story`} at={w('several') - 0.2 + i * 0.15} t0={t0} glyph="SAME" />).map((el, i) => <div key={i} style={{ position: 'relative', width: 240, height: 200 }}>{el}</div>)}
      </div>
    </Ground>
  );
};
export const I3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const play = w('play'), swap = w('swap'), tmpl = w('template');
  const sk = p(swap, 0.6, EASE.inOut);
  const titles = ['The haunted motel', 'The haunted cabin', 'The haunted school'];
  const order = [2, 0, 1];
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 110 }}><Say text="Play three videos back to back. Be honest." t0={t0} from={play - 0.1} size={60} style={{ width: 1600 }} /></div>
      {[0, 1, 2].map((i) => {
        const pk = p(play + 0.4 + i * 0.5, 2.2, EASE.linear);
        const ti = i; const tx = mix(150 + ti * 560, 150 + order.indexOf(ti) * 560, sk);
        return (
          <div key={i}>
            <Fade at={play + i * 0.2} t0={t0} style={{ position: 'absolute', left: 150 + i * 560, top: 320 }}>
              <div style={{ width: 500, height: 281, background: '#C2410C', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(54, 900), color: 'rgba(255,255,255,.85)' }}>
                SAME
                <div style={{ position: 'absolute', left: 0, bottom: 0, height: 8, width: `${pk * 100}%`, background: C.red }} />
              </div>
            </Fade>
            <div style={{ position: 'absolute', left: tx, top: 620 - Math.sin(sk * Math.PI) * 60, width: 500, opacity: p(play + i * 0.2, 0.4), ...X(36, 850, 100), color: C.ink }}>{titles[ti]}</div>
          </div>
        );
      })}
      <Fade at={swap + 0.2} t0={t0} style={{ position: 'absolute', left: 150, top: 720 }}><Mono size={28} col={C.mute} weight={700}>SWAP THE TITLES. WOULD ANYONE NOTICE?</Mono></Fade>
      <Pop at={tmpl - 0.1} t0={t0} rot={-3} style={{ position: 'absolute', left: 150, top: 820 }}><div style={{ background: C.red, color: C.white, padding: '18px 34px', ...X(56, 900) }}>THE TEMPLATE IS THE CONTENT</div></Pop>
    </Ground>
  );
};
export const I4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const st = w('story,'), sc = w('structure,'), en = w('ending.'), keep = w('keep');
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 110 }}><Tag kind="fix" size={30} /></Fade>
      <div style={{ position: 'absolute', left: 150, top: 220, display: 'flex', gap: 30 }}>
        {[[st, 'STORY'], [sc, 'STRUCTURE'], [en, 'ENDING']].map(([at, lab], i) => <Pop key={i} at={(at as number) - 0.1} t0={t0} rot={[-2, 1, -1][i]}><div style={{ background: C.paper, borderBottom: `12px solid ${C.green}`, padding: '30px 40px', ...X(56, 900) }}><Mono size={22} col={C.green} weight={700}>CHANGE THE</Mono>{lab as string}</div></Pop>)}
      </div>
      <div style={{ position: 'absolute', left: 150, top: 600, width: 1600 }}><Say text="Keep your style, not your script." t0={t0} from={keep - 0.1} size={92} hot={['style,']} hotCol={C.green} /></div>
    </Ground>
  );
};

// ── MISTAKE 10: the whole channel
export const J1: React.FC<ShotP> = (pr) => <Intro {...pr} n={10} line="And the big one." />;
const GRID = Array.from({ length: 24 }, (_, i) => ['#3E6FB0', '#2E8C7A', '#7A4FB0', '#B58A2E', '#5A6E7E', '#A8505A'][i % 6]);
const Grid: React.FC<{ t0: number; at: number; one: number; spread?: number; cut?: number }> = ({ t0, at, one, spread, cut }) => {
  const { p } = useShot(t0);
  return (
    <>
      {GRID.map((col, i) => {
        const r = Math.floor(i / 6), c = i % 6; const d = Math.hypot(r - 1, c - 2);
        const red = i === 8 ? one : spread !== undefined ? spread + d * 0.12 : undefined;
        return <Tile key={i} x={150 + c * 275} y={(spread !== undefined ? 330 : 240) + r * 180} w={245} col={col} title="" at={at + i * 0.02} t0={t0} red={red} glyph="" dur={`${4 + (i % 9)}:${10 + (i * 7) % 49}`} />;
      })}
      {cut !== undefined && <div style={{ position: 'absolute', left: 120, top: 210, width: 1700, height: 800, background: C.ground, opacity: 0 * p(cut) }} />}
    </>
  );
};
export const J2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const bad = w('bad'), doesnt = w("doesn't.");
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 100 }}><Say text="A bad video costs them that video?" t0={t0} from={bad - 0.6} size={56} style={{ width: 1500 }} /></div>
      <Grid t0={t0} at={t0} one={bad + 0.2} />
      <Pop at={doesnt - 0.1} t0={t0} rot={-4} style={{ position: 'absolute', left: 1180, top: 120 }}><Tag kind="mistake" size={40}>FOR REUSED CONTENT: NO</Tag></Pop>
    </Ground>
  );
};
export const J3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const entire = w('entire');
  return (
    <Ground>
      <Grid t0={t0} at={t0 - 1} one={t0 - 1} spread={entire - 0.2} />
      <Slip src="pol_wholechannel" x={360} y={60} w={1200} at={t0 + 0.05} t0={t0} head="REUSED CONTENT" url="answer/1311392" marks={[{ line: 0, to: 0, at: w('channel') - 0.2, kind: 'band' }, { line: 1, to: 3, at: w('monetization') - 0.2 }]} />
    </Ground>
  );
};
export const J4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const nw = w('new'), viol = w('violation.'), all = w('all'), term = w('terminated.');
  const Ch = ({ x, at, label, red }: { x: number; at: number; label: string; red: number }) => {
    const k = p(at, 0.4, EASE.snappy), rk = p(red, 0.3, EASE.out);
    return (
      <div style={{ position: 'absolute', left: x, top: 560, width: 320, textAlign: 'center', opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
        <div style={{ position: 'relative', width: 200, height: 200, margin: '0 auto', borderRadius: 100, background: rk > 0.5 ? C.red : C.ink2, display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(80, 900), color: C.white }}>{rk > 0.5 ? '✕' : '▶'}</div>
        <Mono size={24} col={C.ink} weight={700} style={{ marginTop: 16 }}>{label}</Mono>
      </div>
    );
  };
  return (
    <Ground>
      <Slip src="pol_newchannel" x={150} y={100} w={1000} at={viol - 0.6} t0={t0} head="CREATOR RESPONSIBILITY" url="answer/1311392" marks={[{ line: 1, to: 3, at: viol - 0.1 }, { line: 3, to: 4, at: all - 0.1, kind: 'band', x0: 0 }]} />
      <Ch x={150} at={t0} label="YOUR CHANNEL" red={term} />
      <Ch x={520} at={nw - 0.1} label="NEW CHANNEL" red={term + 0.1} />
      <Ch x={890} at={nw + 0.3} label="BACKUP CHANNEL" red={term + 0.2} />
      <Pop at={term - 0.1} t0={t0} rot={-4} style={{ position: 'absolute', left: 1240, top: 620 }}><div style={{ background: C.red, color: C.white, padding: '22px 34px', width: 560 }}><div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 26, letterSpacing: 2 }}>CAN LEAD TO</div><div style={{ ...X(48, 900) }}>ALL CHANNELS TERMINATED</div></div></Pop>
    </Ground>
  );
};
export const J5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const before = w('before'), lazy = w('lazy'), every = w('everything');
  return (
    <Ground dark>
      <div style={{ position: 'absolute', left: 150, top: 160, width: 1600 }}><Say text="The fix starts before you upload." t0={t0} from={w('the') - 0.1} size={84} col={C.white} hot={['before']} hotCol={C.green} /></div>
      <Fade at={before} t0={t0} style={{ position: 'absolute', left: 150, top: 420 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
          <div style={{ background: C.white, color: C.ink, padding: '22px 44px', ...X(46, 900) }}>⬆ UPLOAD</div>
          <Mono size={28} col="#A9AFAB">← check it here first</Mono>
        </div>
      </Fade>
      <div style={{ position: 'absolute', left: 150, top: 640, width: 1600 }}><Say text="One lazy series can cost you everything else you built." t0={t0} from={lazy - 0.6} size={60} col="#C9CEC9" hot={['everything']} /></div>
      {every < 0 && null}
    </Ground>
  );
};

// ── END: the free upload-check skill
export const Z1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const free = w('free'), name = w('upload');
  return (
    <Ground>
      <Fade at={t0 + 0.1} t0={t0} style={{ position: 'absolute', left: 150, top: 150 }}><Mono size={30} col={C.ink} weight={700} style={{ letterSpacing: 3 }}>SO HERE'S WHAT I MADE FOR THIS</Mono></Fade>
      <Pop at={free - 0.1} t0={t0} rot={-5} style={{ position: 'absolute', left: 1400, top: 220 }}><Tag kind="fix" size={54}>FREE</Tag></Pop>
      <div style={{ position: 'absolute', left: 150, top: 300 }}><Big at={name - 0.2} t0={t0} size={190}>upload</Big><Big at={name + 0.15} t0={t0} size={190} col={C.green}>check</Big></div>
      <Fade at={w('claude') - 0.1} t0={t0} style={{ position: 'absolute', left: 160, top: 760 }}><Tag kind="policy" size={30}>A CLAUDE SKILL · 10 CHECKS · POLICY LINE FOR EACH</Tag></Fade>
    </Ground>
  );
};
export const Z2: React.FC<ShotP> = ({ t0 }) => {
  const { w, f, at: atF } = useShot(t0);
  const sc = w('script,'), ti = w('title,'), th = w('thumbnail'), runs = w('runs');
  const typed = (s: string, t: number) => s.slice(0, Math.max(0, Math.floor((f - atF(t)) / 1.2)));
  const Field = ({ label, val, t, y, h = 90 }: { label: string; val: string; t: number; y: number; h?: number }) => (
    <Fade at={t - 0.3} t0={t0} style={{ position: 'absolute', left: 150, top: y, width: 1100 }}>
      <Mono size={22} col={C.mute} weight={700}>{label}</Mono>
      <div style={{ background: C.paper, height: h, marginTop: 8, padding: '18px 22px', fontFamily: F.mono, fontSize: 28, color: C.ink, border: `3px solid ${C.ink}` }}>{typed(val, t)}<span style={{ opacity: Math.floor(f / 15) % 2 }}>|</span></div>
    </Fade>
  );
  return (
    <Ground>
      <Field label="--script" val="script.txt  (your narration)" t={sc} y={180} />
      <Field label="--title" val="Your video title" t={ti} y={380} />
      <Field label="--thumb" val="YOUR THUMBNAIL TEXT" t={th} y={580} />
      <Pop at={runs - 0.1} t0={t0} style={{ position: 'absolute', left: 1360, top: 380 }}>
        <div style={{ background: C.green, color: C.white, padding: '40px 50px', ...X(56, 900), textAlign: 'center' }}>RUN<br /><span style={{ fontSize: 34 }}>10 CHECKS</span></div>
      </Pop>
    </Ground>
  );
};
// the real output of upload_check.py on a deliberately bad demo script, title "WTF this shit is insane", thumbnail "SHE DIED"
const REPORT: [number, string, 'warn' | 'ok' | 'q' | 'no', string][] = [
  [1, 'Swearing up front / title / thumbnail', 'warn', 'moderate profanity in the title'],
  [2, 'Gore as the hook', 'warn', 'the hook opens on violence'],
  [3, "Reading someone else's words", 'warn', "looks like a read-out of someone else's text"],
  [4, "Other people's clips or songs", 'ok', 'none found'],
  [5, 'Slideshow / scrolling text', 'q', 'asks you: does every visual match the line?'],
  [6, 'Random AI clips, fake real events', 'warn', 'title sounds like a real event'],
  [7, 'AI persona giving expert advice', 'no', '"as your financial advisor", "buy these stocks"'],
  [8, 'AI disclosure', 'q', 'asks you: does anything look real but isn\'t?'],
  [9, 'Same template as past videos', 'q', 'pass your old scripts to measure it'],
  [10, 'Channel-wide risk', 'no', '1 red flag: fix before uploading'],
];
export const Z3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const sw = w('swearing'), go = w('gore'), rd = w('readout'), pe = w('personas'), di = w('missing'), all = w('all');
  const when: Record<number, number> = { 1: sw, 2: go, 3: rd, 7: pe, 8: di, 4: all, 5: all + 0.1, 6: all + 0.2, 9: all + 0.3, 10: all + 0.4 };
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 70, display: 'flex', gap: 20, alignItems: 'center' }}><Tag kind="policy" size={24}>UPLOAD CHECK · REPORT</Tag><Mono size={22} col={C.mute}>demo script, written to fail</Mono></div>
      <div style={{ position: 'absolute', left: 150, top: 150, width: 1620 }}>
        {REPORT.map(([n, name, kind, find]) => (
          <Fade key={n} at={when[n] - 0.1} t0={t0} dx={-40} dy={0} style={{ display: 'flex', alignItems: 'center', gap: 26, height: 84, borderBottom: `2px solid ${C.ground2}` }}>
            <div style={{ ...X(30, 900), width: 60, color: C.mute }}>{String(n).padStart(2, '0')}</div>
            <Ico kind={kind} size={52} />
            <div style={{ ...X(32, 800, 100), width: 700 }}>{name}</div>
            <Mono size={23} col={kind === 'no' ? C.red : C.ink2}>{find}</Mono>
          </Fade>
        ))}
      </div>
    </Ground>
  );
};
export const Z4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const line = w('line'), why = w('why.');
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 140, width: 1620 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, background: C.paper, padding: '24px 30px', boxShadow: '0 20px 40px rgba(17,18,20,.12)' }}>
          <div style={{ ...X(36, 900), color: C.mute }}>07</div><Ico kind="no" size={60} /><div style={{ ...X(42, 850, 105) }}>AI persona giving expert advice</div>
        </div>
      </Fade>
      <Fade at={line - 0.3} t0={t0} style={{ position: 'absolute', left: 250, top: 330, width: 1520 }}>
        <div style={{ borderLeft: `12px solid ${C.red}`, paddingLeft: 36 }}>
          <Mono size={24} col={C.red} weight={700}>THE POLICY LINE · support.google.com/youtube/answer/1311392</Mono>
          <div style={{ ...X(40, 600, 100), lineHeight: 1.35, marginTop: 16, color: C.ink }}>"Channels that use AI-generated personas to deliver information on sensitive topics … presents itself as a human expert providing advice … health, legal issues, finances, or politics … will not be allowed to monetize."</div>
        </div>
      </Fade>
      <Fade at={why - 0.2} t0={t0} style={{ position: 'absolute', left: 250, top: 780 }}><Tag kind="fix" size={30}>SO YOU CAN SEE WHY</Tag></Fade>
    </Ground>
  );
};
export const Z5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const but = w('but'), catchW = w('catch');
  return (
    <Ground dark>
      <div style={{ position: 'absolute', left: 150, top: 200, width: 1600 }}><Say text="It won't make a boring video good." t0={t0} size={74} col="#A9AFAB" /></div>
      <div style={{ position: 'absolute', left: 150, top: 470, width: 1600 }}><Say text="But it'll catch the mistakes that cost you money before YouTube does." t0={t0} from={but - 0.1} size={74} col={C.white} hot={['catch', 'before']} hotCol={C.green} /></div>
      {catchW < 0 && null}
    </Ground>
  );
};
export const Z6: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const desc = w('description,'), run = w('run'), up = w('upload.');
  const press = p(up - 0.05, 0.15) * (1 - p(up + 0.15, 0.2));
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 200, width: 900 }}>
        <div style={{ background: C.paper, padding: 44, display: 'flex', alignItems: 'center', gap: 34, boxShadow: '0 26px 60px rgba(17,18,20,.16)' }}>
          <div style={{ width: 140, height: 170, background: C.green, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 18, ...X(34, 900), color: C.white }}>ZIP</div>
          <div><div style={{ ...X(46, 850, 100) }}>upload-check-skill.zip</div><Mono size={24} col={C.mute} style={{ marginTop: 8 }}>free · link in the description</Mono></div>
        </div>
      </Fade>
      <Pop at={desc - 0.1} t0={t0} rot={-4} style={{ position: 'absolute', left: 1120, top: 230 }}><Tag kind="fix" size={44}>FREE</Tag></Pop>
      <div style={{ position: 'absolute', left: 150, top: 560 }}><Say text="Run it before you hit upload." t0={t0} from={run - 0.1} size={78} hot={['before']} hotCol={C.green} /></div>
      <Fade at={run} t0={t0} style={{ position: 'absolute', left: 150, top: 760 }}>
        <div style={{ background: C.ink, color: C.white, padding: '24px 48px', ...X(46, 900), display: 'inline-block', transform: `scale(${1 - press * 0.08})` }}>⬆ UPLOAD</div>
      </Fade>
      <Circle at={up} t0={t0} x={150} y={760} w={420} h={100} col={C.green} />
    </Ground>
  );
};
export const _u = { Circle, Big, Slip };
