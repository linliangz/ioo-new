import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");

function pngSize(name: string): { width: number; height: number; colorType: number } {
  const data = readFileSync(join(publicDir, name));
  assert.equal(data.subarray(12, 16).toString(), "IHDR");
  return {
    width: data.readUInt32BE(16),
    height: data.readUInt32BE(20),
    colorType: data[25] ?? 0,
  };
}

test("favicon set is served from the public root", () => {
  const ico = readFileSync(join(publicDir, "favicon.ico"));
  assert.equal(ico.readUInt16LE(0), 0);
  assert.equal(ico.readUInt16LE(2), 1);
  assert.equal(ico.readUInt16LE(4), 3);
  const sizes = [16, 32, 48].map((_, index) => {
    const entry = 6 + index * 16;
    return [ico[entry], ico[entry + 1]];
  });
  assert.deepEqual(sizes, [
    [16, 16],
    [32, 32],
    [48, 48],
  ]);

  const svg = readFileSync(join(publicDir, "favicon.svg"), "utf8");
  assert.match(svg, /path\{fill:#012878\}/);
  assert.match(svg, /prefers-color-scheme:dark/);
  assert.equal(svg.match(/<path /g)?.length, 2);

  for (const [name, width] of [
    ["favicon-96x96.png", 96],
    ["apple-touch-icon.png", 180],
    ["web-app-manifest-192x192.png", 192],
    ["web-app-manifest-512x512.png", 512],
  ] as const) {
    const image = pngSize(name);
    assert.equal(image.width, width);
    assert.equal(image.height, width);
    assert.equal(image.colorType, 6);
  }

  const manifest = JSON.parse(readFileSync(join(publicDir, "site.webmanifest"), "utf8")) as {
    name: string;
    short_name: string;
    theme_color: string;
    background_color: string;
    icons: Array<{ src: string; sizes: string }>;
  };
  assert.equal(manifest.name, "WOLAB");
  assert.equal(manifest.short_name, "WOLAB");
  assert.equal(manifest.theme_color, "#012878");
  assert.equal(manifest.background_color, "#ffffff");
  assert.deepEqual(
    manifest.icons.map((icon) => icon.src),
    ["/web-app-manifest-192x192.png", "/web-app-manifest-512x512.png"],
  );

  const head = readFileSync(join(root, "src/routes/__root.tsx"), "utf8");
  for (const snippet of [
    'href: "/favicon.ico?v=w", sizes: "48x48"',
    'type: "image/svg+xml", href: "/favicon.svg?v=w"',
    'sizes: "96x96", href: "/favicon-96x96.png?v=w"',
    'rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=w"',
    'rel: "manifest", href: "/site.webmanifest?v=w"',
    'name: "theme-color", content: "#012878"',
  ]) {
    assert.equal(head.includes(snippet), true, snippet);
  }
});
