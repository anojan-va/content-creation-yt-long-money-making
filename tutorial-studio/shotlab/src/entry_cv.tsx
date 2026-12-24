import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { CV, CV_END, CVQ, CVQ_N } from './custom/cv/Main';

const Root: React.FC = () => (
  <>
    <Composition id="CV" component={CV} durationInFrames={Math.round(CV_END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="CVQ" component={CVQ} durationInFrames={CVQ_N} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
