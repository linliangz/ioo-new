import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  FAMILIES,
  FAMILY_IDS,
  FEATURED_CODE,
  HERO_IMAGE,
  NOT_SURE_MODEL,
  PLATFORMS,
  featuredPlatform,
  quoteModelOptions,
  specRows,
} from "../src/data/catalog.ts";
import { buildSitemapXml, sitemapPaths } from "../src/lib/sitemap.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const EXPECTED: Array<[string, string, string, string, string]> = [
  ["WO-P180", "Linear motor", "180 mm", "±2 μm", "5 kg"],
  ["WO-P180S", "Linear motor", "180 mm", "±2 μm", "5 kg"],
  ["WO-P160", "Ball screw", "160 mm", "±0.02 mm", "10 kg"],
  ["WO-P100", "Ball screw", "100 mm", "±0.02 mm", "Confirm on quote"],
  ["WO-D180", "Linear motor", "180 mm", "±2 μm", "Confirm on quote"],
  ["WO-D400", "Linear motor", "400 mm", "±2 μm", "Confirm on quote"],
  ["WO-D1000", "Linear motor", "1000 mm", "±1 μm", "Confirm on quote"],
  ["WO-D250", "Linear motor", "250 mm", "±1 μm", "Confirm on quote"],
  ["WO-F380", "Linear motor", "380 mm", "±1 μm", "Confirm on quote"],
  ["WO-XYZ", "Linear motor or ball screw, per axis", "Quoted per axis. Examples: XY 180 × 180 mm, or floor XYZ 350 / 300 / 300 mm.", "±1 μm on the compact XY example; ±0.5 μm on the floor XYZ example", "Confirm on quote"],
];

function phrase(parts: string[]): string {
  return parts.join("");
}

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".output" || name === "scripts") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}

test("catalog matches the published platform figures", () => {
  assert.equal(PLATFORMS.length, EXPECTED.length);
  PLATFORMS.forEach((platform, index) => {
    const [code, drive, travel, repeatability, load] = EXPECTED[index];
    assert.equal(platform.code, code);
    assert.equal(platform.drive, drive);
    assert.equal(platform.travel, travel);
    assert.equal(platform.repeatability, repeatability);
    assert.equal(platform.load, load);
    assert.ok(platform.envelope.length > 0);
    assert.ok(platform.notes.length > 0);
    assert.equal(platform.image.src, null);
  });
  assert.equal(HERO_IMAGE.src, null);
  assert.equal(featuredPlatform().code, FEATURED_CODE);
});

test("every model sits in one family and quote options include not sure", () => {
  const seen = new Set<string>();
  for (const family of FAMILIES) {
    assert.ok(FAMILY_IDS.includes(family.id));
    const models = PLATFORMS.filter((item) => item.family === family.id);
    assert.ok(models.length > 0);
    for (const model of models) {
      assert.equal(seen.has(model.code), false);
      seen.add(model.code);
    }
  }
  assert.equal(seen.size, PLATFORMS.length);
  const options = quoteModelOptions();
  assert.equal(options.at(-1), NOT_SURE_MODEL);
  assert.equal(options.length, PLATFORMS.length + 1);
  assert.match(specRows(PLATFORMS[0]).map((row) => row.label).join(","), /Drive,Travel,Repeatability,Load,Envelope,Notes/);
});

test("sitemap lists every model and skips a cart", () => {
  const xml = buildSitemapXml("https://wolab.com");
  for (const path of sitemapPaths()) {
    assert.ok(xml.includes(`https://wolab.com${path}`));
  }
  assert.equal(xml.includes("/cart"), false);
  assert.equal(xml.includes("checkout"), false);
  for (const platform of PLATFORMS) {
    assert.match(platform.code, /^WO-[A-Z0-9]+$/);
  }
});

test("public copy does not invent the excluded claims", () => {
  const banned = [
    phrase(["I", "OO"]),
    phrase(["i", "oo.pro"]),
    phrase(["Wave", " Optics", " Lab"]),
    phrase(["Made in the ", "USA"]),
    phrase(["same-", "day ship"]),
    phrase(["US ", "warehouse"]),
    phrase(["Roni", "sens"]),
    phrase(["Add to ", "Cart"]),
  ].map((item) => item.toLowerCase());
  const textFile = /\.(ts|tsx|css|md|sql|json|jsonc|txt|svg|example)$/;
  const files = walk(root).filter((path) => textFile.test(path) && !path.endsWith("package-lock.json"));
  const haystack = files.map((path) => readFileSync(path, "utf8")).join("\n").toLowerCase();
  for (const item of banned) {
    assert.equal(haystack.includes(item), false, item);
  }
  assert.equal(/\$\d/.test(haystack), false);
  assert.equal(haystack.includes("confirm on quote"), true);
  assert.equal(haystack.includes("malaysia"), false);
  assert.equal(haystack.includes("delivered duty paid"), false);
  assert.equal(haystack.includes("delivered to your door in the us"), true);
});
