import React,{useLayoutEffect,useRef} from "react";
import {AbsoluteFill,interpolate,useCurrentFrame,useVideoConfig} from "remotion";
import {evaluateClip} from "../engine/timeline.js";
import {applyCharacterPose} from "../engine/svg-rig.js";
import {applyFaceState} from "../engine/expressions.js";
import clip from "../../animation/clips/meet-and-wave.json";
import maleRig from "../../characters/male/rig/rig.json";
import femaleRig from "../../characters/female/rig/rig.json";
import {maleSvg,femaleSvg} from "./assets.generated.js";

function Character({markup,rig,pose,style}){
 const ref=useRef(null);
 useLayoutEffect(()=>{const svg=ref.current?.querySelector("svg");if(!svg)return;svg.setAttribute("width","100%");svg.setAttribute("height","100%");svg.setAttribute("preserveAspectRatio","xMidYMax meet");svg.style.display="block";svg.style.overflow="visible";applyCharacterPose(svg,rig,pose);applyFaceState(svg,pose.face||{});},[pose,rig,markup]);
 return <div ref={ref} style={style} dangerouslySetInnerHTML={{__html:markup}} />;
}
export const TwoCharacterVideo=()=>{
 const frame=useCurrentFrame();const {width,height}=useVideoConfig();
 const state=evaluateClip(clip,frame).characters;
 const bob=interpolate(frame,[0,15,30,149],[0,-7,0,0],{extrapolateRight:"clamp"});
 const cameraPush=interpolate(frame,[0,149],[1,1.045],{extrapolateRight:"clamp"});
 const characterStyle={position:"absolute",bottom:height*.105,width:width*.50,height:height*.70,display:"flex",alignItems:"flex-end",justifyContent:"center",transformOrigin:"center bottom"};
 return <AbsoluteFill style={{background:"linear-gradient(180deg,#dbeafe 0%,#f8e7df 66%,#d3dce8 66%,#aebdd0 100%)",overflow:"hidden"}}>
  <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 58%,rgba(255,255,255,.58) 0%,rgba(255,255,255,0) 58%),linear-gradient(110deg,rgba(255,255,255,.16),transparent 42%,rgba(57,83,119,.08))"}}/>
  <div style={{position:"absolute",left:0,right:0,bottom:height*.105,height:3,background:"linear-gradient(90deg,transparent,rgba(71,91,119,.28) 18%,rgba(71,91,119,.28) 82%,transparent)"}}/>
  <div style={{position:"absolute",left:width*.12,right:width*.12,bottom:height*.075,height:height*.035,borderRadius:"50%",background:"radial-gradient(ellipse,rgba(34,48,73,.20),rgba(34,48,73,0) 72%)",filter:"blur(12px)"}}/>
  <div style={{...characterStyle,left:width*.025,transform:`translateY(${bob}px) scale(${cameraPush*1.12})`}}><Character markup={maleSvg} rig={maleRig} pose={state.male||{}} style={{height:"100%",width:"100%"}}/></div>
  <div style={{...characterStyle,right:width*.025,transform:`scale(${cameraPush*1.12})`}}><Character markup={femaleSvg} rig={femaleRig} pose={state.female||{}} style={{height:"100%",width:"100%"}}/></div>
 </AbsoluteFill>;
};
