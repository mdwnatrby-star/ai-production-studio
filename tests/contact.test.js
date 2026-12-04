import test from "node:test";
import assert from "node:assert/strict";
import {resolveCircleContact,constrainTargetToReach} from "../src/engine/contact.js";
test("overlapping proxies separate symmetrically without changing midpoint",()=>{
 const r=resolveCircleContact({x:0,y:0,radius:5},{x:6,y:0,radius:5});
 assert.equal(r.colliding,true);assert.ok(Math.abs((r.a.x+r.b.x)/2-3)<1e-9);assert.ok(r.b.x-r.a.x>=10);
});
test("reach constraint clamps distant interaction target",()=>{
 assert.deepEqual(constrainTargetToReach({x:20,y:0},{x:0,y:0},10),{x:10,y:0,clamped:true});
});
