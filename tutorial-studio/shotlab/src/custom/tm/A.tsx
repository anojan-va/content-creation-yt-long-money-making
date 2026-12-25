// Video 7 shots: cold open (K1-K10), the mistake intro card, mistakes 1-3.
import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import { C, F, X, EASE, mix, ramp, useShot, Ground, Say, Big, Mono, Fade, Pop, Tag, Slip, Circle, Strike, Row, Ico, MIST, AiToggle, Cursor, Bar, Clip, Credit, tm, FPS } from './tm';
import type { ShotP } from './tm';

// ── the intro card for every mistake: ink ground, a giant outlined number that fills red, the name, the spoken line
export const Intro: React.FC<ShotP & { n: number; line: string; from?: number }> = ({ t0, n, line, from }) => {
  const { p } = useShot(t0);
  const k = p(t0 + 0.05, 0.5, EASE.snappy), fill = p(t0 + 0.35, 0.6, EASE.inOut);
  const num = String(n).padStart(2, '0');
  return (
    <Ground dark>
      <div style={{ position: 'absolute', left: 90, top: 150, ...X(560, 900, 125), lineHeight: 0.8, color: 'transparent', WebkitTextStroke: `6px ${C.red}`, opacity: k, transform: `translateX(${(1 - k) * -120}px)` }}>{num}</div>
      <div style={{ position: 'absolute', left: 90, top: 150, ...X(560, 900, 125), lineHeight: 0.8, color: C.red, clipPath: `inset(${(1 - fill) * 100}% 0 0 0)`, transform: `translateX(${(1 - k) * -120}px)` }}>{num}</div>
      <div style={{ position: 'absolute', left: 96, top: 650, width: 1700 }}>
        <Fade at={t0 + 0.25} t0={t0}><Mono size={26} col={C.red} weight={700} style={{ letterSpacing: 4 }}>MISTAKE {num}</Mono></Fade>
        <Big at={t0 + 0.3} t0={t0} size={n === 6 ? 84 : 96} col={C.white} style={{ marginTop: 14 }}>{MIST[n - 1]}</Big>
        <Say text={line} t0={t0} from={from} size={44} col="#A9AFAB" weight={600} stretch={100} style={{ marginTop: 34, width: 1500 }} />
      </div>
    </Ground>
  );
};

// ── COLD OPEN
export const K1: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const ai = w('ai'), nothing = w('nothing.');
  return (
    <Ground>
      <Fade at={t0 + 0.1} t0={t0} style={{ position: 'absolute', left: 150, top: 120 }}><Say text="Telling YouTube your video uses AI" t0={t0} size={64} hot={['ai']} style={{ width: 1500 }} /></Fade>
      <AiToggle x={150} y={360} t0={t0} at={t0 + 0.4} yesAt={ai + 0.1} />
      <Cursor t0={t0} from={[1100, 900]} to={[210, 640]} at={t0 + 0.9} click={ai + 0.05} />
      <Pop at={nothing - 0.1} t0={t0} rot={-6} style={{ position: 'absolute', left: 1130, top: 380 }}>
        <div style={{ width: 560, height: 360, background: C.green, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 26px 60px rgba(17,18,20,.25)' }}>
          <div style={{ ...X(220, 900), color: C.white }}>$0</div>
          <Mono size={30} col={C.white} weight={700} style={{ letterSpacing: 3 }}>WHAT IT COSTS YOU</Mono>
        </div>
      </Pop>
    </Ground>
  );
};
export const K2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 310, top: 120 }}><Mono size={30} col={C.ink} weight={700} style={{ letterSpacing: 3 }}>FROM YOUTUBE'S OWN HELP PAGE</Mono></Fade>
      <Slip src="pol_disclose_ok" x={310} y={200} w={1300} at={t0 + 0.2} t0={t0} url="answer/14328491" marks={[{ line: 0, to: 1, at: w('disclosing') }]} />
      <div style={{ position: 'absolute', left: 310, top: 560, width: 1400 }}>
        <Say text="won't limit your reach or your earnings." t0={t0} from={w('won\'t') - 0.1} size={72} hot={['reach', 'earnings.']} hotCol={C.green} />
      </div>
    </Ground>
  );
};
export const K3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const a = w('not'), g1 = w('again'), g2 = w('again,'), sus = w('suspended');
  const shake = Math.sin(p(sus, 0.4) * Math.PI * 6) * 10 * (1 - p(sus + 0.3, 0.3));
  return (
    <Ground>
      {[a, g1, g2].map((t, i) => <AiToggle key={i} x={160 + i * 90} y={110 + i * 150} t0={t0} at={t} scale={0.82} no />)}
      <Fade at={a} t0={t0} style={{ position: 'absolute', left: 1080, top: 150, width: 720 }}><Say text="not telling them, again and again," t0={t0} from={a - 0.1} size={64} /></Fade>
      <div style={{ position: 'absolute', left: 0, top: 760, width: 1920, transform: `translateX(${shake}px)` }}>
        <Bar at={sus - 0.1} t0={t0} y={0} x={160} col={C.red} size={54}>PARTNER PROGRAM: SUSPENDED</Bar>
      </div>
    </Ground>
  );
};
export const K4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const back = w('backwards.');
  const k = p(back - 0.1, 0.55, EASE.inOut);
  const Card = ({ x, title, think, real, good }: { x: number; title: string; think: string; real: string; good: boolean }) => (
    <Fade at={t0 + (x > 900 ? 0.4 : 0.15)} t0={t0} style={{ position: 'absolute', left: x, top: 260, width: 700 }}>
      <div style={{ background: C.paper, padding: '40px 44px', boxShadow: '0 26px 60px rgba(17,18,20,.16)' }}>
        <div style={{ ...X(54, 850, 110) }}>{title}</div>
        <div style={{ position: 'relative', height: 190, marginTop: 30, perspective: 900 }}>
          <div style={{ position: 'absolute', inset: 0, transform: `rotateX(${k * 180}deg)`, backfaceVisibility: 'hidden', background: C.ground2, padding: 26 }}>
            <Mono size={22} col={C.mute} weight={700}>WHAT MOST CREATORS THINK</Mono>
            <div style={{ ...X(46, 800, 105), marginTop: 12 }}>{think}</div>
          </div>
          <div style={{ position: 'absolute', inset: 0, transform: `rotateX(${k * 180 - 180}deg)`, backfaceVisibility: 'hidden', background: good ? C.green : C.red, padding: 26, color: C.white }}>
            <Mono size={22} col={C.white} weight={700}>WHAT THE HELP PAGE SAYS</Mono>
            <div style={{ ...X(46, 800, 105), marginTop: 12 }}>{real}</div>
          </div>
        </div>
      </div>
    </Fade>
  );
  return (
    <Ground>
      <Card x={180} title="Tick the AI box" think="Risky. Hurts reach." real="Costs nothing." good />
      <Card x={1040} title="Skip it" think="Safe." real="Can cost the Partner Program." good={false} />
      <Fade at={back - 0.1} t0={t0} style={{ position: 'absolute', left: 0, width: 1920, top: 800, textAlign: 'center' }}><Big at={back - 0.1} t0={t0} size={80} col={C.red}>exactly backwards.</Big></Fade>
    </Ground>
  );
};
export const K5: React.FC<ShotP> = ({ t0 }) => {
  const { w, f } = useShot(t0);
  const one = w('one.');
  const v = Math.round(mix(1, 10, ramp(f, (one - t0 + 0.1) * FPS, 0.9 * FPS, EASE.inOut)));
  return (
    <Ground dark>
      <div style={{ position: 'absolute', left: 0, width: 1920, top: 140, textAlign: 'center' }}>
        <Say text="And it's not the only one." t0={t0} size={64} col={C.white} style={{ justifyContent: 'center' }} />
      </div>
      <div style={{ position: 'absolute', left: 0, width: 1920, top: 300, textAlign: 'center', ...X(440, 900), color: v === 10 ? C.red : C.white }}>{String(v).padStart(2, '0')}</div>
    </Ground>
  );
};
export const K6: React.FC<ShotP> = ({ t0, t1 }) => {
  const { w, f, p } = useShot(t0);
  const line = w('line'), changed = w('changed');
  const stack = ['pol_slideshow', 'pol_readings', 'pol_permission', 'pol_songs', 'pol_stitched', 'pol_repetitive', 'pol_personas', 'pol_wholechannel'];
  const W = 980; let y = 0;
  const pos = stack.map((s) => { const h = (s === 'pol_personas' ? 832 : s === 'pol_permission' ? 504 : s === 'pol_stitched' ? 368 : s === 'pol_wholechannel' ? 216 : s === 'pol_slideshow' || s === 'pol_songs' ? 120 : 168) * W / 1020; const r = y; y += h + 26; return [r, h]; });
  const scroll = mix(0, y - 700, f / ((t1 - t0) * FPS));
  const kNew = p(changed, 0.3, EASE.out);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 120, top: 120, width: 640 }}>
        <Mono size={26} col={C.ink} weight={700} style={{ letterSpacing: 3 }}>support.google.com/youtube</Mono>
        <Say text="YouTube's monetization pages, line by line." t0={t0} from={w("youtube's") - 0.1} size={66} hot={['line', 'line,']} style={{ marginTop: 26 }} />
      </div>
      <div style={{ position: 'absolute', left: 840, top: 0, width: W, height: 1080, overflow: 'hidden' }}>
        <div style={{ transform: `translateY(${120 - scroll}px)` }}>
          {stack.map((s, i) => (
            <div key={s} style={{ position: 'absolute', top: pos[i][0], width: W }}>
              <Img src={tm(`${s}.png`)} style={{ width: W, display: 'block', boxShadow: '0 14px 30px rgba(17,18,20,.12)' }} />
              {(s === 'pol_stitched' || s === 'pol_personas') && <div style={{ position: 'absolute', right: -6, top: -14, transform: `scale(${kNew})` }}><Tag kind="new" size={22} style={{ background: C.paper }}>CHANGED</Tag></div>}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 820, top: 560, width: 1020, height: 6, background: C.red, opacity: p(line - 0.2, 0.3) }} />
      <div style={{ position: 'absolute', left: 800, top: 548, width: 0, height: 0, borderTop: '15px solid transparent', borderBottom: '15px solid transparent', borderLeft: `22px solid ${C.red}`, opacity: p(line - 0.2, 0.3) }} />
    </Ground>
  );
};
export const K7: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const ten = w('10'), mk = w('making.');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 130, top: 300, width: 1150 }}>
        <Say text="I found 10 mistakes faceless AI channels keep making." t0={t0} size={92} hot={['10', 'mistakes']} />
      </div>
      {Array.from({ length: 10 }, (_, i) => {
        const k = p(ten + i * ((mk - ten) / 10), 0.3, EASE.snappy);
        return <div key={i} style={{ position: 'absolute', right: 0, top: 70 + i * 94, width: 330, height: 78, background: i === 6 ? C.red : C.ink, color: C.white, display: 'flex', alignItems: 'center', paddingLeft: 26, gap: 18, transform: `translateX(${(1 - k) * 340}px)` }}>
          <span style={{ ...X(40, 900) }}>{String(i + 1).padStart(2, '0')}</span><span style={{ fontFamily: F.mono, fontSize: 17, color: '#C9CEC9', lineHeight: 1.1, width: 190 }}>{MIST[i].replace(/"/g, '')}</span>
        </div>;
      })}
    </Ground>
  );
};
export const K8: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const small = w('small,'), one = w('one', small), big = w('big'), whole = w('whole');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 0, top: 110, width: 1920, textAlign: 'center' }}><Mono size={30} col={C.ink} weight={700} style={{ letterSpacing: 4 }}>THE DAMAGE, MISTAKE BY MISTAKE</Mono></div>
      <div style={{ position: 'absolute', left: 260, bottom: 330, display: 'flex', gap: 22, alignItems: 'flex-end' }}>
        {Array.from({ length: 10 }, (_, i) => {
          const k = p(mix(small, whole, i / 9), 0.35, EASE.out);
          const r = i / 9;
          return <div key={i} style={{ width: 118, height: (90 + i * 46) * k, background: `rgb(${Math.round(mix(240, 229, r))},${Math.round(mix(165, 38, r))},${Math.round(mix(0, 43, r))})`, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 12, ...X(38, 900), color: C.white }}>{k > 0.6 ? String(i + 1).padStart(2, '0') : ''}</div>;
        })}
      </div>
      <Fade at={one} t0={t0} style={{ position: 'absolute', left: 200, top: 780, width: 420 }}><Big at={one} t0={t0} size={54}>One video's ads</Big></Fade>
      <Fade at={big} t0={t0} style={{ position: 'absolute', right: 200, top: 780, width: 600, textAlign: 'right' }}><Big at={whole - 0.1} t0={t0} size={54} col={C.red}>The whole channel</Big></Fade>
    </Ground>
  );
};
export const K9: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const word = w('wording'), fix = w('fix.');
  return (
    <Ground>
      <Fade at={t0 + 0.1} t0={t0} style={{ position: 'absolute', left: 120, top: 260 }}><Tag kind="policy" size={30} /></Fade>
      <Slip src="pol_readings" x={120} y={360} w={800} at={word - 0.3} t0={t0} url="answer/1311392" marks={[{ line: 0, to: 2, at: word + 0.2 }]} />
      <Fade at={fix - 0.15} t0={t0} dx={60} dy={0} style={{ position: 'absolute', left: 1010, top: 260, width: 790 }}>
        <Tag kind="fix" size={30} />
        <div style={{ background: C.paper, borderLeft: `14px solid ${C.green}`, padding: '36px 40px', marginTop: 28, boxShadow: '0 26px 60px rgba(17,18,20,.16)' }}>
          <div style={{ ...X(52, 850, 105) }}>What to do instead,</div>
          <div style={{ ...X(52, 850, 105), color: C.green }}>in one line.</div>
        </div>
      </Fade>
    </Ground>
  );
};
export const K10: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const seven = w('7'), money = w('money');
  const k = p(seven - 0.1, 0.5, EASE.snappy);
  return (
    <Ground dark>
      <div style={{ position: 'absolute', right: 0, top: 330, width: 1500 * k, height: 330, background: C.red, overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <div style={{ ...X(300, 900), color: C.white, marginLeft: 60, whiteSpace: 'nowrap' }}>07</div>
        <div style={{ marginLeft: 60, whiteSpace: 'nowrap' }}><div style={{ ...X(62, 850, 110), color: C.white }}>The AI money guru</div><Mono size={26} col="#FFD9DA">aimed straight at one niche</Mono></div>
      </div>
      <Pop at={money - 0.2} t0={t0} rot={-5} style={{ position: 'absolute', left: 180, top: 740 }}><Tag kind="policy" size={46} style={{ background: C.white, color: C.ink }}>THE MAKE-MONEY NICHE</Tag></Pop>
    </Ground>
  );
};

// ── MISTAKE 1: profanity
export const A1: React.FC<ShotP> = (pr) => <Intro {...pr} n={1} line="Let's start small. Profanity." />;
export const A2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 180, top: 150 }}><Tag kind="policy" size={28} /></Fade>
      <Slip src="pol_profanity" x={180} y={240} w={1150} at={t0 + 0.1} t0={t0} head="ADVERTISER-FRIENDLY GUIDELINES" url="answer/6162278" marks={[{ line: 0, to: 1, at: w('swearing'), kind: 'band' }]} />
      <Fade at={w('start') - 0.1} t0={t0} style={{ position: 'absolute', left: 1400, top: 260, width: 400 }}>
        <Row kind="warn" at={w('start') - 0.1} t0={t0} size={40}>At the start</Row>
        <Row kind="warn" at={w('most') - 0.1} t0={t0} size={40} style={{ marginTop: 30 }}>Most of the video</Row>
      </Fade>
    </Ground>
  );
};
export const A3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const title = w('title'), thumb = w('thumbnail'), strict = w('stricter');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 120 }}><Say text="The title and thumbnail are stricter than the video." t0={t0} size={60} hot={['stricter']} style={{ width: 1600 }} /></div>
      <Fade at={t0 + 0.1} t0={t0} style={{ position: 'absolute', left: 150, top: 380 }}>
        <div style={{ width: 760, height: 428, background: C.ink2, display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(90, 900), color: '#555B57' }}>▶</div>
        <Mono size={24} col={C.mute} weight={700} style={{ marginTop: 12 }}>THE VIDEO · judged at the start + overall</Mono>
      </Fade>
      <Fade at={thumb - 0.1} t0={t0} style={{ position: 'absolute', left: 1040, top: 380 }}>
        <div style={{ width: 640, height: 300, background: C.amber, display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(64, 900) }}>THUMBNAIL</div>
      </Fade>
      <Fade at={title - 0.1} t0={t0} style={{ position: 'absolute', left: 1040, top: 720, width: 640 }}>
        <div style={{ background: C.paper, padding: '20px 24px', ...X(36, 800, 100) }}>Title of the video goes here</div>
      </Fade>
      <Circle at={strict - 0.05} t0={t0} x={1030} y={370} w={660} h={460} />
      <Fade at={strict + 0.2} t0={t0} style={{ position: 'absolute', left: 1500, top: 880 }}><Tag kind="mistake" size={28}>STRICTER</Tag></Fade>
      {p(strict, 0.1) > 0 && null}
    </Ground>
  );
};
export const A4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const bl = w('bleeped'), mod = w('moderate'), str = w('strong');
  const Money = ({ at, col, x, label }: { at: number; col: string; x?: boolean; label: string }) => (
    <Pop at={at} t0={t0} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ position: 'relative', width: 90, height: 90, background: col, display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(60, 900), color: col === C.amber ? C.ink : C.white }}>$
        {x && <div style={{ position: 'absolute', left: -8, top: 40, width: 106, height: 9, background: C.ink, transform: 'rotate(-35deg)' }} />}</div>
      <Mono size={26} col={C.ink} weight={700} style={{ width: 230 }}>{label}</Mono>
    </Pop>
  );
  const rows: [number, 'ok' | 'warn' | 'no', string, string, string, boolean][] = [
    [bl, 'ok', 'A bleeped word, or "W·T·F"', C.green, 'CAN STILL EARN', false],
    [mod, 'warn', 'A moderate swear in the title or thumbnail', C.amber, 'LIMITED ADS', false],
    [str, 'no', 'A strong swear in the title or thumbnail', C.red, 'NO ADS', true],
  ];
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 110 }}><Mono size={28} col={C.ink} weight={700} style={{ letterSpacing: 3 }}>TITLE + THUMBNAIL, BY HOW STRONG THE WORD IS</Mono></Fade>
      {rows.map(([at, kind, txt, col, lab, x], i) => (
        <div key={i} style={{ position: 'absolute', left: 150, top: 240 + i * 250, width: 1620, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `3px solid ${C.ink}`, paddingBottom: 40 }}>
          <Row kind={kind} at={at - 0.1} t0={t0} size={50} style={{ width: 1150 }}>{txt}</Row>
          <Money at={at + 0.5} col={col} x={x} label={lab} />
        </div>
      ))}
      <Credit>Source: YouTube advertiser-friendly content guidelines, "Inappropriate language" (support.google.com/youtube/answer/6162278)</Credit>
    </Ground>
  );
};
export const A5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const first = w('first'), ttl = w('title', first), later = w('later,');
  const mk = p(later - 0.2, 0.7, EASE.inOut);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 120 }}><Tag kind="fix" size={30} /></Fade>
      <div style={{ position: 'absolute', left: 150, top: 200 }}><Say text="Boring, but it works." t0={t0} from={w('boring') - 0.1} size={64} /></div>
      {/* timeline */}
      <div style={{ position: 'absolute', left: 150, top: 470, width: 1620, height: 70, background: C.ink2 }}>
        <div style={{ position: 'absolute', left: 0, top: 0, height: 70, width: 210 * p(first - 0.1, 0.4), background: C.green }} />
        <Fade at={first} t0={t0} style={{ position: 'absolute', left: 14, top: 84 }}><Mono size={24} col={C.green} weight={700}>FIRST SECONDS: CLEAN</Mono></Fade>
        <div style={{ position: 'absolute', left: mix(60, 1180, mk), top: -70, opacity: p(w('story') - 0.2, 0.3) }}>
          <div style={{ background: C.red, color: C.white, fontFamily: F.mono, fontWeight: 700, fontSize: 22, padding: '6px 12px', whiteSpace: 'nowrap' }}>{mk > 0.5 ? 'STRONG WORD: LATER, ONCE' : 'STRONG WORD'}</div>
          <div style={{ width: 6, height: 140, background: C.red, marginLeft: 20 }} />
        </div>
        <Mono size={22} col={C.dim} style={{ position: 'absolute', left: 0, top: -40 }}>0:00</Mono>
        <Mono size={22} col={C.dim} style={{ position: 'absolute', right: 0, top: -40 }}>8:00</Mono>
      </div>
      <Fade at={ttl - 0.1} t0={t0} style={{ position: 'absolute', left: 150, top: 700, display: 'flex', gap: 30, alignItems: 'center' }}>
        <div style={{ width: 300, height: 168, background: C.amber, display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(34, 900) }}>CLEAN</div>
        <div style={{ background: C.paper, padding: '18px 22px', ...X(34, 800, 100), width: 760 }}>A clean title, no swearing</div>
        <Ico kind="ok" size={80} />
      </Fade>
    </Ground>
  );
};

// ── MISTAKE 2: gore
export const B1: React.FC<ShotP> = (pr) => <Intro {...pr} n={2} line="Same idea, but for horror and true crime." />;
export const B2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Ground>
      <Slip src="pol_violence" x={150} y={170} w={1080} at={t0 + 0.05} t0={t0} head="ADVERTISER-FRIENDLY GUIDELINES · VIOLENCE" url="answer/6162278" marks={[{ line: 0, to: 1, at: w('focal'), kind: 'band' }]} />
      <div style={{ position: 'absolute', left: 1330, top: 220, display: 'flex', flexDirection: 'column', gap: 26 }}>
        {[['blood,', 'BLOOD'], ['violence,', 'VIOLENCE'], ['injury', 'INJURY']].map(([wd, lab], i) => <Pop key={i} at={w(wd) - 0.05} t0={t0} rot={-3 + i * 2}><Tag kind="mistake" size={44}>{lab}</Tag></Pop>)}
        <Fade at={w('without') - 0.1} t0={t0}><Mono size={30} col={C.ink} weight={700} style={{ marginTop: 20, width: 440 }}>as the focal point, with no other context = not suitable for ads</Mono></Fade>
      </div>
    </Ground>
  );
};
export const B3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const th = w('thumbnail'), ti = w('title', th), nj = w('not', ti);
  const boxes: [string, number][] = [['VIDEO', nj], ['THUMBNAIL', th], ['TITLE', ti], ['DESCRIPTION', nj + 0.15], ['TAGS', nj + 0.3]];
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 150 }}><Say text="These rules cover your thumbnail and title too." t0={t0} size={66} hot={['thumbnail', 'title']} style={{ width: 1600 }} /></div>
      <div style={{ position: 'absolute', left: 150, top: 470, display: 'flex', gap: 26 }}>
        {boxes.map(([lab, at], i) => {
          const k = p(at - 0.05, 0.3, EASE.out);
          return <div key={i} style={{ width: 300, height: 230, background: k > 0.5 ? C.red : C.paper, color: k > 0.5 ? C.white : C.ink, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 22, transform: `translateY(${-k * 16}px)`, boxShadow: '0 20px 40px rgba(17,18,20,.12)' }}>
            <Mono size={20} col={k > 0.5 ? '#FFD9DA' : C.mute} weight={700}>CHECKED</Mono>
            <div style={{ ...X(lab.length > 9 ? 30 : 38, 900, 110) }}>{lab}</div>
          </div>;
        })}
      </div>
      <Credit>"Our policies apply to all portions of your content (video, Short, or live stream, thumbnail, title, description, and tags)." YouTube, answer/6162278</Credit>
    </Ground>
  );
};
export const B4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const gore = w('gore.'), q = w('question.'), who = w('who'), why = w('why');
  return (
    <Ground dark>
      <div style={{ position: 'absolute', left: 120, top: 80, width: 900 }}>
        <div style={{ position: 'relative', display: 'inline-block' }}><Big at={t0 + 0.1} t0={t0} size={58} col={C.white}>Don't open on the gore.</Big><Strike at={gore} t0={t0} w={9} /></div>
        <Big at={q - 0.1} t0={t0} size={58} col={C.green} style={{ marginTop: 20 }}>Open on the question.</Big>
      </div>
      <Clip src="knock.mp4" x={120} y={330} w={1180} h={664} from={3} at={q - 0.3} t0={t0} />
      <Pop at={who - 0.05} t0={t0} rot={-3} style={{ position: 'absolute', left: 1240, top: 420 }}><div style={{ background: C.white, padding: '18px 30px', ...X(58, 900) }}>WHO KNOCKED?</div></Pop>
      <Pop at={why - 0.05} t0={t0} rot={2} style={{ position: 'absolute', left: 1180, top: 600 }}><div style={{ background: C.red, color: C.white, padding: '18px 30px', ...X(46, 900), width: 620 }}>WHY WAS THE DOOR OPEN?</div></Pop>
      <Credit dark>Clip: "The Second Knock", made for this channel with the 2D studio</Credit>
    </Ground>
  );
};
export const B5: React.FC<ShotP> = ({ t0 }) => (
  <Ground dark>
    <div style={{ position: 'absolute', left: 160, top: 360, width: 1600 }}>
      <Say text="Fear works better when you don't show it anyway." t0={t0} size={96} col={C.white} hot={["don't", 'show']} />
    </div>
  </Ground>
);

// ── MISTAKE 3: readings
export const C1: React.FC<ShotP> = (pr) => <Intro {...pr} n={3} line="Number 3 is a whole genre." />;
const Bars = ({ n, w: wd, col = '#C9CEC9', h = 14, gap = 14 }: { n: number; w: number; col?: string; h?: number; gap?: number }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ height: h, width: i === n - 1 ? wd * 0.6 : wd * (0.85 + 0.15 * ((i * 37) % 7) / 7), background: col }} />)}</div>
);
export const Post: React.FC<{ x: number; y: number; w: number; scale?: number; label?: string }> = ({ x, y, w, scale = 1, label }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, background: C.paper, padding: 34, transform: `scale(${scale})`, transformOrigin: 'top left', boxShadow: '0 26px 60px rgba(17,18,20,.16)' }}>
    <Mono size={20} col={C.mute}>forum post · posted by anon_2291 · 14h</Mono>
    <div style={{ ...X(38, 800, 100), marginTop: 12 }}>My neighbour has been leaving notes on my door</div>
    <div style={{ marginTop: 22 }}><Bars n={6} w={w - 68} /></div>
    {label && <div style={{ position: 'absolute', right: -12, top: -18 }}><Tag kind="policy" size={20}>{label}</Tag></div>}
  </div>
);
export const C2: React.FC<ShotP> = ({ t0 }) => {
  const { w, f, p } = useShot(t0);
  const news = w('news'), foot = w('footage.');
  return (
    <Ground>
      <Fade at={t0} t0={t0}><Post x={150} y={140} w={760} /></Fade>
      <Fade at={news - 0.15} t0={t0} dx={60} dy={0} style={{ position: 'absolute', left: 1000, top: 200, width: 760 }}>
        <div style={{ background: C.paper, padding: 34, boxShadow: '0 26px 60px rgba(17,18,20,.16)' }}>
          <Mono size={20} col={C.red} weight={700}>NEWS · TODAY</Mono>
          <div style={{ ...X(38, 800, 100), marginTop: 12 }}>Headline of someone else's article</div>
          <div style={{ marginTop: 22 }}><Bars n={5} w={692} /></div>
        </div>
      </Fade>
      {/* the voice reading it: a waveform */}
      <div style={{ position: 'absolute', left: 150, top: 760, display: 'flex', gap: 6, alignItems: 'center', height: 160 }}>
        {Array.from({ length: 110 }, (_, i) => <div key={i} style={{ width: 9, height: 12 + Math.abs(Math.sin(i * 0.7 + f * 0.35) * Math.cos(i * 0.23 + f * 0.11)) * 140, background: C.ink }} />)}
      </div>
      <Fade at={foot - 0.4} t0={t0} style={{ position: 'absolute', left: 150, top: 940 }}><Mono size={26} col={C.ink} weight={700}>AI VOICE READS IT · OVER BACKGROUND FOOTAGE</Mono></Fade>
      {p(0, 0) > 2 && null}
    </Ground>
  );
};
export const C3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 310, top: 170, display: 'flex', gap: 20 }}><Tag kind="policy" size={28} /><Tag kind="mistake" size={28}>NOT ALLOWED TO MONETIZE</Tag></Fade>
      <Slip src="pol_readings" x={310} y={270} w={1300} at={t0 + 0.15} t0={t0} head="CHANNEL MONETIZATION POLICIES · REUSED CONTENT" url="answer/1311392" marks={[{ line: 0, to: 2, at: w('content', t0 + 1) }]} />
    </Ground>
  );
};
export const C4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const ex = w('exclusively.'), src = w('reading'), whole = w("it's");
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 130 }}><Mono size={28} col={C.ink} weight={700} style={{ letterSpacing: 3 }}>THE KEY WORD</Mono></div>
      <div style={{ position: 'absolute', left: 150, top: 200 }}><Big at={t0 + 0.2} t0={t0} size={150} col={C.ink}>exclusively</Big></div>
      <Circle at={ex - 0.1} t0={t0} x={140} y={190} w={1220} h={170} />
      <div style={{ position: 'absolute', left: 150, top: 560 }}>
        <Row kind="ok" at={src - 0.1} t0={t0} size={58}>Reading as a source</Row>
        <Row kind="no" at={whole - 0.1} t0={t0} size={58} style={{ marginTop: 50 }}>Reading as the whole video</Row>
      </div>
    </Ground>
  );
};
export const C5: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const k = p(w('starting') - 0.2, 0.6, EASE.inOut);
  const next = w('what'), think = w('what', next + 0.3), know = w('what', think + 0.3);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 110 }}><Tag kind="fix" size={30} /></Fade>
      <Post x={mix(560, 150, k)} y={mix(230, 260, k)} w={760} scale={mix(1, 0.72, k)} label={k > 0.5 ? 'THE SOURCE' : undefined} />
      <div style={{ position: 'absolute', left: 780, top: 250, width: 1000, display: 'flex', flexDirection: 'column', gap: 26 }}>
        {[[next, 'What happened next'], [think, 'What you think'], [know, 'What the viewer should know']].map(([at, txt], i) => (
          <Fade key={i} at={(at as number) - 0.1} t0={t0} dx={60} dy={0}>
            <div style={{ background: C.paper, borderLeft: `14px solid ${C.green}`, padding: '28px 34px', ...X(48, 850, 105), boxShadow: '0 20px 40px rgba(17,18,20,.12)' }}><span style={{ color: C.green }}>+ </span>{txt as string}</div>
          </Fade>
        ))}
      </div>
    </Ground>
  );
};
export const _unused = { AbsoluteFill, useCurrentFrame, Img };
