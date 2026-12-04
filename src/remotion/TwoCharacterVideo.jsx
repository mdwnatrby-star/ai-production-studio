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
 const characterStyle={position:"absolute",bottom:height*.13,width:width*.43,height:height*.63,display:"flex",alignItems:"flex-end",justifyContent:"center"};
 return <AbsoluteFill style={{background:"linear-gradient(180deg,#dbeafe 0%,#f8e7df 72%,#cbd5e1 72%,#b8c4d4 100%)",overflow:"hidden"}}>
  <div style={{position:"absolute",left:0,right:0,bottom:height*.13,height:8,background:"#64748b",opacity:.18}}/>
  <div style={{...characterStyle,left:width*.06,transform:`translateY(${bob}px)`}}><Character markup={maleSvg} rig={maleRig} pose={state.male||{}} style={{height:"100%",width:"100%"}}/></div>
  <div style={{...characterStyle,right:width*.06}}><Character markup={femaleSvg} rig={femaleRig} pose={state.female||{}} style={{height:"100%",width:"100%"}}/></div>
 </AbsoluteFill>;
};
