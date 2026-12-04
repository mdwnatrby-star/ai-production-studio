import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {applyCharacterPose} from "../src/engine/svg-rig.js";

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const readText = async (path) => readFile(new URL(path, import.meta.url), "utf8");

for (const character of ["male","female"]) {
  test(`${character} rig targets and parents resolve`, async () => {
    const rig = await readJson(`../characters/${character}/rig/rig.json`);
    const svg = await readText(`../characters/${character}/design/character.svg`);
    const ids = new Set([...svg.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
    for (const [name, joint] of Object.entries(rig.joints)) {
      if (joint.target) assert.ok(ids.has(joint.target), `missing SVG target ${joint.target} for ${name}`);
      if (joint.parent && joint.parent !== "root") assert.ok(rig.joints[joint.parent], `missing parent ${joint.parent}`);
      if (joint.limits) assert.ok(joint.limits[0] <= joint.limits[1], `invalid limits for ${name}`);
    }
  });
}

test("child pivot and angle inherit the parent rotation", () => {
  globalThis.CSS ||= {escape: (value) => value};
  const transforms = new Map();
  const svg = {querySelector: (selector) => {
    const id = selector.slice(1);
    const element = {setAttribute: (name, value) => transforms.set(id, value)};
    return element;
  }};
  const rig = {joints:{
    root:{target:null,parent:null,pivot:[0,0]},
    torso:{target:"torso",parent:"root",pivot:[10,0],limits:[-180,180]},
    head:{target:"head",parent:"torso",pivot:[10,-10],limits:[-180,180]}
  }};
  applyCharacterPose(svg,rig,{joints:{torso:90,head:0}});
  assert.match(transforms.get("head"),/translate\(20\.000 0\.000\) rotate\(90\.000\)/);
});

test("joint limits are enforced", () => {
  globalThis.CSS ||= {escape: (value) => value};
  let actual="";
  const svg={querySelector:()=>({setAttribute:(_name,value)=>{actual=value;}})};
  const rig={joints:{root:{target:null,parent:null,pivot:[0,0]},arm:{target:"arm",parent:"root",pivot:[5,5],limits:[-30,30]}}};
  applyCharacterPose(svg,rig,{joints:{arm:120}});
  assert.match(actual,/rotate\(30\.000\)/);
});
