import React from 'react';
import {Composition} from 'remotion';
import {Showcase, TOTAL_FRAMES, FPS} from './Showcase';

export const Root: React.FC = () => (
  <Composition id="Showcase" component={Showcase} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
);
