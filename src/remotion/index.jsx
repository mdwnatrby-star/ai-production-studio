import React from "react";
import {Composition,registerRoot} from "remotion";
import {TwoCharacterVideo} from "./TwoCharacterVideo.jsx";
import {CandidateArtworkReview} from "./CandidateArtworkReview.jsx";
import {CandidatePoseReview} from "./CandidatePoseReview.jsx";
const RemotionRoot=()=> <>
  <Composition id="TwoCharacterDemo" component={TwoCharacterVideo} durationInFrames={150} fps={30} width={1080} height={1920}/>
  <Composition id="CandidateArtworkReview" component={CandidateArtworkReview} durationInFrames={1} fps={1} width={1080} height={1920}/>
  <Composition id="CandidatePoseReview" component={CandidatePoseReview} durationInFrames={180} fps={30} width={1600} height={1000}/>
</>;
registerRoot(RemotionRoot);
