import test from "node:test";
import assert from "node:assert/strict";
import {createFootPlantState,updateFootPlant,worldToLocal} from "../src/engine/foot-planting.js";
test("planted foot remains fixed while body moves and releases cleanly",()=>{
 const s=createFootPlantState();assert.deepEqual(updateFootPlant(s,{plant:true,footWorld:{x:10,y:20}}),{x:10,y:20});
 assert.deepEqual(updateFootPlant(s,{plant:true,footWorld:{x:30,y:40}}),{x:10,y:20});
 assert.deepEqual(updateFootPlant(s,{plant:false,footWorld:{x:30,y:40}}),{x:30,y:40});
});
test("world-to-local accounts for root translation and rotation",()=>{
 const p=worldToLocal({x:10,y:0},{x:10,y:0,rotation:90});assert.ok(Math.abs(p.x)<1e-9&&Math.abs(p.y)<1e-9);
});
