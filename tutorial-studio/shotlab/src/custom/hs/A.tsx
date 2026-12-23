// Video 4, shots for "cold" (the four Baby Monitors), the story slot, and "turn".
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, staticFile } from 'remotion';
import { C, F, FPS, EASE, mix, cue, useShot, Board, Paper, Polaroid, Typed, Scrawl, Stamp, Marker, Ring, Str, Crt, DoorCrack, Quote, Shake } from './hs';
import type { ShotP } from './hs';

const sk = (t: string) => `hs/sk_${t}.jpg`;
const STORIES = [
  { t: 'The Baby Monitor', l1: 'At 2:13 a.m., the baby monitor crackled.', l2: '"Shh... go back to sleep," a woman whispered.', name: 'Daniel', time: '2:13' },
  { t: 'The Baby Monitor', l1: 'At 3 a.m., the baby monitor crackled.', l2: '"Shhh. Go back to sleep," a woman whispered.', name: 'Daniel', time: '' },
  { t: 'The Baby Monitor', l1: 'At 2:13 a.m., the baby monitor crackled.', l2: '"Shhh... go back to sleep," a woman whispered.', name: 'Daniel', time: '2:13' },
  { t: 'The Baby Monitor', l1: 'At 3:07 a.m., the baby monitor crackled.', l2: 'Through the static, a woman was humming.', name: 'Sarah', time: '' },
];
const SLOT = [{ x: 110, y: 230, r: -3 }, { x: 540, y: 270, r: 2 }, { x: 970, y: 225, r: -1.5 }, { x: 1400, y: 265, r: 3 }];
// one printed story sheet (the real outputs, saved in assets/proof)
export const Sheet: React.FC<{ i: number; t0: number; at: number; x?: number; y?: number; r?: number; hiTitle?: number; hiName?: number; hiTime?: number; w?: number }> = ({ i, t0, at, x, y, r, hiTitle, hiName, hiTime, w = 410 }) => {
  const s = STORIES[i], sl = SLOT[i];
  return (
    <Paper x={x ?? sl.x} y={y ?? sl.y} w={w} h={w * 1.32} rot={r ?? sl.r} at={at} t0={t0} style={{ padding: '34px 30px' }}>
      <div style={{ fontFamily: F.mono, fontSize: 18, color: 'rgba(28,24,19,.5)' }}>RUN {i + 1} · claude -p</div>
      <div style={{ marginTop: 16, fontFamily: F.serif, fontSize: 44, color: C.ink, lineHeight: 1 }}>{hiTitle != null ? <Marker at={hiTitle} t0={t0}>{s.t}</Marker> : s.t}</div>
      <div style={{ marginTop: 22, fontFamily: F.type, fontSize: 25, lineHeight: 1.45, color: C.ink }}>
        {hiTime != null && s.time ? <>At <Marker at={hiTime} t0={t0} col="rgba(181,69,47,.45)">{s.time} a.m.</Marker>{s.l1.slice(s.l1.indexOf(' a.m.') + 5)}</> : s.l1}
      </div>
      <div style={{ marginTop: 12, fontFamily: F.type, fontSize: 25, lineHeight: 1.45, color: C.ink }}>{s.l2}</div>
      <div style={{ marginTop: 12, fontFamily: F.type, fontSize: 25, lineHeight: 1.45, color: C.ink }}>{hiName != null && s.name === 'Daniel' ? <Marker at={hiName} t0={t0} col="rgba(181,69,47,.45)">{s.name}</Marker> : s.name} {i === 3 ? 'opened her eyes.' : 'smiled, half awake.'}</div>
      <div style={{ marginTop: 14, height: 120, background: 'repeating-linear-gradient(180deg, rgba(28,24,19,.18) 0 3px, transparent 3px 36px)' }} />
    </Paper>
  );
};

// C1: the real prompt typed into the terminal, the first output starts
export const C1: React.FC<ShotP> = ({ t0 }) => (
  <Board lx={960} ly={500}>
    <Crt x={250} y={150} w={1420} h={780} t0={t0} size={34} lines={[
      { at: t0 + 0.2, pre: '$ ', text: 'claude -p "Write a short scary story for a YouTube horror animation, about 150 words."', cps: 70 },
      { at: t0 + 2.0, text: '' },
      { at: t0 + 2.2, text: '**The Baby Monitor**', col: '#ffe3b8', cps: 30 },
      { at: t0 + 2.6, text: '' },
      { at: t0 + 2.8, text: 'At 2:13 a.m., the baby monitor crackled.', cps: 40 },
    ]} />
  </Board>
);
// C2: again, again, four times: the four sheets slap down
export const C2: React.FC<ShotP> = ({ t0 }) => {
  const a1 = cue('again', t0), a2 = cue('again', a1 + 0.1), a4 = cue('four', a2);
  return (
    <Board>
      {[t0 + 0.05, a1, a2, a4].map((at, i) => <Sheet key={i} i={i} t0={t0} at={at} />)}
    </Board>
  );
};
// C3: four times "The Baby Monitor": each title highlighted
export const C3: React.FC<ShotP> = ({ t0 }) => {
  const b = cue('baby', t0);
  return (
    <Board>
      {[0, 1, 2, 3].map((i) => <Sheet key={i} i={i} t0={t0} at={t0 - 5} hiTitle={b - 0.6 + i * 0.22} />)}
      <Scrawl text="same title × 4" x={700} y={880} at={b + 0.3} t0={t0} size={76} under />
    </Board>
  );
};
// C4: same crackle / same whisper / same twist: a checklist that fills in across four columns
export const C4: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const rows = [['THE CRACKLE', cue('crackle', t0)], ['THE WHISPER', cue('whisper', t0)], ['THE TWIST', cue('twist', t0)]] as [string, number][];
  return (
    <Board>
      <Paper x={260} y={150} w={1400} h={760} rot={-0.8} at={t0} t0={t0} style={{ padding: '50px 70px' }}>
        <div style={{ display: 'flex', fontFamily: F.type, fontSize: 32, color: 'rgba(28,24,19,.65)', marginLeft: 430 }}>{['RUN 1', 'RUN 2', 'RUN 3', 'RUN 4'].map((r) => <div key={r} style={{ width: 210 }}>{r}</div>)}</div>
        {rows.map(([lab, at], ri) => (
          <div key={lab} style={{ display: 'flex', alignItems: 'center', marginTop: 70, opacity: mix(0.25, 1, p(at - 0.1, 0.3)) }}>
            <div style={{ width: 430, fontFamily: F.serif, fontSize: 62, color: C.ink }}>{lab}</div>
            {[0, 1, 2, 3].map((k) => { const q = p(at + k * 0.12, 0.25); return <div key={k} style={{ width: 210, fontFamily: F.hand, fontSize: 96, color: C.rust, transform: `scale(${mix(1.8, 1, q)}) rotate(${-8 + k * 3}deg)`, opacity: q }}>✓</div>; })}
          </div>
        ))}
      </Paper>
    </Board>
  );
};
// C5: three of the four had a dad called Daniel: names marked, string between them
export const C5: React.FC<ShotP> = ({ t0 }) => {
  const d = cue('daniel', t0);
  return (
    <Board>
      {[0, 1, 2, 3].map((i) => <Sheet key={i} i={i} t0={t0} at={t0 - 5} hiName={d - 0.7 + i * 0.25} />)}
      <Str a={[220, 590]} b={[650, 630]} at={d + 0.1} t0={t0} sag={50} />
      <Str a={[650, 630]} b={[1080, 585]} at={d + 0.4} t0={t0} sag={50} />
      <Scrawl text="Daniel. Daniel. Daniel." x={560} y={900} at={d + 0.2} t0={t0} size={70} />
    </Board>
  );
};
// C6/C7: a wall of the same story; then every card changes its coat (paper, font, colour), the title stays
const COATS = [[C.paper, F.serif, C.ink], ['#2a2f3a', F.sans, '#e8eefc'], ['#5a1d18', F.type, '#f3d9c9'], ['#e8e4f2', F.serifI, '#2a2440'], ['#11161a', F.mono, '#9ef0c0'], ['#f2c94c', F.sans, '#1b1a14']] as const;
export const Wall: React.FC<{ t0: number; coatAt?: number; stamp?: { text: string; at: number } ; zoomFrom?: number }> = ({ t0, coatAt, stamp, zoomFrom = 1.5 }) => {
  const { f, p } = useShot(t0);
  const z = mix(zoomFrom, 1, p(t0, 3.2, EASE.smooth));
  return (
    <Board r={1100}>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>
        {[...Array(24)].map((_, i) => {
          const c = i % 6, r = Math.floor(i / 6), x = 70 + c * 302 + (r % 2) * 18, y = 60 + r * 250;
          const k = coatAt != null ? p(coatAt + (i % 7) * 0.06, 0.25) : 0;
          const coat = COATS[k > 0.5 ? (i * 5 + 1) % 6 : 0];
          return (
            <div key={i} style={{ position: 'absolute', left: x, top: y, width: 270, height: 215, background: coat[0], transform: `rotate(${((i * 7) % 5) - 2}deg) scaleX(${k > 0 && k < 1 ? Math.abs(Math.cos(k * Math.PI)) : 1})`, boxShadow: '0 10px 20px rgba(0,0,0,.5)', padding: '22px 20px' }}>
              <div style={{ fontFamily: coat[1], fontSize: 36, color: coat[2], lineHeight: 1.05 }}>The Baby Monitor</div>
              <div style={{ marginTop: 14, height: 90, background: `repeating-linear-gradient(180deg, ${coat[2]}33 0 3px, transparent 3px 22px)` }} />
            </div>
          );
        })}
      </AbsoluteFill>
      {stamp && <Stamp text={stamp.text} x={960} y={540} at={stamp.at} t0={t0} size={96} />}
    </Board>
  );
};
export const C6: React.FC<ShotP> = ({ t0 }) => <Wall t0={t0} />;
export const C7: React.FC<ShotP> = ({ t0 }) => <Wall t0={t0} zoomFrom={1} coatAt={cue('different', t0) - 0.1} />;
// C8: "So I asked differently." typed over black, a slit of light grows
export const C8: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const q = p(t0 + 0.5, t1 - t0, EASE.smooth);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <div style={{ position: 'absolute', left: 960 - 2, top: 140, width: 4, height: 800, background: `rgba(255,190,110,${0.15 + 0.6 * q})`, boxShadow: `0 0 ${20 + 40 * q}px rgba(255,180,100,${0.5 * q})`, transform: `scaleY(${q})` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: F.type, fontSize: 72, color: C.bone }}><Typed text="So I asked differently." at={t0 + 0.15} t0={t0} cps={22} /></div>
    </AbsoluteFill>
  );
};
// C9: the door opens: the slit widens into the story's first frame
export const C9: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const o = p(t0 + 0.15, Math.min(1.6, t1 - t0 - 0.3), EASE.smooth);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ clipPath: `inset(0 ${50 - 50 * o}% 0 ${50 - 50 * o}%)` }}><Img src={staticFile(sk('2.0'))} style={{ width: 1920, height: 1080, transform: `scale(${mix(1.25, 1, o)})` }} /></AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 120, textAlign: 'center', fontFamily: F.type, fontSize: 34, letterSpacing: 8, color: 'rgba(243,236,221,.85)', opacity: p(t0 + 0.6, 0.6) }}>AN ORIGINAL STORY · ANIMATED BY CLAUDE</div>
    </AbsoluteFill>
  );
};
// the story itself, full screen (its own sound is in the final mix)
export const Story: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <OffthreadVideo src={staticFile('hs/sk.mp4')} muted style={{ width: 1920, height: 1080 }} />
      <div style={{ position: 'absolute', left: 60, bottom: 52, fontFamily: F.type, fontSize: 26, letterSpacing: 5, color: 'rgba(243,236,221,.7)', opacity: Math.min(p(t0 + 0.4, 0.6), 1 - p(t0 + 4.5, 0.8)) }}>THE SECOND KNOCK · an original story</div>
    </AbsoluteFill>
  );
};

// ── turn
const FILM = ['2.0', '12.0', '16.5', '27.8', '33.8', '41.8', '46.2', '62.0'];
// T1: the story laid out as evidence; the closet gets crossed out on "wasn't"
export const T1: React.FC<ShotP> = ({ t0 }) => {
  const w = cue("wasn't", t0);
  const { p } = useShot(t0);
  return (
    <Board>
      {FILM.map((s, i) => <Polaroid key={s} x={90 + (i % 4) * 440} y={120 + Math.floor(i / 4) * 420} w={400} rot={((i * 5) % 7) - 3} at={t0 + i * 0.09} t0={t0} src={sk(s)} pin />)}
      <svg style={{ position: 'absolute', left: 1400, top: 140, overflow: 'visible' }} width={360} height={240}>
        {[[0, 0, 360, 240], [360, 0, 0, 240]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={C.rust} strokeWidth={14} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - p(w + i * 0.15, 0.25))} />)}
      </svg>
    </Board>
  );
};
// T2: it was Mrs. Ortiz, picking up on the first ring
export const T2: React.FC<ShotP> = ({ t0 }) => {
  const r = cue('ring', t0), wt = cue('waiting', t0);
  return (
    <Board lx={900} ly={520}>
      <Polaroid x={520} y={130} w={880} rot={-1.5} at={t0} t0={t0} src={sk('41.8')} cap="she picked up instantly" />
      <Ring x={850} y={190} w={230} h={420} at={r - 0.3} t0={t0} />
      <Scrawl text="1st ring" x={1340} y={240} at={r} t0={t0} size={84} rot={6} />
      <Scrawl text="…like she was waiting" x={150} y={860} at={wt - 0.2} t0={t0} size={70} col={C.bone} rot={-2} />
    </Board>
  );
};
// T3: the line, typed as a quote
export const T3: React.FC<ShotP> = ({ t0 }) => (
  <Board>
    <Quote t0={t0} at={t0} x={330} y={330} w={1260} size={66} text="She picked up on the first ring." mark={cue('more', t0) - 0.1} src="— The Second Knock" />
    <Scrawl text="> any monster" x={1150} y={760} at={cue('monster', t0) - 0.2} t0={t0} size={80} />
  </Board>
);
// T4: no generic prompt hands you that: the four sheets stamped GENERIC
export const T4: React.FC<ShotP> = ({ t0 }) => (
  <Board>
    {[0, 1, 2, 3].map((i) => <Sheet key={i} i={i} t0={t0} at={t0 - 5} />)}
    <Stamp text='"write me a scary story"' x={960} y={470} at={cue('write', t0)} t0={t0} size={58} rot={-6} />
    <Stamp text="generic" x={960} y={640} at={cue('hand', t0)} t0={t0} size={110} rot={5} />
  </Board>
);
// T5: Claude animated every frame: the closet push plays in a big polaroid, labels on rooms / shadows / push
export const T5: React.FC<ShotP> = ({ t0 }) => {
  const r = cue('rooms', t0), s = cue('shadows', t0), pu = cue('push', t0);
  const fr = cue('free', t0);
  return (
    <Board>
      <Polaroid x={600} y={140} w={1150} rot={0.8} at={t0} t0={t0} src="hs/sk.mp4" video={{ from: 23.6 }} cap="every frame: code" />
      <Stamp text="$0" x={1590} y={180} at={fr} t0={t0} size={90} rot={10} />
      {[['rooms', r, 90, 300], ['shadows', s, 90, 500], ['slow push', pu, 90, 700]].map(([t, at, x, y]) => <Scrawl key={t as string} text={`· ${t}`} x={x as number} y={y as number} at={at as number} t0={t0} size={66} col={C.bone} rot={-4} />)}
    </Board>
  );
};
// T6: the audience: two real view counts on typed index cards
const Count: React.FC<{ t0: number; at: number; to: number; dur?: number }> = ({ t0, at, to, dur = 1.1 }) => {
  const { p } = useShot(t0);
  const k = p(at, dur, EASE.out);
  if (k <= 0) return <span style={{ opacity: 0.35 }}>— — —</span>;
  return <>{Math.round(to * k).toLocaleString('en-US')}</>;
};
export const T6: React.FC<ShotP> = ({ t0 }) => {
  const s7 = cue('7', t0), an = cue('another', t0);
  const Card = ({ y, at, roll, title, n, len, rot }: { y: number; at: number; roll: number; title: string; n: number; len: string; rot: number }) => (
    <Paper x={300} y={y} w={1320} h={300} rot={rot} at={at} t0={t0} pin style={{ padding: '36px 50px' }}>
      <div style={{ fontFamily: F.mono, fontSize: 22, color: 'rgba(28,24,19,.55)' }}>YOUTUBE · ANIMATED HORROR COMPILATION · {len}</div>
      <div style={{ marginTop: 10, fontFamily: F.type, fontSize: 36, color: C.ink }}>{title}</div>
      <div style={{ marginTop: 16, fontFamily: F.serif, fontSize: 96, color: C.rust, lineHeight: 1 }}><Count t0={t0} at={roll} to={n} /> <span style={{ fontSize: 44, color: C.ink }}>views</span></div>
    </Paper>
  );
  return (
    <Board>
      <Card y={120} at={t0 + 0.3} title="18 TRUE SCARY HORROR STORIES ANIMATED COMPILATION" roll={s7 - 0.3} n={7816808} len="1:57:53" rot={-1.2} />
      <Card y={500} at={an - 0.2} title="12 VERY UNSETTLING TRUE HORROR STORIES ANIMATED" roll={an + 0.3} n={1187158} len="1:10:20" rot={1.0} />
      <div style={{ position: 'absolute', left: 310, bottom: 70, fontFamily: F.mono, fontSize: 22, color: 'rgba(243,236,221,.55)' }}>view counts checked 23 Dec 2026 · hand-animated channels, shown for the size of the audience</div>
    </Board>
  );
};
// T7: people watch for hours, at night: a night clock sweeps 11 p.m. → 2 a.m.
export const T7: React.FC<ShotP> = ({ t0, t1 }) => {
  const { p } = useShot(t0);
  const q = p(t0 + 0.2, t1 - t0 - 0.2, EASE.smooth), ang = mix(330, 420, q);
  const hr = Math.floor(mix(23, 26, q)) % 24, mn = Math.floor((mix(23, 26, q) % 1) * 60);
  return (
    <Board lx={960} ly={540} warm={0.6}>
      <div style={{ position: 'absolute', left: 760, top: 240, width: 400, height: 400, borderRadius: 200, border: `10px solid ${C.bone}`, boxShadow: '0 0 60px rgba(169,184,255,.25)' }}>
        {[...Array(12)].map((_, i) => <div key={i} style={{ position: 'absolute', left: 195, top: 14, width: 10, height: 28, background: C.bone, transformOrigin: '5px 186px', transform: `rotate(${i * 30}deg)` }} />)}
        <div style={{ position: 'absolute', left: 194, top: 70, width: 12, height: 130, background: C.rust, transformOrigin: '6px 130px', transform: `rotate(${ang * 12}deg)` }} />
        <div style={{ position: 'absolute', left: 195, top: 100, width: 10, height: 100, background: C.bone, transformOrigin: '5px 100px', transform: `rotate(${ang}deg)` }} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: F.mono, fontSize: 64, color: C.amber }}>{String(hr === 0 ? 12 : hr > 12 ? hr - 12 : hr).padStart(2, '0')}:{String(mn).padStart(2, '0')} {hr >= 12 ? 'PM' : 'AM'}</div>
      <Scrawl text="…one more story" x={1240} y={420} at={cue('hours', t0) - 0.3} t0={t0} size={70} col={C.bone} />
    </Board>
  );
};
// T8: but everyone uploads the same story: the wall slams back, stamped
export const T8: React.FC<ShotP> = ({ t0 }) => <Wall t0={t0} zoomFrom={1.08} stamp={{ text: 'so does everyone else', at: cue('everyone', t0) }} />;
// T9: case index: what I asked for / how it was animated / the one thing YouTube is strict about
export const T9: React.FC<ShotP> = ({ t0 }) => {
  const { p } = useShot(t0);
  const items = [['01', 'WHAT I ASKED FOR', cue('asked', t0)], ['02', 'HOW IT WAS ANIMATED', cue('animated', t0)], ['03', 'WHAT YOUTUBE IS STRICT ABOUT', cue('strict', t0)]] as [string, string, number][];
  return (
    <Board>
      {items.map(([n, t, at], i) => {
        const q = p(at - 0.15, 0.5);
        return (
          <div key={n} style={{ position: 'absolute', left: 300 + i * 40, top: 190 + i * 230, width: 1280, height: 200, transform: `translateX(${mix(-1400, 0, q)}px) rotate(${-1 + i}deg)` }}>
            <div style={{ position: 'absolute', left: 0, top: -40, width: 200, height: 50, background: C.manila, borderRadius: '10px 10px 0 0', fontFamily: F.type, fontSize: 28, padding: '8px 20px', color: C.ink }}>FILE {n}</div>
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(175deg, #d8b977, ${C.manila})`, borderRadius: '0 10px 10px 10px', boxShadow: '0 20px 40px rgba(0,0,0,.6)', fontFamily: F.serif, fontSize: 76, color: C.ink, padding: '50px 60px' }}>{t}</div>
          </div>
        );
      })}
    </Board>
  );
};
export { DoorCrack };
