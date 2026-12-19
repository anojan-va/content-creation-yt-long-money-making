import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { MDP1, P1_END } from './custom/md/P1';

const Root: React.FC = () => (
  <>
    <Composition id="MDP1" component={MDP1} durationInFrames={Math.round(P1_END * 30)} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
