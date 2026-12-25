import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { FN, FN_END, FNQ, FNQ_N } from './custom/fn/Main';

const Root: React.FC = () => (
  <>
    <Composition id="FN" component={FN} durationInFrames={Math.round(FN_END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="FNQ" component={FNQ} durationInFrames={FNQ_N} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
