import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { WI, WI_END, WIQ, WIQ_N } from './custom/wi/Main';

const Root: React.FC = () => (
  <>
    <Composition id="WI" component={WI} durationInFrames={Math.round(WI_END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="WIQ" component={WIQ} durationInFrames={WIQ_N} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
