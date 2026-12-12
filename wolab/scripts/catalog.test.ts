import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import {
  CUSTOM_BUILD,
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
import { LENSES } from "../src/data/lenses.ts";
import { TMS_KIT, VISIONLUX_KIT } from "../src/data/lighting.ts";
import { REWARDS, purchaseExample } from "../src/data/rewards.ts";
import { MODEL_SPECS } from "../src/data/specs.ts";
import { TARGETS } from "../src/data/targets.ts";
import { LEAD_TIME, WARRANTY } from "../src/data/commercial.ts";
import { buildSitemapXml, sitemapPaths } from "../src/lib/sitemap.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const EXPECTED: Array<[string, string, string, string, string]> = [
  ["WO-P180", "Linear motor", "180 mm", "±2 μm", "5 kg"],
  ["WO-P180S", "Linear motor", "180 mm", "±2 μm", "5 kg"],
  ["WO-P160", "Ball screw", "160 mm", "±0.02 mm", "10 kg"],
  ["WO-P100", "Ball screw", "100 mm", "±0.02 mm", "10 kg"],
  ["WO-D180", "Linear motor", "180 mm", "±2 μm", "5 kg"],
  ["WO-D400", "Linear motor", "400 mm", "±2 μm", "5 kg"],
  ["WO-D1000", "Linear motor", "1000 mm", "±1 μm", "5 kg"],
  ["WO-D250", "Linear motor", "250 mm", "±1 μm", "10 kg"],
  ["WO-F380", "Linear motor", "380 mm", "±1 μm", "10 kg"],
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
    assert.ok(platform.images.length > 0);
    for (const image of platform.images) {
      assert.match(image.src, /^\/images\/WO-.+\.webp$/);
      assert.equal(existsSync(join(root, "public", image.src.slice(1))), true);
      assert.ok(image.alt.length > 8);
    }
    const spec = MODEL_SPECS[platform.code];
    assert.ok(spec, platform.code);
    const width = Math.max(spec.columns.length, 1);
    for (const group of spec.groups) {
      for (const row of group.rows) {
        assert.equal(row.values.length, width, `${platform.code} ${row.label}`);
      }
    }
  });
  assert.match(HERO_IMAGE.src, /^\/images\/.+\.webp$/);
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
  assert.equal(
    options.length,
    PLATFORMS.length + LENSES.length + TARGETS.length + 2 + 2,
  );
  assert.ok(options.includes(CUSTOM_BUILD));
  for (const lens of LENSES) {
    assert.ok(options.some((option) => option.startsWith(lens.code)));
  }
  for (const target of TARGETS) {
    assert.ok(options.some((option) => option.startsWith(target.code)));
  }
  assert.ok(options.some((option) => option.includes(VISIONLUX_KIT.code)));
  assert.ok(options.some((option) => option.includes(TMS_KIT.code)));
  assert.equal(LEAD_TIME, "2-4 weeks");
  assert.equal(WARRANTY, "1-year warranty");
  assert.equal(REWARDS.pointsPerUsd, 200);
  assert.equal(REWARDS.dollarsPerThousandPoints, 5);
  assert.equal(REWARDS.pointsPerDiscountedDollar, 10);
  assert.equal(REWARDS.signupReferralPointsEach, 2000);
  assert.equal(REWARDS.qualifiedReferralReferrerPoints, 10000);
  assert.equal(REWARDS.qualifiedReferralNewMemberPoints, 5000);
  assert.equal(REWARDS.qualifiedOrderMinimumUsd, 300);
  assert.equal(REWARDS.qualifiedReturnWindowDays, 30);
  assert.equal(REWARDS.referralYearlyCapPoints, 500000);
  assert.deepEqual(
    REWARDS.referralMilestones.map((step) => [step.qualifiedCount, step.bonusPoints]),
    [
      [3, 20000],
      [10, 100000],
      [25, 400000],
    ],
  );
  const example = purchaseExample();
  assert.equal(example.discountedPriceUsd, 400);
  assert.equal(example.discountPoints, 4000);
  assert.equal(example.gapPoints, 14000);
  assert.equal(example.listPoints, 18000);
  assert.equal(example.extraUsd, example.extraCapUsd);
  assert.equal(example.extraPoints, 20000);
  assert.equal(example.listPlusExtraPoints, 38000);
  assert.equal(example.catalogItemPoints, 20000);
  assert.equal(example.monthlySpecialPoints, 10000);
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
  for (const lens of LENSES) {
    assert.ok(xml.includes(`/lenses/${lens.code}`));
  }
  for (const target of TARGETS) {
    assert.ok(xml.includes(`/targets/${target.code}`));
  }
  assert.ok(xml.includes("https://wolab.com/lighting"));
  assert.equal(xml.includes("https://wolab.com/rewards"), false);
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
    phrase(["JX-"]),
    "jiangxin",
    "shenzhen",
    phrase(["ok", "lab"]),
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
