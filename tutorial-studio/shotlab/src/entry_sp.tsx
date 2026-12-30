import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { SP, SP_END, SPQ, SPQ_N } from './custom/sp/Main';

const Root: React.FC = () => (
  <>
    <Composition id="SP" component={SP} durationInFrames={Math.round(SP_END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="SPQ" component={SPQ} durationInFrames={SPQ_N} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
