// Video 3, part B: what you need, step 1 (install), step 2 (ask one question).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, EASE, mix, cue, useShot, Space, Cam, Reveal, Kicker, Chip, Source, Win, Term, Framed, Counter, Rail, StepTitle } from './wi';
import type { ShotP } from './A';
const a = (s: string) => `wi/a/${s}`;

// ── WHAT YOU NEED
export const N1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tC = cue('claude', t0), tS = cue('skill', t0), tN = cue('node', t0);
  const cards: [number, string, string, string][] = [
    [tC, 'CLAUDE CODE', 'Claude, in Claude Code', C.cyan],
    [tS, 'WHAT IF SKILL', 'free · link in the description', C.amber],
    [tN, 'NODE + FFMPEG', 'free · used in the background', C.mint],
  ];
  return (
    <Space gx={50} gy={25}>
      <Cam dur={t1 - t0} push={0.03}>
        <div style={{ position: 'absolute', top: 110, width: '100%', textAlign: 'center' }}>
          <Kicker style={{ opacity: p(t0, 0.3) }}>BEFORE WE START</Kicker>
          <Reveal text="What you *need*" t0={t0} times={t0 + 0.15} size={130} style={{ marginTop: 14 }} />
        </div>
        {cards.map(([tt, h, s, col], i) => {
          const q = p(tt - 0.15, 0.45);
          return (
            <div key={h} style={{ position: 'absolute', left: 170 + i * 540, top: 440, width: 480, height: 400, borderRadius: 22, background: C.panel, border: `2px solid ${col}`, padding: 40, opacity: q, transform: `translateY(${mix(60, 0, q)}px)`, boxShadow: `0 0 40px ${col}22` }}>
              <div style={{ fontFamily: F.mono, fontSize: 28, color: col, fontWeight: 700 }}>0{i + 1}</div>
              <div style={{ fontFamily: F.head, fontSize: 78, color: C.ink, marginTop: 110, lineHeight: 1 }}>{h}</div>
              <div style={{ fontFamily: F.ui, fontSize: 30, color: C.mute, marginTop: 20 }}>{s}</div>
            </div>
          );
        })}
      </Cam>
    </Space>
  );
};
export const N2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tB = cue('blender', t0), tG = cue('graphics', t0), tC = cue('code', t0), tW = cue('writes', t0);
  const rows: [string, number][] = [['BLENDER', tB], ['A GAMING GPU', tG], ['CODING SKILLS', tC]];
  return (
    <Space gx={30} gy={60}>
      <Cam dur={t1 - t0}>
        <div style={{ position: 'absolute', left: 170, top: 200 }}>
          <Kicker color={C.red} style={{ opacity: p(t0, 0.3) }}>YOU DON'T NEED</Kicker>
          {rows.map(([s, tt]) => (
            <div key={s} style={{ position: 'relative', marginTop: 30, fontFamily: F.head, fontSize: 116, color: C.ink, opacity: p(tt - 0.25, 0.35), width: 'fit-content' }}>
              {s}
              <div style={{ position: 'absolute', left: -10, right: -10, top: '52%', height: 8, background: C.red, transform: `scaleX(${p(tt + 0.2, 0.35)})`, transformOrigin: 'left', borderRadius: 4 }} />
            </div>
          ))}
        </div>
        <Win title="tools/doctor.py · this machine" w={720} h={360} p={p(tG + 0.4, 0.5)} style={{ right: 140, top: 330 }} accent={C.mint}>
          <Term t0={t0} size={24} lines={[
            { t: tG + 0.5, text: 'Linux x86_64, 4 CPU threads, no NVIDIA GPU', k: 'out' },
            { t: tG + 0.9, text: '(CPU render — slower, works fine)', k: 'dim' },
            { t: tG + 1.4, text: 'the reel above: 1,038 frames in 9m59s', k: 'ok' },
          ]} />
        </Win>
        <div style={{ position: 'absolute', right: 140, top: 740, opacity: p(tW - 0.2, 0.4) }}><Chip color={C.amber}>CLAUDE WRITES ALL THE CODE</Chip></div>
      </Cam>
      <Source text="Real output from the machine that rendered this video's reel" p={p(tG + 0.5, 0.4)} />
    </Space>
  );
};

// ── STEP 1: INSTALL
export const I1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tP = cue('plugin', t0), tT = cue('type', t0), tE = cue('enter', t0);
  return (
    <Space gx={75} gy={60}>
      <Rail step={1} t0={t0} tIn={t0} />
      <Cam dur={t1 - t0} push={0.02}>
        <StepTitle n={1} title="Install the skill" t0={t0} tIn={t0 + 0.05} style={{ position: 'absolute', left: 120, top: 170 }} />
        <Win title="claude · ~/videos" w={1680} h={560} p={p(tP - 0.6, 0.5)} style={{ left: 120, top: 440 }}>
          <Term t0={t0} size={30} lines={[
            { t: tP - 0.4, text: '/plugin  →  add the What If 3D Studio plugin', k: 'tool' },
            { t: tP + 0.4, text: 'plugin installed: whatif-3d-studio (skills: make-whatif-reel, whatif-script, render-reel, finish-reel)', k: 'ok' },
            { t: tT, text: 'install the What If studio', k: 'you' },
            { t: tE + 0.3, text: 'Copying the studio kit into ./whatif-3d-studio …', k: 'claude' },
          ]} />
        </Win>
      </Cam>
      <Source text="Recreated from this project's session: same commands and outputs" p={p(tP, 0.4)} />
    </Space>
  );
};
export const I2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tN = cue('needs', t0), tS = cue('check', t0), tM = cue('missing', t0), tF = cue('fixes', t0);
  return (
    <Space gx={75} gy={60}>
      <Rail step={1} t0={t0} tIn={t0 - 1} />
      <Win title="claude · ~/videos/whatif-3d-studio" w={1680} h={860} p={1} style={{ left: 120, top: 150 }}>
        <Term t0={t0} size={26} lines={[
          { t: t0, text: 'Copying the studio kit into ./whatif-3d-studio …', k: 'claude' },
          { t: tN - 0.2, text: 'Bash(npm install)', k: 'tool' },
          { t: tN + 0.3, text: 'added three, playwright, hyperframes, gsap, fonts', k: 'out' },
          { t: tS - 0.3, text: 'Bash(python tools/doctor.py)', k: 'tool' },
          { t: tS + 0.1, text: 'OK ffmpeg + ffprobe          ffmpeg version 6.1.1', k: 'ok' },
          { t: tS + 0.3, text: 'OK Node.js >= 18               v22.23.5', k: 'ok' },
          { t: tS + 0.5, text: 'OK npm packages (three, playwright, hyperframes, gsap, fonts)', k: 'ok' },
          { t: tM - 0.1, text: 'MISSING Chromium for Playwright', k: 'warn' },
          { t: tM + 0.3, text: 'To fix, run:  npx playwright install chromium', k: 'warn' },
        ]} />
      </Win>
      <Source text="doctor.py output from this project's studio (the fix line is what it prints)" p={p(tS, 0.4)} />
    </Space>
  );
};
export const I3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tT = cue('test', t0), tR = cue('ready', t0);
  return (
    <Space gx={50} gy={50} glow={C.mint}>
      <Rail step={1} t0={t0} tIn={t0 - 1} />
      <Cam dur={t1 - t0} push={0.04}>
        <div style={{ position: 'absolute', left: 200, top: 330 }}>
          <Kicker color={C.mint} style={{ opacity: p(tT - 0.2, 0.4) }}>SELF-TEST</Kicker>
          <div style={{ fontFamily: F.head, fontSize: 120, color: C.ink, lineHeight: 1, marginTop: 12, opacity: p(tT, 0.4) }}>THE TEST REEL<br />RENDERS</div>
          <div style={{ marginTop: 40 }}><Chip color={C.mint} p={p(tR - 0.2, 0.35)}>✓ READY FOR STEP 2</Chip></div>
        </div>
        <div style={{ position: 'absolute', left: 1200, top: 210 }}>
          <Framed src={a('moon.mp4')} video w={450} h={800} p={p(t0 + 0.1, 0.5)} label="EXAMPLE: WHAT IF THE MOON DISAPPEARED" color={C.mint} />
        </div>
      </Cam>
    </Space>
  );
};

// ── STEP 2: ASK ONE QUESTION
export const S1: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tT = cue('typed', t0), tSp = cue('spinning', t0);
  return (
    <Space gx={75} gy={60}>
      <Rail step={2} t0={t0} tIn={t0} />
      <StepTitle n={2} title="Ask one question" t0={t0} tIn={t0 + 0.05} style={{ position: 'absolute', left: 120, top: 170 }} />
      <Win title="claude · ~/videos/whatif-3d-studio" w={1680} h={520} p={p(tT - 0.5, 0.5)} style={{ left: 120, top: 460 }}>
        <Term t0={t0} size={34} typeCps={22} lines={[
          { t: tT + 0.1, text: 'make a What If reel. What if the Earth stopped spinning?', k: 'you' },
          { t: tSp + 0.9, text: 'Using the make-whatif-reel skill: script → voice → shot plan → 3D → render → finish', k: 'claude' },
        ]} />
      </Win>
      <Source text="Recreated from this project's session: the real prompt" p={p(tT, 0.4)} />
    </Space>
  );
};
export const S2: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p, f } = useShot(t0);
  const tF = cue('formula', t0), tH = cue('hook', t0), tC = cue('consequence', t0), tB = cue('bigger', t0), tP = cue('payoff', t0);
  const W = 1560, L = 180;
  const ticks = [2.5, 5.3, 9.1, 12.8, 17.6, 20.2, 23.9, 26.9, 31.6];
  return (
    <Space gx={50} gy={40}>
      <Rail step={2} t0={t0} tIn={t0 - 1} />
      <div style={{ position: 'absolute', top: 170, width: '100%', textAlign: 'center' }}>
        <Kicker color={C.amber} style={{ opacity: p(tF - 0.2, 0.3) }}>THE WHAT-IF FORMULA</Kicker>
      </div>
      <div style={{ position: 'absolute', left: L, top: 560, width: W, height: 8, borderRadius: 4, background: C.line }}>
        <div style={{ width: `${mix(0, 100, p(tH, 3.5, EASE.smooth))}%`, height: '100%', background: C.cyan, borderRadius: 4 }} />
      </div>
      {ticks.map((s, i) => {
        const x = L + (s / 34.6) * W, q = p(tC + i * 0.18, 0.3), hgt = 60 + i * 26;
        return <div key={i} style={{ position: 'absolute', left: x - 6, top: 560 - hgt, width: 12, height: hgt, borderRadius: 6, background: i === 0 ? C.amber : i === ticks.length - 1 ? C.mint : C.cyan, opacity: q, transform: `scaleY(${q})`, transformOrigin: 'bottom' }} />;
      })}
      <div style={{ position: 'absolute', left: L, top: 610, opacity: p(tH, 0.35) }}>
        <div style={{ fontFamily: F.head, fontSize: 64, color: C.amber }}>HOOK</div>
        <div style={{ fontFamily: F.mono, fontSize: 24, color: C.mute }}>first second</div>
      </div>
      <div style={{ position: 'absolute', left: L + W * 0.33, top: 610, opacity: p(tC, 0.35) }}>
        <div style={{ fontFamily: F.head, fontSize: 64, color: C.cyan }}>A NEW CONSEQUENCE</div>
        <div style={{ fontFamily: F.mono, fontSize: 24, color: C.mute }}>every 3–5 seconds{p(tB, 0.3) > 0.5 ? ', each one bigger ↑' : ''}</div>
      </div>
      <div style={{ position: 'absolute', left: L + W - 240, top: 610, opacity: p(tP, 0.35), textAlign: 'right', width: 260 }}>
        <div style={{ fontFamily: F.head, fontSize: 64, color: C.mint }}>PAYOFF</div>
        <div style={{ fontFamily: F.mono, fontSize: 24, color: C.mute }}>the last line</div>
      </div>
      <div style={{ position: 'absolute', left: L, top: 820, fontFamily: F.mono, fontSize: 24, color: C.dim, opacity: p(tC, 0.4) }}>bars = the 9 shots of the Earth reel, by start time (0–34.6 s)</div>
    </Space>
  );
};
const SCRIPT = [
  'NARRATOR: What if the Earth stopped spinning, for just one second?',
  'NARRATOR: At the equator, the ground moves at about sixteen hundred',
  '          and seventy kilometres an hour.',
  "NARRATOR: Stop it, and everything that isn't bolted down keeps going.",
  'NARRATOR: The air keeps going too. Winds faster than any hurricane',
  '          ever recorded.',
  'NARRATOR: And the oceans would surge over the coasts.',
  'NARRATOR: If it never started again, one day would last a whole year.',
  'NARRATOR: Six months of daylight, then six months of night.',
  "NARRATOR: You never feel it, but right now, you're moving faster",
  '          than a passenger jet.',
  'NARRATOR: Follow for more What Ifs.',
];
export const ScriptFile: React.FC<{ t0: number; tIn: number; hiWords?: [string, number][]; size?: number }> = ({ t0, tIn, hiWords = [], size = 27 }) => {
  const { p, t } = useShot(t0);
  return (
    <div style={{ fontFamily: F.mono, fontSize: size, lineHeight: 1.75, padding: '24px 30px', color: C.ink }}>
      {SCRIPT.map((l, i) => (
        <div key={i} style={{ whiteSpace: 'pre', opacity: p(tIn + i * 0.06, 0.25) }}>
          {l.split(/(NARRATOR:|\babout\b|could|sixteen hundred)/).map((seg, k) => {
            const h = hiWords.find(([w, tt]) => seg === w && t >= tt);
            return <span key={k} style={{ color: seg === 'NARRATOR:' ? C.violet : h ? '#000' : C.ink, background: h ? C.amber : 'none', borderRadius: 4, padding: h ? '0 4px' : 0 }}>{seg}</span>;
          })}
        </div>
      ))}
    </div>
  );
};
export const S3: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tS = cue('science', t0), tM = cue('numbers', t0), tA = cue('about', t0);
  return (
    <Space gx={30} gy={50} glow={C.mint}>
      <Rail step={2} t0={t0} tIn={t0 - 1} />
      <div style={{ position: 'absolute', left: 120, top: 190, width: 540 }}>
        <Kicker color={C.mint} style={{ opacity: p(tS - 0.2, 0.3) }}>RULE: SCIENCE FIRST</Kicker>
        <div style={{ fontFamily: F.head, fontSize: 92, color: C.ink, lineHeight: 1.02, marginTop: 16, opacity: p(tS, 0.4) }}>NO MADE-UP<br />NUMBERS</div>
        <div style={{ marginTop: 40, display: 'flex', gap: 16, opacity: p(tA - 0.4, 0.4) }}>
          <Chip color={C.amber}>"COULD"</Chip><Chip color={C.amber}>"ABOUT"</Chip>
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 28, color: C.mute, marginTop: 24, opacity: p(tA - 0.4, 0.4) }}>when something isn't certain</div>
      </div>
      <Win title="projects/what-if-earth-stops/input/script.txt" w={1120} h={760} p={p(t0 + 0.1, 0.5)} style={{ left: 700, top: 210 }} accent={C.mint}>
        <ScriptFile t0={t0} tIn={t0 + 0.2} hiWords={[['about', tA]]} size={25} />
      </Win>
    </Space>
  );
};
export const S4: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const tE = cue('equator', t0), tH = cue('hour', t0), tR = cue('real', t0), tB = cue('builds', t0);
  return (
    <Space gx={70} gy={40} glow={C.amber}>
      <Rail step={2} t0={t0} tIn={t0 - 1} />
      <Cam dur={t1 - t0} push={0.03}>
        <div style={{ position: 'absolute', left: 140, top: 230 }}>
          <Kicker color={C.amber} style={{ opacity: p(tE - 0.2, 0.3) }}>GROUND SPEED AT THE EQUATOR</Kicker>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 26 }}>
            <Counter from={0} to={1670} tA={tE} tB={tH} t0={t0} style={{ fontFamily: F.head, fontSize: 250, color: C.ink, lineHeight: 1 }} />
            <div style={{ fontFamily: F.head, fontSize: 90, color: C.amber, opacity: p(tH - 0.3, 0.3) }}>KM/H</div>
          </div>
          <div style={{ marginTop: 30, fontFamily: F.mono, fontSize: 34, color: C.mute, opacity: p(tR - 0.3, 0.4) }}>40,075 km around ÷ 23.93 h per turn ≈ 1,674 km/h</div>
          <div style={{ marginTop: 34 }}><Chip color={C.mint} p={p(tR, 0.35)}>✓ A REAL NUMBER</Chip></div>
          <div style={{ marginTop: 26, fontFamily: F.ui, fontSize: 30, color: C.ink, opacity: p(tB - 0.2, 0.4) }}>…and every line after it builds on it.</div>
        </div>
        <div style={{ position: 'absolute', right: 180, top: 160 }}>
          <Framed src={a('s02_5.96.png')} w={430} h={764} p={p(t0 + 0.1, 0.5)} color={C.amber} />
        </div>
      </Cam>
      <Source text="Earth's equatorial circumference 40,075 km; sidereal day 23.93 h (NASA Earth fact sheet)" p={p(tR - 0.3, 0.4)} />
    </Space>
  );
};
export const S5: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p, f } = useShot(t0);
  const tR = cue('read', t0), tE = cue('easiest', t0);
  return (
    <Space gx={50} gy={50}>
      <Rail step={2} t0={t0} tIn={t0 - 1} />
      <Cam dur={t1 - t0} push={0.05}>
        <Win title="input/script.txt" w={1180} h={720} p={p(t0, 0.4)} style={{ left: 110, top: 200 }} accent={C.amber}>
          <ScriptFile t0={t0} tIn={t0 - 1} size={25} />
          <div style={{ position: 'absolute', left: 24, right: 24, top: 24 + ((f / 30) % 6) * 44, height: 44, background: 'rgba(255,177,59,.1)', borderLeft: `4px solid ${C.amber}`, opacity: p(tR, 0.3) }} />
        </Win>
        <div style={{ position: 'absolute', left: 1360, top: 380, width: 460 }}>
          <Kicker color={C.amber} style={{ opacity: p(tR, 0.3) }}>READ IT NOW</Kicker>
          <div style={{ fontFamily: F.head, fontSize: 84, color: C.ink, lineHeight: 1.02, marginTop: 14, opacity: p(tE - 0.2, 0.4) }}>EASIEST MOMENT TO CHANGE ANYTHING</div>
        </div>
      </Cam>
    </Space>
  );
};
