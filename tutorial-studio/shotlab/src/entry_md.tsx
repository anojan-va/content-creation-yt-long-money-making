import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { MDP1, P1_END } from './custom/md/P1';
import { MDP2, P2_START, P2_END } from './custom/md/P2';
import { MDP3, P3_START, P3_END } from './custom/md/P3';
import { MDP4, P4_START, P4_END } from './custom/md/P4';
import { ThumbV1F, ThumbV1G, ThumbV1H, ThumbV1I } from './custom/md/ThumbV1';
import { ThumbA, ThumbB, ThumbC, ThumbD, ThumbE } from './custom/md/Thumb';

const Root: React.FC = () => (
  <>
    <Composition id="MDP1" component={MDP1} durationInFrames={Math.round(P1_END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="MDP2" component={MDP2} durationInFrames={Math.round((P2_END - P2_START) * 30)} fps={30} width={1920} height={1080} />
    <Composition id="MDP3" component={MDP3} durationInFrames={Math.round((P3_END - P3_START) * 30)} fps={30} width={1920} height={1080} />
    <Composition id="MDP4" component={MDP4} durationInFrames={Math.round((P4_END - P4_START) * 30)} fps={30} width={1920} height={1080} />
    <Composition id="ThumbA" component={ThumbA} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbB" component={ThumbB} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbC" component={ThumbC} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbD" component={ThumbD} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbE" component={ThumbE} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbV1F" component={ThumbV1F} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbV1G" component={ThumbV1G} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbV1H" component={ThumbV1H} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbV1I" component={ThumbV1I} durationInFrames={1} fps={30} width={1280} height={720} />
  </>
);
registerRoot(Root);
