import test from "node:test";import assert from "node:assert/strict";import {sampleSpringAtFrame} from "../src/engine/spring.js";
test("spring output is deterministic for the same frame",()=>{const args={frame:45,fps:30,initial:0,stiffness:100,damping:14,driver:f=>f<10?0:20};assert.equal(sampleSpringAtFrame(args),sampleSpringAtFrame(args));});
test("spring follows a constant target and settles",()=>{const v=sampleSpringAtFrame({frame:300,fps:30,initial:0,stiffness:100,damping:16,driver:()=>12});assert.ok(Math.abs(v-12)<.05);});
