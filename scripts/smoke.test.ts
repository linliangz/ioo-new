import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { FLEXIBLE_MOUNTS, MOUNT_SPEC_NEEDED } from "../src/lib/flexibleMounts.ts";
import { buildSitemapXml, STATIC_SITEMAP_PATHS } from "../src/lib/sitemap.ts";
import { VISION_MODELS, VISION_SPEC_NEEDED } from "../src/lib/visionPlatform.ts";
import {
  buildPublicReference,
  leadEmailText,
  mapWorkflowInsert,
  validateLead,
} from "../src/lib/workflow-record.ts";

const FORBIDDEN = ["jiangxin", "artisanal", "匠信", "jx-", "tme", "mounting expert"];

test("sitemap includes new pages and every series, and omits checkout", () => {
  const xml = buildSitemapXml("https://ioo.pro", {
    seriesSlugs: ["lbrx-series", "hpd2-series"],
    applicationSlugs: ["pcb-solder-joint-inspection"],
  });
  assert.match(xml, /https:\/\/ioo\.pro\/vision-test-platform/);
  assert.match(xml, /https:\/\/ioo\.pro\/mounting/);
  assert.match(xml, /https:\/\/ioo\.pro\/products\/lbrx-series/);
  assert.match(xml, /https:\/\/ioo\.pro\/products\/hpd2-series/);
  assert.doesNotMatch(xml, /\/checkout/);
  assert.doesNotMatch(xml, /\/cart/);
  assert.ok(STATIC_SITEMAP_PATHS.includes("/vision-test-platform"));
  assert.ok(!STATIC_SITEMAP_PATHS.includes("/checkout" as never));
});

test("quote insert maps contact fields and does not invent a local success id", () => {
  const row = mapWorkflowInsert(
    "quote-requests",
    {
      name: "Ada Lovelace",
      email: "ada@example.com",
      company: "Analytical Engines",
      model: "IOO-VTP-P180 — Portable linear-motor platform",
      application: "Lab demo of a 3D sensor on a metal part.",
    },
    "IOO-QR-20261206-TEST",
  );
  assert.equal(row.public_reference, "IOO-QR-20261206-TEST");
  assert.equal(row.email, "ada@example.com");
  assert.equal(row.contact_name, "Ada Lovelace");
  assert.match(row.reference_text ?? "", /IOO-VTP-P180/);
  assert.equal(validateLead("quote-requests", row), null);
  assert.match(leadEmailText(row), /IOO-QR-20261206-TEST/);
  assert.doesNotMatch(leadEmailText(row), /local-prototype/);
  assert.match(
    buildPublicReference("quote-requests", new Date("2026-12-06T00:00:00Z"), "ABCDE"),
    /IOO-QR-20261206-ABCDE/,
  );
});

test("quote without an email is rejected", () => {
  const row = mapWorkflowInsert("quote-requests", { name: "Ada" }, "IOO-QR-20261206-NONE");
  assert.equal(validateLead("quote-requests", row), "A valid email address is required.");
});

test("public landing copy does not name the supplier or TME", () => {
  const blob = JSON.stringify({
    VISION_MODELS,
    VISION_SPEC_NEEDED,
    FLEXIBLE_MOUNTS,
    MOUNT_SPEC_NEEDED,
  }).toLowerCase();
  for (const word of FORBIDDEN) {
    assert.equal(blob.includes(word), false, word);
  }
});

test("placeholder spec pdfs exist", () => {
  for (const file of [
    "public/docs/ioo-vision-test-platform-spec-placeholder.pdf",
    "public/docs/ioo-flexible-mounts-spec-placeholder.pdf",
  ]) {
    const bytes = readFileSync(file);
    assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
  }
});

test("wrangler config names the new worker and does not attach the domain", () => {
  const config = readFileSync("wrangler.jsonc", "utf8");
  assert.match(config, /"name": "ioo-pro"/);
  assert.doesNotMatch(config, /custom_domain/);
  assert.doesNotMatch(config, /ioo\.pro\/\*/);
});
