import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

for (const character of ["male", "female"]) {
  test(character + " SVG preserves every rig target and pivot", async () => {
    const rig = JSON.parse(await read("../characters/" + character + "/rig/rig.json"));
    const svg = await read("../characters/" + character + "/design/character.svg");
    const ids = new Set([...svg.matchAll(/<g\s+id="([^"]+)"/g)].map((match) => match[1]));

    for (const part of rig.parts) {
      assert.ok(ids.has(part), character + ": missing SVG rig part #" + part);
    }

    for (const [jointName, joint] of Object.entries(rig.joints)) {
      if (!joint.target) continue;
      const escapedTarget = joint.target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const groupPattern = new RegExp(
        '<g\\b(?=[^>]*\\bid="' + escapedTarget + '")(?=[^>]*\\btransform="translate\\(\\s*(-?\\d+(?:\\.\\d+)?)\\s*[, ]\\s*(-?\\d+(?:\\.\\d+)?)\\s*\\)")[^>]*>'
      );
      const group = svg.match(groupPattern);
      assert.ok(group, character + ": #" + joint.target + " must remain a translated SVG group for joint " + jointName);
      assert.equal(Number(group[1]), joint.pivot[0], character + ": " + jointName + " pivot X must match SVG transform");
      assert.equal(Number(group[2]), joint.pivot[1], character + ": " + jointName + " pivot Y must match SVG transform");
    }
  });
}
