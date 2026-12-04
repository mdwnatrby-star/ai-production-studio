import test from "node:test";
import assert from "node:assert/strict";
import {buildLimbMesh,deformLimb} from "../src/engine/deformable-limb.js";
test("limb mesh is a closed finite SVG path and responds to elbow displacement",()=>{
 const p=[{x:0,y:0},{x:30,y:40},{x:70,y:80}],r=[12,10,8];
 const a=buildLimbMesh(p,r),b=buildLimbMesh([{x:0,y:0},{x:45,y:20},{x:70,y:80}],r);
 assert.match(a,/^M .* Z$/);assert.notEqual(a,b);assert.ok(!/NaN|Infinity/.test(a));
});
test("deformation preserves radii and blends deterministically",()=>{
 const p=[{x:0,y:0},{x:10,y:0}],r=[5,4],target=[{x:0,y:0},{x:20,y:0}];
 assert.deepEqual(deformLimb(p,r,target,.5),{points:[{x:0,y:0},{x:15,y:0}],radii:r});
});
