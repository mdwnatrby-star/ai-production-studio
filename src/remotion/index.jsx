import React from "react";
import {Composition,registerRoot} from "remotion";
import {TwoCharacterVideo} from "./TwoCharacterVideo.jsx";
const RemotionRoot=()=> <Composition id="TwoCharacterDemo" component={TwoCharacterVideo} durationInFrames={150} fps={30} width={1080} height={1920}/>;
registerRoot(RemotionRoot);
