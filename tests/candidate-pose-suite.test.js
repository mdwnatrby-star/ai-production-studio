import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {candidatePoseSuite} from "../src/engine/candidate-pose-suite.js";
import {solveTwoBoneIK} from "../src/engine/ik.js";
import {applyCharacterPose} from "../src/engine/svg-rig.js";
globalThis.CSS ??= {escape:value=>value};

for (const character of ["male","female"]) {
  test(character+" candidate pose suite runs through the SVG rig engine",async()=>{
    const rig=JSON.parse(await readFile(new URL("../characters/"+character+"/candidates/rig.json",import.meta.url),"utf8"));
    assert.equal(candidatePoseSuite.length,6);
    for(const pose of candidatePoseSuite) {
      for(const joint of Object.keys(pose.joints||{})) assert.ok(rig.joints[joint],character+": pose "+pose.id+" references missing joint "+joint);
      for(const [name,target] of Object.entries(pose.ik||{})) {
        const chain=rig.ik?.[name];
        assert.ok(chain,character+": missing IK chain "+name);
        const solved=solveTwoBoneIK({
          root:{x:rig.joints[chain.shoulder].pivot[0],y:rig.joints[chain.shoulder].pivot[1]},
          target,length1:chain.length1,length2:chain.length2,
          restAngle1:chain.restAngle1,restAngle2:chain.restAngle2,bendDirection:chain.bendDirection
        });
        assert.ok(Math.hypot(solved.reached.x-target.x,solved.reached.y-target.y)<0.001,character+": IK endpoint must reach "+name);
        assert.equal(solved.clamped,false,character+": QA target must be within authored chain reach");
      }
      const elements=new Map(Object.values(rig.joints).filter(j=>j.target).map(j=>[j.target,{attributes:{},setAttribute(name,value){this.attributes[name]=value;}}]));
      const svg={querySelector(selector){return elements.get(selector.slice(1))??null;}};
      assert.doesNotThrow(()=>applyCharacterPose(svg,rig,{root:pose.root,joints:pose.joints,ik:pose.ik}),character+": engine rejected pose "+pose.id);
      for(const element of elements.values()) {
        const transform=element.attributes.transform;
        assert.ok(typeof transform==="string" && transform.startsWith("translate(") && transform.includes(") rotate("),
          character+": pose "+pose.id+" must produce valid target transforms");
      }
    }
    assert.equal(Object.keys(rig.joints).some(name=>/knee/i.test(name)),false,
      character+": current rig must not claim knee articulation that is not modeled");
  });
}


for (const character of ["male","female"]) {
  test(character+" IK rest calibration matches visible rig pivots",async()=>{
    const rig=JSON.parse(await readFile(new URL("../characters/"+character+"/candidates/rig.json",import.meta.url),"utf8"));
    const pair=(name)=>rig.joints[name].pivot;
    const expected={
      left:{shoulder:"armLeft",elbow:"forearmLeft",wrist:"handLeft"},
      right:{shoulder:"armRight",elbow:"forearmRight",wrist:"handRight"}
    };
    const distance=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
    const angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
    for(const [side,n] of Object.entries(expected)){
      const s=pair(n.shoulder),e=pair(n.elbow),w=pair(n.wrist),chain=rig.ik[side+"Hand"];
      assert.ok(Math.abs(chain.length1-distance(s,e))<0.01,character+" "+side+" upper-arm length must match pivot landmarks");
      assert.ok(Math.abs(chain.length2-distance(e,w))<0.01,character+" "+side+" forearm length must match wrist pivot");
      assert.ok(Math.abs(chain.restAngle1-angle(s,e))<0.01,character+" "+side+" shoulder rest angle must match artwork");
      assert.ok(Math.abs(chain.restAngle2-(angle(e,w)-angle(s,e)))<0.01,character+" "+side+" elbow rest angle must be relative to upper arm");
    }
  });
}
