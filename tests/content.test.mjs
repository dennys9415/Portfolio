import { test } from "node:test";
import assert from "node:assert/strict";
import * as content from "../lib/content.js";

const { person, certifications, products, experience, highlights } = content;

test("hero states the title and contract availability", () => {
  assert.equal(person.status, "Available for contract work");
  assert.equal(person.title, "DevOps · Cloud & Security Engineer (DevSecOps)");
});

test("seven certifications", () => {
  assert.equal(certifications.length, 7);
});

test("products are the company site's four, linked to its project pages", () => {
  assert.deepEqual(products.map((p) => p.slug), ["orbit", "signalix", "sinapsis", "graphnova"]);
  for (const p of products) assert.ok(p.href.startsWith("https://www.thesingularitybox.com/projects/"), p.href);
});

test("experience starts with Singularity Box and names Kaplan under LCube", () => {
  assert.equal(experience[0].org, "Singularity Box");
  const lcube = experience.find((e) => e.org === "LCube Studios");
  assert.ok(lcube.clients.map((c) => c.name).includes("Kaplan"));
});

test("highlights use the company site's numbers", () => {
  const values = highlights.map((h) => h.value);
  assert.ok(values.includes("40%"));
  assert.ok(values.includes("99.9%"));
  assert.ok(!values.includes("30%"));
});

test("no phone, dates, home locations or CV mentions anywhere", () => {
  const all = JSON.stringify(content);
  assert.doesNotMatch(all, /\+1 ?\(?\d{3}/, "phone number");
  assert.doesNotMatch(all, /\b(19|20)\d{2}\s*[–-]\s*(present|\d{4})/i, "date range");
  assert.doesNotMatch(all, /Queens|Manhattan|Guayaquil/, "location");
  assert.doesNotMatch(all, /resume|curriculum|\bCV\b/i, "CV mention");
});
