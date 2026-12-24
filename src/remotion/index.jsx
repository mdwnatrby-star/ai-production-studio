import React from "react";
import {Composition,registerRoot} from "remotion";
import {TwoCharacterVideo} from "./TwoCharacterVideo.jsx";
import {CandidateArtworkReview} from "./CandidateArtworkReview.jsx";
const RemotionRoot=()=> <>
  <Composition id="TwoCharacterDemo" component={TwoCharacterVideo} durationInFrames={150} fps={30} width={1080} height={1920}/>
  <Composition id="CandidateArtworkReview" component={CandidateArtworkReview} durationInFrames={1} fps={1} width={1080} height={1920}/>
</>;
registerRoot(RemotionRoot);
