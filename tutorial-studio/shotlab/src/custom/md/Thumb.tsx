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
