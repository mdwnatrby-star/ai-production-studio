import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {evaluateClip} from "../src/engine/timeline.js";

test("the two-character clip evaluates IK, expressions, visemes and secondary motion",async()=>{
 const clip=JSON.parse(await readFile(new URL("../animation/clips/meet-and-wave.json",import.meta.url),"utf8"));
 const state=evaluateClip(clip,60).characters;
 assert.equal(state.male.face.expression,"happy");
 assert.equal(state.male.face.viseme,"FV");
 assert.ok(Number.isFinite(state.male.ik.rightHand.x));
 assert.ok(Number.isFinite(state.male.ik.rightHand.y));
 assert.ok(Number.isFinite(state.female.joints.ponytail.rotation));
});
test("the same frame produces identical complete character state",async()=>{
 const clip=JSON.parse(await readFile(new URL("../animation/clips/meet-and-wave.json",import.meta.url),"utf8"));
 assert.deepEqual(evaluateClip(clip,84),evaluateClip(clip,84));
});
