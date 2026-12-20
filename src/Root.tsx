import React from 'react';
import {Composition} from 'remotion';
import {Proof} from './episodes/ep001-maths/Proof';
import {EditorialStudy} from './episodes/ep001-maths/EditorialStudy';
import {FPS, PROOF_FRAMES} from './episodes/ep001-maths/timing';
export const Root: React.FC = () => <><Composition id="EP001-Proof" component={Proof} width={1080} height={1920} fps={FPS} durationInFrames={PROOF_FRAMES}/><Composition id="EP001-EditorialStudy" component={EditorialStudy} width={1080} height={1920} fps={FPS} durationInFrames={11*FPS}/></>;
