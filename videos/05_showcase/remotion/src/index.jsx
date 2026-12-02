import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Showcase} from './Showcase.jsx';
registerRoot(() => <Composition id="DoomShowcase" component={Showcase} width={1920} height={1080} fps={24} durationInFrames={Math.round(162.4*24)} />);
