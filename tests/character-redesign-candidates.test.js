import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (p) => readFile(new URL(p, import.meta.url), "utf8");

for (const character of ["male", "female"]) {
  test(character + " redesign candidate has a coordinate-matched, pivot-preserving rig", async () => {
    const rig = JSON.parse(await read("../characters/" + character + "/candidates/rig.json"));
    const svg = await read("../characters/" + character + "/candidates/character-redesign-v1.svg");
    const viewBox = svg.match(/viewBox="0 0 ([0-9.]+) ([0-9.]+)"/);
    assert.ok(viewBox, character + ": numeric viewBox required");
    assert.equal(Number(viewBox[1]), rig.coordinateSpace.width, character + ": width mismatch");
    assert.equal(Number(viewBox[2]), rig.coordinateSpace.height, character + ": height mismatch");

    const tags = [...svg.matchAll(/<g\b[^>]*\bid="([^"]+)"[^>]*>/g)];
    const byId = new Map(tags.map(m => [m[1], m[0]]));
    for (const part of rig.parts) assert.ok(byId.has(part), character + ": missing part #" + part);

    for (const side of ["left", "right"]) {
      const target = "hand-" + side;
      assert.ok(byId.has(target), character + ": each hand must be independently addressable");
      const jointName = side === "left" ? "handLeft" : "handRight";
      const expectedParent = side === "left" ? "forearmLeft" : "forearmRight";
      assert.equal(rig.joints[jointName]?.target, target, character + ": wrist joint target mismatch");
      assert.equal(rig.joints[jointName]?.parent, expectedParent, character + ": wrist must follow its forearm");
      assert.ok(byId.get(target).startsWith(`<g id="${target}"`), character + ": hand needs its own transform group");
      assert.match(byId.get(target), character === "male" ? /fill="url\(#skin\)"/ : /fill="url\(#s\)"/, character + ": hand skin fill must survive target separation");
    }

    if (character === "female") {
      assert.match(byId.get("head"), /transform="translate\(300 252\) scale\(0\.72\)"/,
        "female head must retain readable scale and overlap the neck zone");
      assert.match(byId.get("ponytail"), /transform="translate\(365 175\)"/,
        "female ponytail must be repositioned to attach behind the head");
    }

    for (const [name, joint] of Object.entries(rig.joints)) {
      if (!joint.target) continue;
      const tag = byId.get(joint.target);
      assert.ok(tag, character + ": missing target " + joint.target);
      const transform = tag.match(/transform="translate\(\s*(-?[0-9.]+)\s+(-?[0-9.]+)\s*\)(?:\s+scale\([^"]+\))?"/);
      assert.ok(transform, character + ": missing pivot translation for " + name);
      assert.equal(Number(transform[1]), joint.pivot[0], character + ": pivot X mismatch for " + name);
      assert.equal(Number(transform[2]), joint.pivot[1], character + ": pivot Y mismatch for " + name);

      if (rig.candidateCoordinateMode === "absolute") {
        const index = svg.indexOf(tag) + tag.length;
        const inner = svg.slice(index).match(/^\s*<g\b[^>]*\btransform="translate\(\s*(-?[0-9.]+)\s+(-?[0-9.]+)\s*\)"[^>]*>/);
        assert.ok(inner, character + ": absolute artwork needs inverse pivot compensation for " + name);
        assert.equal(Number(inner[1]), -joint.pivot[0], character + ": inverse pivot X mismatch for " + name);
        assert.equal(Number(inner[2]), -joint.pivot[1], character + ": inverse pivot Y mismatch for " + name);
      }
    }
  });
}

test("female candidate upper arms include pivot-local shoulder overlap caps", async () => {
  const svg = await read("../characters/female/candidates/character-redesign-v1.svg");
  assert.match(svg, /<g id="arm-left-upper"[^>]*>[\\s\\S]*?<path id="arm-left-shoulder-cap" d="M0 0Q-35 -13/);
  assert.match(svg, /<g id="arm-right-upper"[^>]*>[\\s\\S]*?<path id="arm-right-shoulder-cap" d="M0 0Q35 -13/);
  assert.match(svg, /id="arm-left-shoulder-cap"[^>]*fill="url\\(#c\\)"/);
  assert.match(svg, /id="arm-right-shoulder-cap"[^>]*fill="url\\(#c\\)"/);
});
