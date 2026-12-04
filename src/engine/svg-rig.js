import {solveTwoBoneIK} from "./ik.js";
function rotatePoint(point,pivot,degrees){const r=degrees*Math.PI/180,c=Math.cos(r),s=Math.sin(r),x=point[0]-pivot[0],y=point[1]-pivot[1];return[pivot[0]+x*c-y*s,pivot[1]+x*s+y*c];}
function rootPoint(point,root,rootPivot){const p=rotatePoint(point,rootPivot,Number(root.rotation||0));return[p[0]+Number(root.x||0),p[1]+Number(root.y||0)];}
export function applyCharacterPose(svg,rig,pose={}){
 if(!svg||!rig?.joints)throw new TypeError("An SVG root and a rig with joints are required");
 const root=pose.root||{},angles={...(pose.joints||{})},rootPivot=rig.joints.root?.pivot||[0,0],cache=new Map();
 const worldInfo=(name)=>{
  if(cache.has(name))return cache.get(name);
  const joint=rig.joints[name];if(!joint)throw new Error(`Unknown rig joint: ${name}`);
  const angleValue=angles[name]&&typeof angles[name]==="object"?(angles[name].rotation??0):(angles[name]??0);
  const requested=Number(angleValue),[min,max]=joint.limits||[-180,180],localAngle=Math.max(min,Math.min(max,requested));
  if(!Number.isFinite(localAngle))throw new TypeError(`Joint ${name} rotation must be a finite number`);
  let pivot=rootPoint(joint.pivot||rootPivot,root,rootPivot),worldAngle=Number(root.rotation||0);
  if(joint.parent&&joint.parent!=="root"){
   const chain=[];let parentName=joint.parent;
   while(parentName&&parentName!=="root"){const parent=rig.joints[parentName];if(!parent)throw new Error(`Unknown parent joint: ${parentName}`);chain.unshift(parentName);parentName=parent.parent;}
   for(const ancestorName of chain){const ancestor=worldInfo(ancestorName);pivot=rotatePoint(pivot,ancestor.pivot,ancestor.localAngle);worldAngle+=ancestor.localAngle;}
  }
  const info={pivot,localAngle,worldAngle:worldAngle+localAngle};cache.set(name,info);return info;
 };
 for(const [targetName,target] of Object.entries(pose.ik||{})){
  const config=rig.ik?.[targetName];if(!config)throw new Error(`Rig has no IK chain named ${targetName}`);
  const shoulder=worldInfo(config.shoulder).pivot;
  const solved=solveTwoBoneIK({root:{x:shoulder[0],y:shoulder[1]},target:{x:Number(target.x),y:Number(target.y)},length1:config.length1,length2:config.length2,restAngle1:config.restAngle1,restAngle2:config.restAngle2,bendDirection:config.bendDirection});
  angles[config.shoulder]=solved.shoulder;angles[config.elbow]=solved.elbow;
 }
 cache.clear();
 for(const [name,joint] of Object.entries(rig.joints)){
  if(!joint.target)continue;
  const element=svg.querySelector(`#${CSS.escape(joint.target)}`);if(!element)throw new Error(`SVG is missing rig target #${joint.target}`);
  const info=worldInfo(name),fmt=v=>Math.abs(v)<.0005?"0.000":v.toFixed(3);
  element.setAttribute("transform",`translate(${fmt(info.pivot[0])} ${fmt(info.pivot[1])}) rotate(${fmt(info.worldAngle)})`);
 }
 return svg;
}
