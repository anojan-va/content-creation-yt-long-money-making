// Video 7 shots: mistakes 4-7.
import React from 'react';
import { C, F, X, EASE, mix, useShot, Ground, Say, Big, Mono, Fade, Pop, Tag, Slip, Circle, Strike, Row, Ico, Phone, Credit } from './tm';
import type { ShotP } from './tm';
import { Intro } from './A';

// ── MISTAKE 4: permission
export const D1: React.FC<ShotP> = (pr) => <Intro {...pr} n={4} line="Here's one that catches people." />;
const ClipCard = ({ x, y, col, who, rot = 0 }: { x: number; y: number; col: string; who: string; rot?: number }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 380, transform: `rotate(${rot}deg)`, background: C.paper, padding: 14, boxShadow: '0 20px 40px rgba(17,18,20,.16)' }}>
    <div style={{ height: 210, background: col, display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(70, 900), color: 'rgba(255,255,255,.85)' }}>▶</div>
    <Mono size={20} col={C.mute} style={{ marginTop: 8 }}>clip by {who}</Mono>
  </div>
);
export const D2: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const ask = w('ask'), still = w('still');
  return (
    <Ground>
      {[['#3E6FB0', '@creator_one', -4], ['#7A4FB0', '@creator_two', 3], ['#2E8C7A', '@creator_three', -2]].map(([col, who, rot], i) => (
        <Fade key={i} at={w('clips') - 0.1 + i * 0.25} t0={t0} style={{ position: 'absolute', left: 0, top: 0 }}><ClipCard x={130 + i * 300} y={170 + (i % 2) * 70} col={col as string} who={who as string} rot={rot as number} /></Fade>
      ))}
      <Fade at={ask - 0.2} t0={t0} dx={50} dy={0} style={{ position: 'absolute', left: 1190, top: 180, width: 600 }}>
        <div style={{ background: C.ink, color: C.white, padding: '22px 28px', ...X(36, 700, 100), borderRadius: '24px 24px 24px 4px' }}>Hey, can I use your clip?</div>
      </Fade>
      <Fade at={ask + 0.6} t0={t0} dx={-50} dy={0} style={{ position: 'absolute', left: 1330, top: 330, width: 460 }}>
        <div style={{ background: C.green, color: C.white, padding: '22px 28px', ...X(36, 700, 100), borderRadius: '24px 24px 4px 24px' }}>Sure, go for it!</div>
      </Fade>
      <Pop at={still - 0.1} t0={t0} rot={-4} style={{ position: 'absolute', left: 300, top: 720 }}>
        <div style={{ background: C.red, color: C.white, padding: '26px 46px', ...X(72, 900) }}>STILL NOT MONETIZABLE</div>
      </Pop>
      {p(0, 0) > 5 && null}
    </Ground>
  );
};
export const D3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 310, top: 120 }}><Tag kind="policy" size={28} /></Fade>
      <Slip src="pol_permission" x={310} y={210} w={1300} at={t0 + 0.1} t0={t0} head="CHANNEL MONETIZATION POLICIES · REUSED CONTENT" url="answer/1311392" marks={[{ line: 3, to: 4, at: w('even'), kind: 'band', x0: 700, x1: 720 }]} />
    </Ground>
  );
};
export const D4: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const copy = w('copyright,'), added = w('added');
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 260, width: 760 }}>
        <Mono size={26} col={C.mute} weight={700}>IT'S NOT ABOUT</Mono>
        <div style={{ position: 'relative', display: 'inline-block', marginTop: 10 }}><Big at={t0 + 0.1} t0={t0} size={100}>copyright</Big><Strike at={copy + 0.2} t0={t0} w={12} /></div>
      </div>
      <div style={{ position: 'absolute', left: 1000, top: 260, width: 800 }}>
        <Fade at={w('about', copy + 0.3) - 0.1} t0={t0}><Mono size={26} col={C.green} weight={700}>IT'S ABOUT</Mono></Fade>
        <Big at={added - 0.3} t0={t0} size={84} col={C.green} style={{ marginTop: 10 }}>Did you add anything?</Big>
      </div>
      <Credit>"Reused content is separate from YouTube's Copyright enforcement." YouTube, answer/1311392</Credit>
    </Ground>
  );
};
export const D5: React.FC<ShotP> = ({ t0 }) => {
  const { w, f, p } = useShot(t0);
  const sped = w('sped'), pitch = w('pitch'), list = w('list');
  const knob = (lab: string, val: string, at: number, x: number) => (
    <Pop at={at - 0.05} t0={t0} style={{ position: 'absolute', left: x, top: 560 }}>
      <div style={{ width: 300, background: C.paper, padding: 26, textAlign: 'center', boxShadow: '0 20px 40px rgba(17,18,20,.12)' }}>
        <Mono size={22} col={C.mute} weight={700}>{lab}</Mono>
        <div style={{ ...X(80, 900), color: C.red, marginTop: 8 }}>{val}</div>
      </div>
    </Pop>
  );
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 130 }}><Say text="Same with music." t0={t0} size={70} /></div>
      <div style={{ position: 'absolute', left: 150, top: 300, display: 'flex', gap: 5, alignItems: 'center', height: 200 }}>
        {Array.from({ length: 120 }, (_, i) => { const sp = p(sped, 0.4) * 0.9; return <div key={i} style={{ width: 8, height: 14 + Math.abs(Math.sin(i * (0.5 + sp) + f * (0.25 + sp * 0.4))) * 170, background: sp > 0.3 ? C.red : C.ink }} />; })}
      </div>
      {knob('SPEED', '1.25×', sped, 150)}
      {knob('PITCH', '+3', pitch, 500)}
      <Slip src="pol_songs" x={900} y={590} w={880} at={list - 0.4} t0={t0} head="NOT ALLOWED TO MONETIZE" url="answer/1311392" marks={[{ line: 0, to: 1, at: list }]} />
    </Ground>
  );
};
export const D6: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const built = w('built.'), rev = w('review,'), brk = w('breakdown,'), story = w('story');
  const k = p(built - 0.4, 0.6, EASE.inOut);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 110 }}><Tag kind="fix" size={30} /></Fade>
      <div style={{ position: 'absolute', left: 150, top: 190 }}><Say text="Part of something you built." t0={t0} from={w('part') - 0.1} size={64} hot={['built.']} hotCol={C.green} /></div>
      {/* frame of "your video" around the borrowed clip */}
      <div style={{ position: 'absolute', left: 150, top: 340, width: 1620, height: 640, border: `8px solid ${C.green}`, opacity: k, background: 'rgba(14,159,102,.06)' }}>
        <Mono size={24} col={C.green} weight={700} style={{ position: 'absolute', left: 20, top: 10 }}>YOUR VIDEO</Mono>
      </div>
      <div style={{ position: 'absolute', left: mix(560, 200, k), top: mix(420, 430, k), transform: `scale(${mix(1.4, 1, k)})`, transformOrigin: 'top left' }}><ClipCard x={0} y={0} col="#3E6FB0" who="@creator_one" /></div>
      <div style={{ position: 'absolute', left: 700, top: 420, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {[[rev, 'A review'], [brk, 'A breakdown'], [story, 'A story around it']].map(([at, t], i) => <Row key={i} kind="ok" at={(at as number) - 0.1} t0={t0} size={52}>{t as string}</Row>)}
      </div>
    </Ground>
  );
};

// ── MISTAKE 5: slideshow
export const E0: React.FC<ShotP> = (pr) => <Intro {...pr} n={5} line="Mistake 5." />;
export const E1: React.FC<ShotP> = ({ t0 }) => {
  const { w, f, p } = useShot(t0);
  const imgs = w('image'), tmpl = w('templated'), scroll = w('scrolling'), none = w('narrative');
  const slide = Math.floor(Math.max(0, f - (imgs - t0) * 30) / 26) % 4;
  const cols = ['#8A9A7B', '#7B8A9A', '#9A867B', '#857B9A'];
  return (
    <Ground>
      <Fade at={imgs - 0.2} t0={t0} style={{ position: 'absolute', left: 150, top: 160 }}>
        <div style={{ position: 'relative', width: 1000, height: 562, background: cols[slide], overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(120, 900), color: 'rgba(255,255,255,.4)' }}>STOCK {slide + 1}</div>
          {/* scrolling text */}
          <div style={{ position: 'absolute', left: 60, right: 60, top: 600 - p(scroll - 0.2, 4, EASE.linear) * 700, fontFamily: F.disp, fontWeight: 700, fontSize: 40, color: C.white, lineHeight: 1.4, textShadow: '0 2px 6px rgba(0,0,0,.5)', opacity: p(scroll - 0.2, 0.2) }}>
            Text scrolls up the screen. A voice reads it. Nothing else happens. Text scrolls up the screen. A voice reads it.
          </div>
        </div>
      </Fade>
      <div style={{ position: 'absolute', left: 1220, top: 180, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <Row kind="no" at={imgs} t0={t0} size={44}>Image slideshows</Row>
        <Row kind="no" at={tmpl} t0={t0} size={44}>Templated storylines</Row>
        <Row kind="no" at={scroll} t0={t0} size={44}>Scrolling text</Row>
      </div>
      <Fade at={none - 0.2} t0={t0} style={{ position: 'absolute', left: 1220, top: 560, width: 560 }}><Mono size={30} col={C.red} weight={700}>…with little or no narrative or commentary</Mono></Fade>
    </Ground>
  );
};
export const E2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 310, top: 240, display: 'flex', gap: 20 }}><Tag kind="policy" size={28}>WORD FOR WORD</Tag></Fade>
      <Slip src="pol_slideshow" x={310} y={340} w={1300} at={t0 + 0.1} t0={t0} head="CHANNEL MONETIZATION POLICIES · INAUTHENTIC CONTENT" url="answer/1311392" marks={[{ line: 0, to: 1, at: w('word') }]} />
    </Ground>
  );
};
export const E3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const tr = w('transitions.');
  const fx = ['SPIN', 'GLITCH', 'ZOOM BLUR', 'LIGHT LEAK', '3D CUBE'];
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 150 }}><Say text="You don't fix this with fancier transitions." t0={t0} size={66} style={{ width: 1600 }} /></div>
      <div style={{ position: 'absolute', left: 150, top: 480, display: 'flex', gap: 24, flexWrap: 'wrap', width: 1600 }}>
        {fx.map((s, i) => (
          <Pop key={i} at={t0 + 0.6 + i * 0.18} t0={t0} rot={(i % 2 ? 2 : -2)}>
            <div style={{ position: 'relative', background: C.paper, padding: '24px 36px', ...X(44, 900), boxShadow: '0 16px 30px rgba(17,18,20,.12)' }}>{s}<Strike at={tr + i * 0.08} t0={t0} w={8} /></div>
          </Pop>
        ))}
      </div>
    </Ground>
  );
};
export const E4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const reason = w('reason'), cut = w('cut'), rep = w('replace');
  const items: [string, string, boolean][] = [['"…the factory closed in 1998…"', 'factory, 1998', true], ['"…and the town emptied out…"', 'random sunset', false], ['"…until one family stayed."', 'the family', true]];
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 100 }}><Tag kind="fix" size={30} /></Fade>
      <div style={{ position: 'absolute', left: 150, top: 175 }}><Say text="A reason for every picture." t0={t0} from={reason - 0.6} size={64} hot={['reason']} hotCol={C.green} /></div>
      {items.map(([line, pic, ok], i) => {
        const bad = !ok; const ck = p(cut - 0.05, 0.3), rk = p(rep - 0.05, 0.4);
        return (
          <Fade key={i} at={w('frame') - 0.3 + i * 0.3} t0={t0} style={{ position: 'absolute', left: 150, top: 330 + i * 220, width: 1620, display: 'flex', alignItems: 'center', gap: 40 }}>
            <div style={{ width: 760, ...X(36, 700, 100), color: C.ink }}>{line}</div>
            <div style={{ ...X(50, 900), color: C.mute }}>→</div>
            <div style={{ position: 'relative', width: 330, height: 186, background: bad ? (rk > 0.5 ? '#5A6E7E' : '#E29A5A') : '#5A6E7E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: C.white }}>
              {bad && rk > 0.5 ? 'the empty street' : pic}
              {bad && ck > 0 && rk < 0.5 && <div style={{ position: 'absolute', inset: 0, background: 'rgba(229,38,43,.85)', opacity: ck, display: 'flex', alignItems: 'center', justifyContent: 'center', ...X(60, 900) }}>CUT</div>}
            </div>
            <Ico kind={bad && rk < 0.5 ? (ck > 0.5 ? 'no' : 'q') : 'ok'} size={70} />
          </Fade>
        );
      })}
    </Ground>
  );
};

// ── MISTAKE 6: stitched AI clips
export const F1: React.FC<ShotP> = ({ t0, t1 }) => (
  <>
    <Intro t0={t0} t1={t1} n={6} line="Number 6 is new this year." />
    <Pop at={t0 + 1.0} t0={t0} rot={-8} style={{ position: 'absolute', left: 1380, top: 250 }}><Tag kind="new" size={54} style={{ background: C.ink }}>NEW</Tag></Pop>
  </>
);
export const F2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 310, top: 120, display: 'flex', gap: 20 }}><Tag kind="policy" size={28} /><Tag kind="mistake" size={28}>UNSATISFYING CONTENT</Tag></Fade>
      <Slip src="pol_stitched" x={310} y={220} w={1300} at={t0 + 0.1} t0={t0} head="NOT ALLOWED TO MONETIZE (THIS LIST IS NOT EXHAUSTIVE)" url="answer/1311392" crop={[60, 368]}
        marks={[{ line: 1, to: 2, at: w('stitch'), kind: 'band' }, { line: 4, to: 5, at: w('realistic') }]} />
    </Ground>
  );
};
export const F3: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const cat = w('cat'), wave = w('wave,'), baby = w('crying'), pat = w('pattern');
  const tiles: [number, string, string, string][] = [[cat, '#B5502E', 'CAT + FIRE', 'a cat in a burning house'], [wave, '#2E6CB5', 'WAVE', 'a giant wave'], [baby, '#7E5AA8', 'BABY', 'a crying baby']];
  return (
    <Ground>
      <Mono size={26} col={C.ink} weight={700} style={{ position: 'absolute', left: 150, top: 120, letterSpacing: 3 }}>ONE SHORT, THREE UNRELATED AI CLIPS</Mono>
      {tiles.map(([at, col, g, lab], i) => (
        <Pop key={i} at={at - 0.05} t0={t0} rot={[-4, 3, -2][i]} from={1.3} style={{ position: 'absolute', left: 150 + i * 560, top: 240 }}>
          <div style={{ width: 500, height: 560, background: col, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ ...X(g.length > 5 ? 66 : 96, 900), color: 'rgba(255,255,255,.92)' }}>{g}</div>
            <Mono size={26} col={C.white} weight={700} style={{ marginTop: 20 }}>{lab}</Mono>
          </div>
        </Pop>
      ))}
      <div style={{ position: 'absolute', left: 150, top: 840, opacity: p(pat - 0.1, 0.3) }}><Tag kind="mistake" size={46}>THE PATTERN THEY DESCRIBE</Tag></div>
      <Credit>Illustration only, no real clips</Credit>
    </Ground>
  );
};
export const F4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const beg = w('beginning,'), mid = w('middle,'), end = w('end.'), short = w('30');
  const pts: [number, string, number][] = [[beg, 'BEGINNING', 0], [mid, 'MIDDLE', 1], [end, 'END', 2]];
  const draw = p(beg - 0.1, (end - beg) + 0.4, EASE.inOut);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 110 }}><Tag kind="fix" size={30} /></Fade>
      <div style={{ position: 'absolute', left: 150, top: 190 }}><Say text="The fix is a story." t0={t0} from={w('fix') - 0.4} size={72} hot={['story.']} hotCol={C.green} /></div>
      <svg style={{ position: 'absolute', left: 150, top: 380 }} width={1100} height={500}>
        <path d="M30 420 C 300 400, 420 120, 560 110 S 900 300, 1070 420" fill="none" stroke={C.green} strokeWidth={12} strokeLinecap="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - draw)} />
      </svg>
      {pts.map(([at, lab, i]) => <Pop key={lab} at={at - 0.05} t0={t0} style={{ position: 'absolute', left: [130, 640, 1150][i] - 0, top: [830, 420, 830][i] }}><div style={{ ...X(40, 900), background: C.ink, color: C.white, padding: '12px 22px' }}>{lab}</div></Pop>)}
      <Phone src="reel.mp4" x={1400} y={170} h={760} at={short - 0.5} t0={t0} from={2} />
      <Fade at={short} t0={t0} style={{ position: 'absolute', left: 1330, top: 970, width: 560, textAlign: 'center' }}><Mono size={22} col={C.ink} weight={700}>A 30-SECOND SHORT WITH AN ARC</Mono></Fade>
    </Ground>
  );
};

// ── MISTAKE 7: AI personas
export const G1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { w } = useShot(t0);
  const tw = w('twice.');
  return (
    <>
      <Intro t0={t0} t1={t1} n={7} line="If you're in the make money niche, read this one twice." />
      <Pop at={tw - 0.1} t0={t0} rot={-7} style={{ position: 'absolute', left: 1240, top: 200 }}><Tag kind="mistake" size={50}>READ TWICE</Tag></Pop>
      <Pop at={tw + 0.15} t0={t0} rot={5} style={{ position: 'absolute', left: 1300, top: 320 }}><Tag kind="mistake" size={50}>READ TWICE</Tag></Pop>
    </>
  );
};
export const G2: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const sec = w('section'), mon = w('monetize.');
  const topics: [string, string][] = [['health,', 'HEALTH'], ['legal', 'LEGAL'], ['finances', 'FINANCES'], ['politics,', 'POLITICS']];
  return (
    <Ground>
      <Slip src="pol_personas" x={130} y={120} w={1000} at={sec - 0.3} t0={t0} head="CHANNEL MONETIZATION POLICIES" url="answer/1311392" crop={[0, 420]}
        marks={[{ line: 0, at: sec + 0.4, kind: 'band' }, { line: 2, to: 4, at: w('presents') - 0.1 }, { line: 5, to: 7, at: mon - 0.3, kind: 'band' }]} />
      <div style={{ position: 'absolute', left: 1230, top: 170, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Fade at={w('expert,') - 0.2} t0={t0}><Mono size={26} col={C.ink} weight={700}>AN AI PERSONA, AS A HUMAN EXPERT, ON:</Mono></Fade>
        {topics.map(([wd, lab], i) => <Pop key={i} at={w(wd) - 0.05} t0={t0} rot={i % 2 ? 2 : -2}><Tag kind="policy" size={40}>{lab}</Tag></Pop>)}
        <Pop at={mon - 0.2} t0={t0} rot={-3}><Tag kind="mistake" size={38}>WON'T BE ALLOWED TO MONETIZE</Tag></Pop>
      </div>
    </Ground>
  );
};
const Persona = ({ at, t0, col, role, says }: { at: number; t0: number; col: string; role: string; says: string }) => (
  <Pop at={at} t0={t0} from={1.3}>
    <div style={{ width: 500, background: C.paper, boxShadow: '0 20px 40px rgba(17,18,20,.14)' }}>
      <div style={{ height: 300, background: col, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 160, top: 50, width: 180, height: 180, borderRadius: 90, background: 'rgba(255,255,255,.85)' }} />
        <div style={{ position: 'absolute', left: 95, top: 230, width: 310, height: 200, borderRadius: '155px 155px 0 0', background: 'rgba(255,255,255,.85)' }} />
        <div style={{ position: 'absolute', left: 14, top: 14, background: C.red, color: C.white, fontFamily: F.mono, fontWeight: 700, fontSize: 20, padding: '4px 10px' }}>AI · FICTIONAL</div>
      </div>
      <div style={{ padding: '22px 26px' }}>
        <div style={{ ...X(38, 900, 110) }}>{role}</div>
        <Mono size={22} col={C.mute} style={{ marginTop: 6 }}>{says}</Mono>
      </div>
    </div>
  </Pop>
);
export const G3: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  return (
    <Ground>
      <div style={{ position: 'absolute', left: 150, top: 110 }}><Mono size={28} col={C.ink} weight={700} style={{ letterSpacing: 3 }}>YOUTUBE'S OWN EXAMPLES · NOT ALLOWED TO MONETIZE</Mono></div>
      <div style={{ position: 'absolute', left: 150, top: 220, display: 'flex', gap: 60 }}>
        <Persona at={w('doctor') - 0.1} t0={t0} col="#3E8F8A" role='AI "doctor"' says="giving diagnoses" />
        <Persona at={w('podcast') - 0.1} t0={t0} col="#B58A2E" role="AI podcast hosts" says="financial guidance, investment tips" />
        <Persona at={w('personas', t0 + 3) - 0.1} t0={t0} col="#5A5FA8" role="AI legal persona" says="giving legal advice" />
      </div>
      <Credit>Illustrations of YouTube's listed examples (support.google.com/youtube/answer/1311392)</Credit>
    </Ground>
  );
};
export const G4: React.FC<ShotP> = ({ t0 }) => {
  const { w, p } = useShot(t0);
  const dress = w('dress'), voice = w('voice,'), who = w('who'), src = w('sources.');
  const k = p(w('expert.') - 0.1, 0.5, EASE.inOut);
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 150, top: 110 }}><Tag kind="fix" size={30} /></Fade>
      <div style={{ position: 'absolute', left: 150, top: 190, width: 760 }}><Say text="Don't dress an AI up as an expert." t0={t0} from={dress - 0.4} size={62} /></div>
      {/* the costume: a "DR." badge and a tie fall off */}
      <div style={{ position: 'absolute', left: 260, top: 470, width: 300, height: 420 }}>
        <div style={{ position: 'absolute', left: 75, top: 0, width: 150, height: 150, borderRadius: 75, background: C.ink2 }} />
        <div style={{ position: 'absolute', left: 0, top: 170, width: 300, height: 250, borderRadius: '150px 150px 0 0', background: C.ink2 }} />
        <div style={{ position: 'absolute', left: 30, top: 230 + k * 400, transform: `rotate(${k * 40}deg)`, background: C.paper, padding: '6px 14px', fontFamily: F.mono, fontWeight: 700, fontSize: 30, opacity: 1 - k }}>DR. A.I.</div>
        <div style={{ position: 'absolute', left: 135, top: 175 + k * 450, width: 30, height: 140, background: C.red, transform: `rotate(${-k * 30}deg)`, opacity: 1 - k }} />
      </div>
      <div style={{ position: 'absolute', left: 900, top: 380, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <Row kind="ok" at={voice - 0.4} t0={t0} size={60}>Use your own voice</Row>
        <Row kind="ok" at={who - 0.2} t0={t0} size={60}>Say who you are</Row>
        <Row kind="ok" at={src - 0.4} t0={t0} size={60}>Show your sources</Row>
      </div>
    </Ground>
  );
};
export const G5: React.FC<ShotP> = ({ t0 }) => {
  const { w } = useShot(t0);
  const fake = w('fake'), buy = w('buy.');
  return (
    <Ground>
      <Fade at={t0} t0={t0} style={{ position: 'absolute', left: 130, top: 220, width: 780 }}>
        <div style={{ background: C.paper, borderTop: `14px solid ${C.green}`, padding: 44, boxShadow: '0 26px 60px rgba(17,18,20,.14)' }}>
          <div style={{ ...X(54, 850, 105) }}>"Here's what the report says."</div>
          <div style={{ marginTop: 30, display: 'inline-block', background: C.ground2, padding: '10px 18px', fontFamily: F.mono, fontSize: 24 }}>SOURCE · linked on screen</div>
        </div>
        <div style={{ marginTop: 24 }}><Ico kind="ok" size={80} /></div>
      </Fade>
      <Fade at={fake - 0.2} t0={t0} dx={60} dy={0} style={{ position: 'absolute', left: 1010, top: 220, width: 780 }}>
        <div style={{ background: C.paper, borderTop: `14px solid ${C.red}`, padding: 44, boxShadow: '0 26px 60px rgba(17,18,20,.14)' }}>
          <Mono size={22} col={C.red} weight={700}>FAKE "FINANCIAL ADVISOR" · AI</Mono>
          <div style={{ ...X(54, 850, 105), marginTop: 10 }}>"Buy this now."</div>
        </div>
        <div style={{ marginTop: 24 }}><Pop at={buy - 0.1} t0={t0}><Ico kind="no" size={80} /></Pop></div>
      </Fade>
      <Circle at={buy} t0={t0} x={985} y={190} w={830} h={320} />
    </Ground>
  );
};
export const _u = { Circle, Strike };
