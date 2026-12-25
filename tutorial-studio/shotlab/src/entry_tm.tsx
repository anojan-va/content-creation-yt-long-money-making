import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { TM, TM_END, TMQ, TMQ_N } from './custom/tm/Main';

const Root: React.FC = () => (
  <>
    <Composition id="TM" component={TM} durationInFrames={Math.round(TM_END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="TMQ" component={TMQ} durationInFrames={TMQ_N} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
