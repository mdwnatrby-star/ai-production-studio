import {sampleSpringAtFrame} from "./spring.js";
/** Deterministic keyframe sampler. The same clip + frame always returns the same pose. */
export function ease(progress,name="linear"){
 const t=Math.max(0,Math.min(1,progress));
 if(name==="easeIn")return t*t;
 if(name==="easeOut")return 1-(1-t)*(1-t);
 if(name==="easeInOut")return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
 if(name==="smooth")return t*t*(3-2*t);
 return t;
}
export function sampleTrack(keys,frame){
 if(!Array.isArray(keys)||keys.length===0)return 0;
 const ordered=[...keys].sort((a,b)=>a.frame-b.frame);
 if(frame<=ordered[0].frame)return ordered[0].value;
 const last=ordered[ordered.length-1];if(frame>=last.frame)return last.value;
 for(let i=0;i<ordered.length-1;i++){const a=ordered[i],b=ordered[i+1];if(frame>=a.frame&&frame<=b.frame){const p=ease((frame-a.frame)/(b.frame-a.frame),b.easing||a.easing||"linear");return a.value+(b.value-a.value)*p;}}
 return last.value;
}
export function sampleDiscreteTrack(keys,frame){
 if(!Array.isArray(keys)||keys.length===0)return null;
 const ordered=[...keys].sort((a,b)=>a.frame-b.frame);let value=ordered[0].value;
 for(const key of ordered){if(key.frame>frame)break;value=key.value;}return value;
}
export function evaluateClip(clip,requestedFrame){
 if(!clip||!Array.isArray(clip.tracks))throw new TypeError("Clip must contain a tracks array");
 const duration=Number(clip.durationInFrames);if(!Number.isInteger(duration)||duration<1)throw new RangeError("durationInFrames must be a positive integer");
 const frame=clip.loop?((requestedFrame%duration)+duration)%duration:Math.max(0,Math.min(duration-1,requestedFrame));
 const result={};
 for(const track of clip.tracks){
  const parts=String(track.target).split(".");const character=parts[0],kind=parts[1],joint=parts.slice(2).join(".");
  if(!character||!kind||!track.property)throw new Error(`Invalid track target: ${track.target}`);
  result[character]||={root:{},joints:{},ik:{},face:{}};
  let bucket;
  if(kind==="root")bucket=result[character].root;
  else if(kind==="ik"){if(!joint)throw new Error("IK track needs a named target");bucket=result[character].ik[joint]||=( {} );}
  else if(kind==="face")bucket=result[character].face;
  else bucket=result[character].joints[kind]||=( {});
  const discrete=track.property==="expression"||track.property==="viseme";
  bucket[track.property]=discrete?sampleDiscreteTrack(track.keys,frame):sampleTrack(track.keys,frame);
 }
 for(const spring of clip.springs||[]){
  const [character,joint]=spring.target.split(".");
  const [driverCharacter,driverJoint]=spring.driver.split(".");
  const driverTrack=clip.tracks.find(t=>t.target===`${driverCharacter}.${driverJoint}`&&t.property===spring.driverProperty);
  if(!driverTrack)throw new Error(`Missing spring driver track: ${spring.driver}`);
  result[character]||={root:{},joints:{},ik:{},face:{}};
  const value=sampleSpringAtFrame({frame,fps:clip.fps,initial:spring.initial??0,velocity:spring.velocity??0,stiffness:spring.stiffness??110,damping:spring.damping??15,driver:(f)=>sampleTrack(driverTrack.keys,f)*(spring.gain??1)+(spring.offset??0)});
  result[character].joints[joint]||={};result[character].joints[joint][spring.property]=value;
 }
 return {frame,characters:result};
}
