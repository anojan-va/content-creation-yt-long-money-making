// Thumbnails for the AI micro-dramas video (1280x720), same Night Shift look as the edit.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, F, FontFaces, Grain, Vig } from './ns';

const ClaudeChip: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.3, background: '#F5F1EA', borderRadius: size, padding: `${size * 0.18}px ${size * 0.5}px ${size * 0.18}px ${size * 0.25}px`, boxShadow: '0 10px 30px rgba(0,0,0,.5)' }}>
    <svg width={size} height={size} viewBox="0 0 100 100">
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x="46" y="6" width="8" height="40" rx="4" fill="#D97757" transform={`rotate(${i * 30} 50 50)`} />)}
    </svg>
    <span style={{ fontFamily: F.ui, fontWeight: 700, fontSize: size * 0.85, color: '#1E1B18' }}>Claude</span>
  </div>
);
const EpPhone: React.FC<{ src: string; w: number; rot?: number; glow?: string }> = ({ src, w, rot = 0, glow = C.cyan }) => (
  <div style={{ width: w, height: w * 1.95, borderRadius: w * 0.12, background: '#0A0B0F', padding: w * 0.035, transform: `rotate(${rot}deg)`, boxShadow: `0 0 0 3px #2A2D36, 0 30px 80px rgba(0,0,0,.8), 0 0 90px ${glow}55` }}>
    <div style={{ width: '100%', height: '100%', borderRadius: w * 0.09, overflow: 'hidden' }}>
      <Img src={staticFile(`md/${src}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '30% 45%' }} />
    </div>
  </div>
);

// A: the episode on a phone + "AI DRAMA $0"
export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 80% at 30% 50%, #12304A 0%, #07080C 70%)' }}>
    <FontFaces />
    <div style={{ position: 'absolute', left: 70, top: 40 }}><EpPhone src="ep_s2.jpg" w={330} rot={-6} /></div>
    <div style={{ position: 'absolute', left: 150, top: 425, background: '#10121A', border: `4px solid ${C.cyan}`, borderRadius: 22, padding: '14px 24px', fontFamily: F.ui, fontWeight: 700, fontSize: 40, color: C.bone, transform: 'rotate(-4deg)', boxShadow: '0 20px 50px rgba(0,0,0,.7)' }}>“Don’t open the door.”</div>
    <div style={{ position: 'absolute', right: 60, top: 60 }}><ClaudeChip size={52} /></div>
    <div style={{ position: 'absolute', right: 60, top: 170, textAlign: 'right', lineHeight: 0.82 }}>
      <div style={{ fontFamily: F.bebas, fontSize: 210, color: C.bone, textShadow: '0 8px 30px #000' }}>AI DRAMA</div>
      <div style={{ fontFamily: F.bebas, fontSize: 300, color: C.green, textShadow: `0 0 50px ${C.green}66, 0 8px 30px #000` }}>$0</div>
    </div>
    <div style={{ position: 'absolute', right: 66, bottom: 52, fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: '#000', background: C.amber, padding: '6px 18px', transform: 'rotate(-2deg)' }}>100% FREE TOOLS</div>
    <Vig s={0.6} /><Grain o={0.06} />
  </AbsoluteFill>
);

// B: the door, the text from her own number, "BILLIONS OF VIEWS"
export const ThumbB: React.FC = () => (
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse 60% 80% at 70% 55%, #2A0C16 0%, #07080C 70%)' }}>
    <FontFaces />
    <div style={{ position: 'absolute', left: 50, top: 50, lineHeight: 0.85 }}>
      <div style={{ fontFamily: F.bebas, fontSize: 170, color: C.bone, textShadow: '0 8px 30px #000' }}>BILLIONS</div>
      <div style={{ fontFamily: F.bebas, fontSize: 110, color: C.crimson, textShadow: '0 8px 30px #000' }}>OF VIEWS</div>
    </div>
    <div style={{ position: 'absolute', left: 54, bottom: 70, display: 'flex', alignItems: 'center', gap: 22 }}>
      <ClaudeChip size={50} />
      <div style={{ fontFamily: F.bebas, fontSize: 120, color: C.green, lineHeight: 0.8, textShadow: `0 0 40px ${C.green}55` }}>= $0</div>
    </div>
    <div style={{ position: 'absolute', right: 90, top: 34 }}><EpPhone src="ep_s8.jpg" w={320} rot={5} glow={C.crimson} /></div>
    <div style={{ position: 'absolute', right: 150, top: 350, background: '#10121A', border: `4px solid ${C.crimson}`, borderRadius: 22, padding: '16px 24px', width: 400, transform: 'rotate(3deg)', boxShadow: '0 20px 50px rgba(0,0,0,.7)' }}>
      <div style={{ fontFamily: F.mono, fontSize: 20, color: C.mute }}>MAYA (this phone) · now</div>
      <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 42, color: C.bone, lineHeight: 1.12 }}>Doctor Hale died an hour ago.</div>
    </div>
    <Vig s={0.6} /><Grain o={0.06} />
  </AbsoluteFill>
);

// ── variants with real short-drama art (official ReelShort / DramaBox App Store screenshots, cropped)
const Poster: React.FC<{ src: string; w: number; h: number; rot?: number; style?: React.CSSProperties; border?: string }> = ({ src, w, h, rot = 0, style, border = '#F5F1EA' }) => (
  <div style={{ width: w, height: h, borderRadius: 18, overflow: 'hidden', border: `5px solid ${border}`, transform: `rotate(${rot}deg)`, boxShadow: '0 25px 60px rgba(0,0,0,.75)', ...style }}>
    <Img src={staticFile(`md/${src}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%' }} />
  </div>
);
const Tag: React.FC<{ text: string; bg: string; fg?: string; size?: number; rot?: number; style?: React.CSSProperties }> = ({ text, bg, fg = '#fff', size = 34, rot = -3, style }) => (
  <div style={{ display: 'inline-block', fontFamily: F.bebas, fontSize: size, color: fg, background: bg, padding: `${size * 0.08}px ${size * 0.4}px`, transform: `rotate(${rot}deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.5)', ...style }}>{text}</div>
);

// C: real studio dramas vs my $0 episode
export const ThumbC: React.FC = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(90deg, #2A0712 0%, #07080C 50%, #07243A 100%)' }}>
    <FontFaces />
    <div style={{ position: 'absolute', left: 30, top: 95 }}><Poster src="th_reelshort_ss0.jpg" w={230} h={420} rot={-9} /></div>
    <div style={{ position: 'absolute', left: 330, top: 95 }}><Poster src="th_reelshort_ss1.jpg" w={230} h={420} rot={8} /></div>
    <div style={{ position: 'absolute', left: 150, top: 70 }}><Poster src="th_dramabox_ss4.jpg" w={280} h={460} rot={-1} /></div>
    <div style={{ position: 'absolute', left: 90, top: 30 }}><Tag text="THEIR DRAMAS" bg={C.crimson} size={60} rot={-4} /></div>
    <div style={{ position: 'absolute', left: 560, top: 250, width: 130, height: 130, borderRadius: 65, background: C.bone, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.bebas, fontSize: 74, color: '#000', boxShadow: '0 10px 40px rgba(0,0,0,.7)' }}>VS</div>
    <div style={{ position: 'absolute', left: 760, top: 40 }}><EpPhone src="th_ep_clean.jpg" w={250} rot={4} /></div>
    <div style={{ position: 'absolute', left: 720, top: 30 }}><Tag text="MINE" bg={C.cyan} fg="#000" size={60} rot={-4} /></div>
    <div style={{ position: 'absolute', right: 40, top: 150, textAlign: 'center', lineHeight: 0.8 }}>
      <div style={{ fontFamily: F.bebas, fontSize: 230, color: C.green, textShadow: `0 0 50px ${C.green}66, 0 8px 30px #000` }}>$0</div>
    </div>
    <div style={{ position: 'absolute', right: 45, top: 370 }}><ClaudeChip size={40} /></div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', fontFamily: F.bebas, fontSize: 92, color: C.bone, textShadow: '0 6px 24px #000' }}>MADE WITH <span style={{ color: '#E8A07E' }}>CLAUDE</span></div>
    <Vig s={0.55} /><Grain o={0.05} />
  </AbsoluteFill>
);

// D: wall of real dramas + 6.5B VIEWS (YouTube blog, H1 2026) + Claude = $0
const WALL = ['th_dramabox_ss4.jpg', 'th_reelshort_ss0.jpg', 'th_reelshort_ss1.jpg', 'th_dramabox_ss2.jpg'];
export const ThumbD: React.FC = () => (
  <AbsoluteFill style={{ background: '#07080C' }}>
    <FontFaces />
    <AbsoluteFill style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, padding: 10, transform: 'rotate(-6deg) scale(1.25)', opacity: 0.85 }}>
      {Array.from({ length: 18 }, (_, i) => <Poster key={i} src={WALL[(i * 3 + Math.floor(i / 6)) % 4]} w={150} h={250} border="#111" />)}
    </AbsoluteFill>
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(7,8,12,.96) 0%, rgba(7,8,12,.85) 45%, rgba(7,8,12,.15) 100%)' }} />
    <div style={{ position: 'absolute', left: 60, top: 70, lineHeight: 0.82 }}>
      <div style={{ fontFamily: F.bebas, fontSize: 250, color: C.bone, textShadow: '0 8px 30px #000' }}>6.5B</div>
      <div style={{ fontFamily: F.bebas, fontSize: 130, color: C.crimson, textShadow: '0 8px 30px #000' }}>VIEWS</div>
    </div>
    <div style={{ position: 'absolute', left: 64, bottom: 80, display: 'flex', alignItems: 'center', gap: 22 }}>
      <ClaudeChip size={52} />
      <div style={{ fontFamily: F.bebas, fontSize: 130, color: C.green, lineHeight: 0.8, textShadow: `0 0 40px ${C.green}55, 0 6px 20px #000` }}>= $0</div>
    </div>
    <div style={{ position: 'absolute', right: 70, top: 60 }}><EpPhone src="th_ep_clean.jpg" w={300} rot={5} /></div>
    <Vig s={0.5} /><Grain o={0.05} />
  </AbsoluteFill>
);

// E: one big real drama face + the promise
export const ThumbE: React.FC = () => (
  <AbsoluteFill style={{ background: '#07080C' }}>
    <FontFaces />
    <div style={{ position: 'absolute', left: 0, top: 0, width: 640, height: 720, overflow: 'hidden' }}>
      <Img src={staticFile('md/th_reelshort_ss1.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(7,8,12,0) 55%, #07080C 100%)' }} />
    </div>
    <div style={{ position: 'absolute', left: 40, bottom: 40 }}><Tag text="SHORT DRAMAS" bg={C.crimson} size={56} rot={-3} /></div>
    <div style={{ position: 'absolute', right: 50, top: 50, textAlign: 'right', lineHeight: 0.84 }}>
      <div style={{ fontFamily: F.bebas, fontSize: 150, color: C.bone, textShadow: '0 8px 30px #000' }}>MAKE ONE</div>
      <div style={{ fontFamily: F.bebas, fontSize: 150, color: C.bone, textShadow: '0 8px 30px #000' }}>FOR <span style={{ color: C.green, textShadow: `0 0 50px ${C.green}66` }}>$0</span></div>
    </div>
    <div style={{ position: 'absolute', right: 300, top: 370 }}><ClaudeChip size={50} /></div>
    <div style={{ position: 'absolute', right: 50, top: 330 }}><EpPhone src="th_ep_clean.jpg" w={190} rot={6} /></div>
    <Vig s={0.5} /><Grain o={0.05} />
  </AbsoluteFill>
);
