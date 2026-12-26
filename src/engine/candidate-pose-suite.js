export const candidatePoseSuite = [
  {id:"neutral",label:"Neutral / pivot baseline",root:{},joints:{}},
  {id:"elbow-flex",label:"Elbow flex + wrist counter-rotation",root:{},joints:{forearmLeft:-62,handLeft:24,forearmRight:62,handRight:-24}},
  {id:"raised-arms",label:"Shoulder elevation",root:{},joints:{armLeft:-72,armRight:72,forearmLeft:18,forearmRight:-18}},
  {id:"reach-ik",label:"Two-bone hand reach",root:{},ik:{leftHand:{x:88,y:430},rightHand:{x:512,y:430}}},
  {id:"leg-swing",label:"Whole-leg swing (knee articulation unavailable)",root:{},joints:{legLeft:-22,legRight:18}},
  {id:"weight-shift",label:"Torso lean + weight shift",root:{x:10,rotation:3},joints:{torso:-4,legLeft:7,legRight:-5}}
];
export const candidatePoseFrames = candidatePoseSuite.map((pose,index)=>({...pose,from:index*30,to:index*30+29}));
