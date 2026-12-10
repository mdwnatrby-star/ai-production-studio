import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

const readText = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("male neutral expression uses open, readable eye artwork", async () => {
  const svg = await readText("../characters/male/design/character.svg");
  const expression = JSON.parse(await readText("../characters/male/expressions/neutral.json"));
  const faceStart = svg.indexOf('<g id="face-eyes">');
  assert.notEqual(faceStart, -1, "male SVG must expose the face-eyes group");
  const neutralGroup = svg.slice(faceStart).match(/<g data-expression="neutral">([\s\S]*?)<\/g>/)?.[1];
  assert.ok(neutralGroup, "male neutral eye group must exist");
  assert.match(neutralGroup, /<ellipse[^>]+fill="#fff"/, "neutral eyes must include visible sclera, not only closed arcs");
  assert.match(neutralGroup, /fill="#607f91"/, "neutral eyes must include irises");
  assert.equal(expression.eyes, "open-alert", "neutral metadata must agree with the open-eye artwork");
});
