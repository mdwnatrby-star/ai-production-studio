import React,{useLayoutEffect,useRef} from "react";
import {AbsoluteFill,useCurrentFrame} from "remotion";
import {applyCharacterPose} from "../engine/svg-rig.js";
import {candidatePoseFrames} from "../engine/candidate-pose-suite.js";
import maleRig from "../../characters/male/candidates/rig.json";
import femaleRig from "../../characters/female/candidates/rig.json";
import {maleCandidateSvg,femaleCandidateSvg} from "./candidate-assets.generated.js";

function RiggedCandidate({markup,rig,pose,left,label}) {
  const ref=useRef(null);
  useLayoutEffect(()=>{
    const host=ref.current;
    if(!host)return;
    const doc=new DOMParser().parseFromString(markup,"image/svg+xml");
    const svg=doc.documentElement;
    svg.setAttribute("width","100%");
    svg.setAttribute("height","100%");
    svg.setAttribute("preserveAspectRatio","xMidYMax meet");
    applyCharacterPose(svg,rig,pose);
    host.replaceChildren(document.importNode(svg,true));
  },[markup,rig,pose]);
  return <div style={{position:"absolute",top:150,bottom:150,width:"44%",left:left?"3%":"53%",display:"flex",alignItems:"center",justifyContent:"center"}}>
    <div style={{position:"absolute",top:-65,left:0,right:0,textAlign:"center",font:"700 23px Arial",color:"#24344b"}}>{label}</div>
    <div ref={ref} style={{width:"100%",height:"100%"}}/>
  </div>;
}
export const CandidatePoseReview=()=>{
  const frame=useCurrentFrame();
  const index=Math.min(candidatePoseFrames.length-1,Math.floor(frame/30));
  const pose=candidatePoseFrames[index];
  const poseData={root:pose.root,joints:pose.joints,ik:pose.ik};
  return <AbsoluteFill style={{background:"#edf0f4",fontFamily:"Arial,sans-serif"}}>
    <div style={{position:"absolute",top:45,left:0,right:0,textAlign:"center",fontSize:27,fontWeight:700,color:"#24344b"}}>{pose.label}</div>
    <RiggedCandidate markup={maleCandidateSvg} rig={maleRig} pose={poseData} left label="MALE • CANDIDATE RIG"/>
    <RiggedCandidate markup={femaleCandidateSvg} rig={femaleRig} pose={poseData} left={false} label="FEMALE • CANDIDATE RIG"/>
    <div style={{position:"absolute",bottom:45,left:"5%",right:"5%",textAlign:"center",fontSize:16,color:"#7b4050"}}>
      Knee flexion is intentionally not simulated: current rigs have one rigid target per whole leg and no knee joint.
    </div>
  </AbsoluteFill>;
};
