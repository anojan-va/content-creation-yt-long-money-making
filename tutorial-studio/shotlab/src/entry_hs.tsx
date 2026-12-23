import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { HS, HS_END, HSQ, HSQ_N } from './custom/hs/Main';

const Root: React.FC = () => (
  <>
    <Composition id="HS" component={HS} durationInFrames={Math.round(HS_END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="HSQ" component={HSQ} durationInFrames={HSQ_N} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
