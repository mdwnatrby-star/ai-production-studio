import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {candidatePoseSuite} from "../src/engine/candidate-pose-suite.js";
import {solveTwoBoneIK} from "../src/engine/ik.js";
import {applyCharacterPose} from "../src/engine/svg-rig.js";
globalThis.CSS ??= {escape:value=>value};

for (const character of ["male","female"]) {
  test(character+" candidate pose suite only addresses joints present in its rig",async()=>{
    const rig=JSON.parse(await readFile(new URL("../characters/"+character+"/candidates/rig.json",import.meta.url),"utf8"));
    assert.equal(candidatePoseSuite.length,6);
    for(const pose of candidatePoseSuite) {
      for(const joint of Object.keys(pose.joints||{})) assert.ok(rig.joints[joint],character+": pose "+pose.id+" references missing joint "+joint);
      for(const [name,target] of Object.entries(pose.ik||{})) {
        const chain=rig.ik?.[name];
        assert.ok(chain,character+": missing IK chain "+name);
        assert.ok(Number.isFinite(target.x)&&Number.isFinite(target.y));
        const solved=solveTwoBoneIK({
          root:{x:rig.joints[chain.shoulder].pivot[0],y:rig.joints[chain.shoulder].pivot[1]},
          target,length1:chain.length1,length2:chain.length2,
          restAngle1:chain.restAngle1,restAngle2:chain.restAngle2,bendDirection:chain.bendDirection
        });
        assert.ok(Math.hypot(solved.reached.x-target.x,solved.reached.y-target.y)<0.001,character+": IK endpoint must reach "+name);
        assert.equal(solved.clamped,false,character+": QA target must be within the authored chain reach");
      }
    }
    for(const pose of candidatePoseSuite) {
      const elements=new Map(Object.values(rig.joints).filter(j=>j.target).map(j=>[j.target,{attributes:{},setAttribute(name,value){this.attributes[name]=value;}}]));
      const svg={querySelector(selector){return elements.get(selector.slice(1))??null;}};
      assert.doesNotThrow(()=>applyCharacterPose(svg,rig,{root:pose.root,joints:pose.joints,ik:pose.ik}),character+": engine rejected pose "+pose.id);
      for(const element of elements.values()) assert.match(element.attributes.transform,/^translate\\(.+\\) rotate\\(/,character+": pose "+pose.id+" must produce valid target transforms");
    }
    assert.equal(Object.keys(rig.joints).some(name=>/knee/i.test(name)),false,
      character+": current rig must not claim knee articulation that is not modeled");
  });
}
