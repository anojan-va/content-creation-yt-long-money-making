// Thumbnails for video 1: "YouTube Is Demonetizing Faceless AI Channels in 2027 (Do THIS Style Instead)".
// Only our own images (AI avatars we generated, our showcase renders) + the real YouTube Help policy page.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { F, FontFaces, Grain, Vig } from './ns';

const RED = '#FF0033', GREEN = '#22C55E', YEL = '#FFD400', INK = '#0B0B0F', BONE = '#F5F1EA';
const src = (n: string) => staticFile(`v1/${n}`);
const Pic: React.FC<{ n: string; w: number; h: number; pos?: string; rot?: number; border?: string; style?: React.CSSProperties; dim?: boolean }> = ({ n, w, h, pos = '50% 30%', rot = 0, border = '#fff', style, dim }) => (
  <div style={{ width: w, height: h, borderRadius: 18, overflow: 'hidden', border: `6px solid ${border}`, transform: `rotate(${rot}deg)`, boxShadow: '0 25px 60px rgba(0,0,0,.6)', position: 'relative', ...style }}>
    <Img src={src(n)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: dim ? 'grayscale(.7) brightness(.75)' : 'none' }} />
  </div>
);
const XMark: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 6px 14px rgba(0,0,0,.6))' }}><path d="M18 18 L82 82 M82 18 L18 82" stroke={RED} strokeWidth="18" strokeLinecap="round" /></svg>
);
const Check: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 6px 14px rgba(0,0,0,.6))' }}><circle cx="50" cy="50" r="46" fill={GREEN} /><path d="M27 52 L43 68 L74 34" stroke="#fff" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const YT: React.FC<{ h: number }> = ({ h }) => (
  <div style={{ width: h * 1.42, height: h, borderRadius: h * 0.24, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.5)' }}>
    <div style={{ width: 0, height: 0, borderTop: `${h * 0.22}px solid transparent`, borderBottom: `${h * 0.22}px solid transparent`, borderLeft: `${h * 0.38}px solid #fff`, marginLeft: h * 0.08 }} />
  </div>
);
const Stamp: React.FC<{ text: string; size: number; color?: string; rot?: number; style?: React.CSSProperties }> = ({ text, size, color = RED, rot = -8, style }) => (
  <div style={{ fontFamily: F.bebas, fontSize: size, color, border: `${size * 0.07}px solid ${color}`, padding: `0 ${size * 0.18}px`, lineHeight: 1.05, transform: `rotate(${rot}deg)`, background: 'rgba(255,255,255,.92)', boxShadow: '0 10px 30px rgba(0,0,0,.4)', ...style }}>{text}</div>
);

// F: the three AI personas the policy names, all crossed out
export const ThumbV1F: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 90% at 50% 60%, #3A0710 0%, ${INK} 75%)` }}>
    <FontFaces />
    <AbsoluteFill style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-end', gap: 26, paddingBottom: 40 }}>
      {['ai_doctor.jpg', 'ai_finance.jpg', 'ai_lawyer.jpg'].map((n, i) => (
        <div key={n} style={{ position: 'relative' }}>
          <Pic n={n} w={360} h={440} rot={[-4, 0, 4][i]} pos="50% 20%" />
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: F.bebas, fontSize: 52, color: '#fff', textShadow: '0 4px 14px #000' }}>{['AI DOCTOR', 'AI FINANCE', 'AI LAWYER'][i]}</div>
          <div style={{ position: 'absolute', right: -10, top: -20 }}><XMark s={110} /></div>
        </div>
      ))}
    </AbsoluteFill>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 22, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24 }}>
      <YT h={110} />
      <div style={{ fontFamily: F.bebas, fontSize: 150, color: '#fff', lineHeight: 0.9, textShadow: '0 8px 30px #000' }}>DEMONETIZED</div>
    </div>
    <div style={{ position: 'absolute', left: 24, top: 150 }}><Stamp text="2027" size={70} color={YEL} rot={-8} style={{ background: INK }} /></div>
    <Vig s={0.45} /><Grain o={0.04} />
  </AbsoluteFill>
);

// G: Do THIS instead: red side (AI guru) vs green side (our code-rendered explainer)
export const ThumbV1G: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <FontFaces />
    <div style={{ position: 'absolute', left: 0, top: 0, width: 640, height: 720, background: 'linear-gradient(160deg, #5A0A16, #1A0306)' }} />
    <div style={{ position: 'absolute', left: 640, top: 0, width: 640, height: 720, background: 'linear-gradient(200deg, #0B4A2A, #03140B)' }} />
    <div style={{ position: 'absolute', left: 60, top: 175 }}><Pic n="ai_finance.jpg" w={420} h={470} pos="50% 20%" rot={-3} dim border="#ddd" /></div>
    <div style={{ position: 'absolute', left: 360, top: 150 }}><XMark s={170} /></div>
    <div style={{ position: 'absolute', left: 690, top: 215 }}><Pic n="f_stickman_3.jpg" w={540} h={304} pos="50% 50%" rot={3} border={GREEN} style={{ filter: 'brightness(1.35) saturate(1.2)' }} /></div>
    <div style={{ position: 'absolute', left: 1110, top: 150 }}><Check s={140} /></div>
    <div style={{ position: 'absolute', left: 40, top: 28, fontFamily: F.bebas, fontSize: 130, color: '#fff', textShadow: '0 8px 24px #000' }}>NOT THIS</div>
    <div style={{ position: 'absolute', right: 40, top: 28, fontFamily: F.bebas, fontSize: 130, color: YEL, textShadow: '0 8px 24px #000' }}>DO THIS</div>
    <div style={{ position: 'absolute', left: 700, top: 560, fontFamily: F.bebas, fontSize: 84, color: '#fff', textShadow: '0 6px 20px #000' }}>STILL PAID IN <span style={{ color: GREEN }}>2027</span></div>
    <div style={{ position: 'absolute', left: 600, top: 300, width: 80, height: 80, borderRadius: 40, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.bebas, fontSize: 60, color: INK }}>→</div>
    <Vig s={0.4} /><Grain o={0.04} />
  </AbsoluteFill>
);

// H: YouTube's own words, highlighted, next to the AI doctor
export const ThumbV1H: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(135deg, #16161D 0%, ${INK} 100%)` }}>
    <FontFaces />
    <div style={{ position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 22 }}>
      <YT h={96} />
      <div style={{ fontFamily: F.bebas, fontSize: 130, color: '#fff', lineHeight: 0.9 }}>NEW <span style={{ color: RED }}>RULE</span></div>
    </div>
    <div style={{ position: 'absolute', left: 30, top: 205, width: 820, background: '#fff', borderRadius: 14, overflow: 'hidden', transform: 'rotate(-2deg)', boxShadow: '0 30px 70px rgba(0,0,0,.7)' }}>
      <div style={{ position: 'relative' }}>
        <Img src={src('pol_personas.jpg')} style={{ width: 820, display: 'block' }} />
        <div style={{ position: 'absolute', left: 54 * (820 / 1400) - 6, top: 95 * (820 / 1400) - 4, width: 1174 * (820 / 1400) + 12, height: 40 * (820 / 1400) + 10, background: 'rgba(255,212,0,.55)', mixBlendMode: 'multiply', borderRadius: 4 }} />
      </div>
      <div style={{ padding: '6px 16px', fontFamily: F.mono, fontSize: 18, color: '#666', background: '#F2F2F2' }}>support.google.com/youtube/answer/1311392</div>
    </div>
    <div style={{ position: 'absolute', right: 30, top: 160 }}>
      <Pic n="ai_doctor.jpg" w={360} h={520} pos="50% 20%" rot={4} />
      <div style={{ position: 'absolute', left: -40, bottom: 30 }}><Stamp text="NOT PAID" size={92} rot={-10} /></div>
    </div>
    <div style={{ position: 'absolute', left: 50, bottom: 34, display: 'flex', gap: 18, alignItems: 'center' }}>
      <div style={{ fontFamily: F.bebas, fontSize: 64, color: INK, background: YEL, padding: '0 20px', transform: 'rotate(-2deg)' }}>FACELESS AI · 2027</div>
    </div>
    <Vig s={0.4} /><Grain o={0.04} />
  </AbsoluteFill>
);

// I: 5 out, 4 in
export const ThumbV1I: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <FontFaces />
    <div style={{ position: 'absolute', left: 0, top: 0, right: 0, height: 360, background: 'linear-gradient(90deg, #4A0812, #1A0306)' }} />
    <div style={{ position: 'absolute', left: 0, top: 360, right: 0, height: 360, background: 'linear-gradient(90deg, #0B4A2A, #03140B)' }} />
    <div style={{ position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'baseline', gap: 20 }}>
      <div style={{ fontFamily: F.bebas, fontSize: 300, color: '#fff', lineHeight: 0.85 }}>5</div>
      <div style={{ fontFamily: F.bebas, fontSize: 100, color: '#fff', lineHeight: 0.9 }}>STYLES<br /><span style={{ color: RED }}>DEMONETIZED</span></div>
    </div>
    <div style={{ position: 'absolute', left: 40, top: 390, display: 'flex', alignItems: 'baseline', gap: 20 }}>
      <div style={{ fontFamily: F.bebas, fontSize: 300, color: '#fff', lineHeight: 0.85 }}>4</div>
      <div style={{ fontFamily: F.bebas, fontSize: 100, color: '#fff', lineHeight: 0.9 }}>STYLES<br /><span style={{ color: GREEN }}>STILL PAID</span></div>
    </div>
    <div style={{ position: 'absolute', right: 40, top: 40, display: 'flex', gap: 16 }}>
      {['ai_doctor.jpg', 'ai_finance.jpg'].map((n, i) => (
        <div key={n} style={{ position: 'relative' }}><Pic n={n} w={200} h={270} pos="50% 20%" dim border="#bbb" rot={[-3, 3][i]} /><div style={{ position: 'absolute', left: 45, top: 60 }}><XMark s={110} /></div></div>
      ))}
    </div>
    <div style={{ position: 'absolute', right: 40, top: 405, display: 'flex', gap: 16, alignItems: 'center' }}>
      <Pic n="f_stickman_3.jpg" w={300} h={170} rot={-3} border={GREEN} />
      <Pic n="f_moon_3.jpg" w={150} h={270} pos="50% 60%" rot={3} border={GREEN} />
      <div style={{ position: 'absolute', right: -14, top: -30 }}><Check s={90} /></div>
    </div>
    <div style={{ position: 'absolute', left: 860, top: 318, fontFamily: F.bebas, fontSize: 60, color: INK, background: YEL, padding: '0 20px', transform: 'rotate(-3deg)', boxShadow: '0 8px 20px rgba(0,0,0,.5)' }}>FACELESS AI · 2027</div>
    <Vig s={0.4} /><Grain o={0.04} />
  </AbsoluteFill>
);
