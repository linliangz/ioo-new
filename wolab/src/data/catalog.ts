/**
 * WOLAB catalog — the only product-data file.
 *
 * To use a real photo, set `image.src` (or `HERO_IMAGE.src`) to a path in
 * `public/` such as "/images/wo-p180.webp", or to an absolute URL.
 * Leave `src` null to keep the line illustration. Update `alt` when you swap.
 * Change `FEATURED_CODE` to feature a different model on the home page.
 */

export const FAMILY_IDS = ["portable", "desktop", "floor", "multi-axis"] as [
  "portable",
  "desktop",
  "floor",
  "multi-axis",
];

export type FamilyId = (typeof FAMILY_IDS)[number];

export type IllustrationId = "portable-case" | "desktop-frame" | "floor-frame" | "gantry";

export type ImageSlot = {
  /** Public path or absolute URL. Null keeps the line illustration. */
  src: string | null;
  alt: string;
  illustration: IllustrationId;
};

export type Platform = {
  code: string;
  name: string;
  family: FamilyId;
  drive: string;
  travel: string;
  repeatability: string;
  load: string;
  envelope: string;
  notes: string;
  image: ImageSlot;
};

export type Family = {
  id: FamilyId;
  title: string;
  summary: string;
  image: ImageSlot;
};

function slot(illustration: IllustrationId, alt: string): ImageSlot {
  return { src: null, alt, illustration };
}

export const HERO_IMAGE: ImageSlot = slot(
  "desktop-frame",
  "Placeholder line illustration of a desktop optical test frame. Not a product photograph.",
);

export const FAMILIES: Family[] = [
  {
    id: "portable",
    title: "Portable",
    summary:
      "Instrument-case stages for the bench. Linear-motor or ball-screw drive, with travel from 100 mm to 180 mm.",
    image: slot(
      "portable-case",
      "Placeholder line illustration of a portable instrument-case stage. Not a product photograph.",
    ),
  },
  {
    id: "desktop",
    title: "Desktop",
    summary:
      "Fixed frames from 250 mm to 1000 mm of travel, including a model where the part moves under a fixed camera.",
    image: slot(
      "desktop-frame",
      "Placeholder line illustration of a desktop test frame. Not a product photograph.",
    ),
  },
  {
    id: "floor",
    title: "Floor",
    summary:
      "A floor frame with 380 mm of linear-motor travel. The camera mount adjusts height and rotation.",
    image: slot(
      "floor-frame",
      "Placeholder line illustration of a floor-standing test frame. Not a product photograph.",
    ),
  },
  {
    id: "multi-axis",
    title: "Multi-axis",
    summary:
      "XYZ, gantry, and line-scan stations, quoted as a set. Travel and repeatability depend on the axes.",
    image: slot(
      "gantry",
      "Placeholder line illustration of a multi-axis gantry. Not a product photograph.",
    ),
  },
];

export const PLATFORMS: Platform[] = [
  {
    code: "WO-P180",
    name: "Portable linear-motor platform",
    family: "portable",
    drive: "Linear motor",
    travel: "180 mm",
    repeatability: "±2 μm",
    load: "5 kg",
    envelope: "518 × 410 × 200 mm, about 22 kg",
    notes: "Instrument case. Camera head with up/down, left/right, and rotation fine adjust.",
    image: slot(
      "portable-case",
      "Placeholder line illustration of WO-P180, a portable linear-motor platform. Not a product photograph.",
    ),
  },
  {
    code: "WO-P180S",
    name: "Portable linear-motor platform, stowable bracket",
    family: "portable",
    drive: "Linear motor",
    travel: "180 mm",
    repeatability: "±2 μm",
    load: "5 kg",
    envelope: "535 × 420 × 255 mm, about 24 kg",
    notes: "Camera bracket stores in the case so a set-up can travel without a full re-align.",
    image: slot(
      "portable-case",
      "Placeholder line illustration of WO-P180S, a portable platform with a stowable bracket. Not a product photograph.",
    ),
  },
  {
    code: "WO-P160",
    name: "Portable ball-screw platform",
    family: "portable",
    drive: "Ball screw",
    travel: "160 mm",
    repeatability: "±0.02 mm",
    load: "10 kg",
    envelope:
      "518 × 410 × 200 mm, about 16 kg. A shorter case (475 × 390 × 220 mm) is also available.",
    notes: "Camera head with up/down and left/right fine adjust.",
    image: slot(
      "portable-case",
      "Placeholder line illustration of WO-P160, a portable ball-screw platform. Not a product photograph.",
    ),
  },
  {
    code: "WO-P100",
    name: "Opposed-camera portable platform",
    family: "portable",
    drive: "Ball screw",
    travel: "100 mm",
    repeatability: "±0.02 mm",
    load: "Confirm on quote",
    envelope: "560 × 350 × 235 mm, about 16 kg",
    notes: "Upper and lower camera locks. Lower camera adjusts front/back and left/right.",
    image: slot(
      "portable-case",
      "Placeholder line illustration of WO-P100, an opposed-camera portable platform. Not a product photograph.",
    ),
  },
  {
    code: "WO-D180",
    name: "Desktop platform, part moves",
    family: "desktop",
    drive: "Linear motor",
    travel: "180 mm",
    repeatability: "±2 μm",
    load: "Confirm on quote",
    envelope: "Desktop frame, about 500 × 600 × 875 mm class",
    notes: "The part moves under a fixed camera. PLC and HMI included.",
    image: slot(
      "desktop-frame",
      "Placeholder line illustration of WO-D180, a desktop platform. Not a product photograph.",
    ),
  },
  {
    code: "WO-D400",
    name: "Desktop high-precision platform",
    family: "desktop",
    drive: "Linear motor",
    travel: "400 mm",
    repeatability: "±2 μm",
    load: "Confirm on quote",
    envelope: "730 × 480 × 650 mm, or a shorter 614 × 390 × 650 mm variant",
    notes: "3D camera head. PLC and HMI.",
    image: slot(
      "desktop-frame",
      "Placeholder line illustration of WO-D400, a desktop high-precision platform. Not a product photograph.",
    ),
  },
  {
    code: "WO-D1000",
    name: "Long-travel desktop platform",
    family: "desktop",
    drive: "Linear motor",
    travel: "1000 mm",
    repeatability: "±1 μm",
    load: "Confirm on quote",
    envelope: "1330 × 490 × 706 mm",
    notes: "Same control stack as the 400 mm desktop. Use when the part is long.",
    image: slot(
      "desktop-frame",
      "Placeholder line illustration of WO-D1000, a long-travel desktop platform. Not a product photograph.",
    ),
  },
  {
    code: "WO-D250",
    name: "Compact desktop platform",
    family: "desktop",
    drive: "Linear motor",
    travel: "250 mm",
    repeatability: "±1 μm",
    load: "Confirm on quote",
    envelope: "490 × 470 × 612 mm",
    notes: "Camera mount adjusts height and rotation.",
    image: slot(
      "desktop-frame",
      "Placeholder line illustration of WO-D250, a compact desktop platform. Not a product photograph.",
    ),
  },
  {
    code: "WO-F380",
    name: "Floor-standing platform",
    family: "floor",
    drive: "Linear motor",
    travel: "380 mm",
    repeatability: "±1 μm",
    load: "Confirm on quote",
    envelope: "640 × 590 × 1300 mm",
    notes: "Floor frame. Camera mount adjusts height and rotation.",
    image: slot(
      "floor-frame",
      "Placeholder line illustration of WO-F380, a floor-standing platform. Not a product photograph.",
    ),
  },
  {
    code: "WO-XYZ",
    name: "Multi-axis station",
    family: "multi-axis",
    drive: "Linear motor or ball screw, per axis",
    travel: "Quoted per axis. Examples: XY 180 × 180 mm, or floor XYZ 350 / 300 / 300 mm.",
    repeatability: "±1 μm on the compact XY example; ±0.5 μm on the floor XYZ example",
    load: "Confirm on quote",
    envelope: "Depends on axis travel",
    notes:
      "XYZ, gantry, and line-scan stations are quoted as a set. Tell us the part size and which axes must move.",
    image: slot(
      "gantry",
      "Placeholder line illustration of WO-XYZ, a multi-axis station. Not a product photograph.",
    ),
  },
];

export const FEATURED_CODE = "WO-P180";

export const NOT_SURE_MODEL = "Not sure — recommend one";

const SPEC_FIELDS = [
  ["drive", "Drive"],
  ["travel", "Travel"],
  ["repeatability", "Repeatability"],
  ["load", "Load"],
  ["envelope", "Envelope"],
  ["notes", "Notes"],
] as const;

export function specRows(platform: Platform): Array<{ label: string; value: string }> {
  return SPEC_FIELDS.map(([key, label]) => ({ label, value: platform[key] }));
}

export function familyById(id: FamilyId): Family {
  const family = FAMILIES.find((item) => item.id === id);
  if (!family) throw new Error(`Unknown family: ${id}`);
  return family;
}

export function platformByCode(code: string | undefined): Platform | undefined {
  if (!code) return undefined;
  const key = code.trim().toUpperCase();
  return PLATFORMS.find((item) => item.code.toUpperCase() === key);
}

export function platformsInFamily(id: FamilyId): Platform[] {
  return PLATFORMS.filter((item) => item.family === id);
}

export function featuredPlatform(): Platform {
  const platform = platformByCode(FEATURED_CODE);
  if (!platform) throw new Error(`Featured model ${FEATURED_CODE} is not in the catalog.`);
  return platform;
}

export function modelOption(platform: Platform): string {
  return `${platform.code} — ${platform.name}`;
}

export function quoteModelOptions(): string[] {
  return [...PLATFORMS.map(modelOption), NOT_SURE_MODEL];
}

export function resolveModelChoice(value: string | undefined): string {
  if (!value) return "";
  const options = quoteModelOptions();
  if (options.includes(value)) return value;
  const platform = platformByCode(value);
  if (!platform) return "";
  return modelOption(platform);
}
