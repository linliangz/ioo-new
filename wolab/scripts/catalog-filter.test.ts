import assert from "node:assert/strict";
import test from "node:test";
import {
  EMPTY_FILTERS,
  facetRows,
  filterProducts,
  filtersToSearch,
  parseFilters,
  productMatches,
} from "../src/data/catalog-filter.ts";
import { CATALOG_PRODUCTS } from "../src/data/catalog-products.ts";
import type { CatalogProduct } from "../src/data/catalog-types.ts";
import { FEATURED_PLATFORMS } from "../src/data/featured.ts";

const platforms = CATALOG_PRODUCTS.filter((product) => product.section === "platforms");

function sample(slug: string): CatalogProduct {
  const product = platforms.find((item) => item.slug === slug);
  if (!product) throw new Error(slug);
  return product;
}

test("OR within a group and AND across groups", () => {
  const area = sample("wl-3dbx180");
  assert.equal(area.tags.platform.includes("3D Point Laser"), true);
  assert.equal(area.tags.platform.includes("3D Line Laser Platform"), true);
  const either = { ...EMPTY_FILTERS, platform: ["3D Point Laser", "2D Area-Scan Platform"] };
  assert.equal(productMatches(area, either), true);

  const flatAndArea = {
    ...EMPTY_FILTERS,
    platform: ["2D Area-Scan Platform"],
    object: ["Flat Parts"],
  };
  const matched = filterProducts(platforms, flatAndArea);
  assert.ok(matched.length > 0);
  for (const product of matched) {
    assert.ok(product.tags.platform.includes("2D Area-Scan Platform"));
    assert.ok(product.tags.object.includes("Flat Parts"));
  }
  const cylindricalOnly = filterProducts(platforms, {
    ...EMPTY_FILTERS,
    platform: ["2D Area-Scan Platform"],
    object: ["Cylindrical Parts"],
  });
  for (const product of cylindricalOnly) {
    assert.equal(product.tags.object.includes("Flat Parts") && !product.tags.object.includes("Cylindrical Parts"), false);
  }
  assert.equal(
    cylindricalOnly.some((product) => product.tags.object.includes("Flat Parts") && !product.tags.object.includes("Cylindrical Parts")),
    false,
  );
});

test("facets absent from the catalog are hidden, filtered zeros stay", () => {
  const sensors = facetRows(platforms, EMPTY_FILTERS, "platform").map((row) => row.value);
  assert.equal(sensors.includes("Robot Cell"), false);
  const parts = facetRows(platforms, EMPTY_FILTERS, "parts");
  assert.equal(parts.find((row) => row.value === "Mounts")?.count, 2);
  assert.equal(parts.some((row) => row.value === "Rotary Stage"), true);
  const motion = facetRows(platforms, { ...EMPTY_FILTERS, object: ["Cylindrical Parts"] }, "motion");
  const blocked = motion.find((row) => row.count === 0);
  assert.ok(blocked);
  assert.equal(blocked.disabled, true);
});

test("URL filters round-trip and drop unknown values", () => {
  const selection = {
    ...EMPTY_FILTERS,
    platform: ["2D Line-Scan Platform"],
    motion: ["XYZ (3-axis)"],
  };
  const search = filtersToSearch(selection);
  assert.deepEqual(parseFilters(search), selection);
  assert.deepEqual(
    parseFilters({ sensor: "2D Line-Scan Platform,Not a real facet", part: "Nope" }),
    { ...EMPTY_FILTERS, platform: ["2D Line-Scan Platform"] },
  );
  assert.equal(filtersToSearch(EMPTY_FILTERS).sensor, undefined);
});

test("catalog images exist and product codes match the published model", async () => {
  const { existsSync } = await import("node:fs");
  const { join, dirname } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
  assert.equal(platforms.length, 79);
  assert.equal(CATALOG_PRODUCTS.filter((product) => product.section === "customized").length, 35);
  assert.equal(CATALOG_PRODUCTS.length, 114);
  for (const slug of ["flexible-mounting-solutions","ai-vision-guided-illumination","pts5-starter-v1"]) {
    assert.equal(platforms.filter((item) => item.slug === slug).length, 1);
    assert.ok(sample(slug).specs.length >= 3);
  }
  const floorXyz = CATALOG_PRODUCTS.find((product) => product.slug === "wl-xyz350300300-01");
  assert.ok(floorXyz);
  assert.equal(floorXyz.id, "wl-111");
  assert.equal(floorXyz.model, "WL-XYZ350300300-01");
  assert.equal(floorXyz.section, "platforms");
  assert.deepEqual(floorXyz.tags.platform, ["3D Point Laser", "3D Line Laser Platform"]);
  assert.deepEqual(floorXyz.tags.object, ["Flat Parts"]);
  assert.deepEqual(floorXyz.tags.motion, ["XYZ (3-axis)"]);
  assert.deepEqual(floorXyz.tags.parts, []);
  assert.equal(floorXyz.images[0]?.width, 640);
  assert.equal(floorXyz.images[0]?.height, 746);
  assert.equal(FEATURED_PLATFORMS.length, 8);
  for (const feature of FEATURED_PLATFORMS) {
    assert.equal(feature.promoBadge, undefined, feature.slug);
    assert.equal(feature.promoNote, undefined, feature.slug);
    assert.ok(platforms.some((product) => product.slug === feature.slug), feature.slug);
  }
  for (const product of CATALOG_PRODUCTS) {
    if (product.slug === "pts5-starter-v1") assert.equal(product.model, "PTS5-STARTER-V1");
    else if (product.model) assert.match(product.model, /^WL-/);
    assert.ok(product.images.length > 0, product.slug);
    for (const image of product.images) {
      assert.equal(existsSync(join(root, image.src.slice(1))), true, image.src);
      assert.ok(image.width > 0 && image.height > 0);
    }
  }
});
