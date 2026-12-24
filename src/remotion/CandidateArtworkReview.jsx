import React from "react";
import {AbsoluteFill,registerRoot,Composition} from "remotion";
import {maleCandidateSvg,femaleCandidateSvg} from "./candidate-assets.generated.js";

function Candidate({markup,label}) {
  return <div style={{position:"absolute",top:90,bottom:110,width:"46%",left:label==="MALE CANDIDATE"?"2%":"52%",display:"flex",alignItems:"center",justifyContent:"center"}}>
    <div style={{position:"absolute",top:-52,left:0,right:0,textAlign:"center",fontFamily:"Arial,sans-serif",fontSize:28,fontWeight:700,color:"#24344b",letterSpacing:2}}>{label}</div>
    <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center"}} dangerouslySetInnerHTML={{__html:markup.replace("<svg ","<svg width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" ")}}/>
  </div>;
}
export const CandidateArtworkReview=()=> <AbsoluteFill style={{background:"#edf0f4"}}>
  <AbsoluteFill style={{background:"linear-gradient(180deg,#f8fafc 0%,#edf0f4 100%)"}}/>
  <Candidate markup={maleCandidateSvg} label="MALE CANDIDATE"/>
  <Candidate markup={femaleCandidateSvg} label="FEMALE CANDIDATE"/>
  <div style={{position:"absolute",bottom:28,left:0,right:0,textAlign:"center",fontFamily:"Arial,sans-serif",fontSize:18,color:"#64748b"}}>Neutral candidate artwork • source SVGs • no production rig deformation applied</div>
</AbsoluteFill>;
const Root=()=> <><Composition id="TwoCharacterDemo" component={CandidateArtworkReview} durationInFrames={1} fps={1} width={1080} height={1920}/><Composition id="CandidateArtworkReview" component={CandidateArtworkReview} durationInFrames={1} fps={1} width={1080} height={1920}/></>;
registerRoot(Root);
