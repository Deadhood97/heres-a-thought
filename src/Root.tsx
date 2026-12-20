import React from 'react';
import {Composition} from 'remotion';
import {Proof} from './episodes/ep001-maths/Proof';
import {FPS, PROOF_FRAMES} from './episodes/ep001-maths/timing';
export const Root: React.FC = () => <Composition id="EP001-Proof" component={Proof} width={1080} height={1920} fps={FPS} durationInFrames={PROOF_FRAMES}/>;
