import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = p => readFile(new URL(p, import.meta.url), "utf8");
for (const character of ["male", "female"]) test(character + " candidate keeps rig IDs and pivots", async () => {
 const rig = JSON.parse(await read("../characters/" + character + "/rig/rig.json"));
 const svg = await read("../characters/" + character + "/candidates/character-redesign-v1.svg");
 for (const part of rig.parts) assert.match(svg, new RegExp('<g id="' + part + '"'));
 for (const joint of Object.values(rig.joints)) if (joint.target) {
  const block = svg.split('<g id="' + joint.target + '"')[1]?.split(">")[0] || "";
  assert.ok(block.includes('transform="translate('), joint.target + " transform missing");
  const nums = block.match(/translate\(([-\d.]+)\s+([-\d.]+)\)/);
  assert.ok(nums, joint.target + " pivot missing");
  assert.equal(Number(nums[1]), joint.pivot[0]);
  assert.equal(Number(nums[2]), joint.pivot[1]);
 }
});