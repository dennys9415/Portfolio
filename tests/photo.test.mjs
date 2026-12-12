import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { person } from "../lib/content.js";

test("hero photo file exists under public/", () => {
  assert.ok(existsSync(new URL(`../public${person.photo.src}`, import.meta.url)), person.photo.src);
});

test("portrait is an RGBA PNG no wider than 900px", () => {
  const buf = readFileSync(new URL("../public/photo/dennys-transparent.png", import.meta.url));
  assert.equal(buf.toString("ascii", 12, 16), "IHDR");
  assert.ok(buf.readUInt32BE(16) <= 900, `width ${buf.readUInt32BE(16)}`);
  assert.equal(buf[25], 6, "colour type 6 = RGBA");
});
