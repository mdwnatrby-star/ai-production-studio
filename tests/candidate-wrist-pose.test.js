import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {applyCharacterPose} from "../src/engine/svg-rig.js";

globalThis.CSS ??= {escape: value => value};

for (const character of ["male", "female"]) {
  test(character + " candidate wrist follows its forearm and accepts independent rotation", async () => {
    const rig = JSON.parse(await readFile(new URL("../characters/" + character + "/candidates/rig.json", import.meta.url), "utf8"));
    const elements = new Map(Object.values(rig.joints).filter(j => j.target).map(j => [j.target, {
      attributes: {},
      setAttribute(name, value) { this.attributes[name] = value; }
    }]));
    const svg = {querySelector(selector) { return elements.get(selector.slice(1)) ?? null; }};
    applyCharacterPose(svg, rig, {joints: {armLeft: 0, forearmLeft: 18, handLeft: 25}});
    const wristTransform = elements.get("hand-left").attributes.transform;
    assert.match(wristTransform, /rotate\(43\.000\)/,
      "wrist world rotation must include upper arm, forearm and independent wrist rotation");
    assert.match(wristTransform, /translate\(/, "wrist transform must retain its authored pivot");
  });
}
