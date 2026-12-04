const SHAPE_TO_VISEME={A:"MB",B:"MB",C:"EE",D:"AA",E:"OO",F:"OO",G:"FV",H:"AA",X:"REST"};
/** Convert Rhubarb JSON mouth cues (seconds) into deterministic frame-keyed viseme tracks. */
export function rhubarbToVisemeKeys(result,{fps=30,offsetSeconds=0}={}){
 if(!Number.isFinite(fps)||fps<=0)throw new RangeError("fps must be positive");
 if(!Number.isFinite(offsetSeconds))throw new RangeError("offsetSeconds must be finite");
 if(!Array.isArray(result?.mouthCues))throw new TypeError("Rhubarb result must contain mouthCues");
 const keys=result.mouthCues.map((cue,index)=>{
  if(!Number.isFinite(cue.start)||cue.start<0||typeof cue.value!=="string"||!(cue.value in SHAPE_TO_VISEME))throw new TypeError(`Invalid Rhubarb cue at index ${index}`);
  return {frame:Math.max(0,Math.round((cue.start+offsetSeconds)*fps)),value:SHAPE_TO_VISEME[cue.value]};
 }).sort((a,b)=>a.frame-b.frame);
 const compact=[];
 for(const key of keys){if(compact.length&&compact[compact.length-1].frame===key.frame)compact[compact.length-1]=key;else if(compact[compact.length-1]?.value!==key.value)compact.push(key);}
 if(!compact.length||compact[0].frame>0)compact.unshift({frame:0,value:"REST"});
 return compact;
}
