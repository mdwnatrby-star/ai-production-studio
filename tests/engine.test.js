import test from "node:test";
import assert from "node:assert/strict";
import {ease, sampleTrack, evaluateClip} from "../src/engine/timeline.js";

test("linear interpolation returns the midpoint",()=> {
  assert.equal(sampleTrack([{frame:0,value:0},{frame:10,value:20}],5),10);
});
test("easeInOut is symmetric",()=> {
  assert.equal(ease(0.5,"easeInOut"),0.5);
  assert.equal(ease(0,"easeInOut"),0);
  assert.equal(ease(1,"easeInOut"),1);
});
test("sampling clamps before and after the key range",()=> {
  const keys=[{frame:10,value:3},{frame:20,value:9}];
  assert.equal(sampleTrack(keys,0),3);
  assert.equal(sampleTrack(keys,30),9);
});
test("clip evaluation groups tracks by character and joint",()=> {
  const clip={durationInFrames:11,tracks:[{target:"male.head",property:"rotation",keys:[{frame:0,value:0},{frame:10,value:20}]},{target:"female.root",property:"y",keys:[{frame:0,value:8}]}]};
  const result=evaluateClip(clip,5);
  assert.equal(result.characters.male.joints.head.rotation,10);
  assert.equal(result.characters.female.root.y,8);
});
test("non-looping clips clamp the requested frame",()=> {
  const clip={durationInFrames:8,tracks:[{target:"male.head",property:"rotation",keys:[{frame:0,value:2},{frame:7,value:9}]}]};
  assert.equal(evaluateClip(clip,100).frame,7);
});
test("looping clips wrap to frame zero",()=> {
  const clip={durationInFrames:8,loop:true,tracks:[]};
  assert.equal(evaluateClip(clip,8).frame,0);
});
