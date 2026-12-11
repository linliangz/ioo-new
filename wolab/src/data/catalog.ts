import { LENSES, lensByCode, lensQuoteOption } from "./lenses.ts";
import { TMS_KIT, VISIONLUX_KIT, lightingQuoteOption } from "./lighting.ts";
import { TARGETS, targetByCode, targetQuoteOption } from "./targets.ts";

/**
 * WOLAB catalog — product identity, photos, and the quote-model list.
 * Full specification tables live in ./specs.ts.
 * Change `FEATURED_CODE` to feature a different model on the home page.
 */

export const FAMILY_IDS = ["portable", "desktop", "floor", "multi-axis"] as [
  "portable",
  "desktop",
  "floor",
  "multi-axis",
];

export type FamilyId = (typeof FAMILY_IDS)[number];

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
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
  images: ProductImage[];
};

export type Family = {
  id: FamilyId;
  title: string;
  summary: string;
  image: ProductImage;
};

/** Pixel size of each trimmed photograph. Do not upscale past these. */
const IMAGE_SIZE: Record<string, [number, number]> = {
  "WO-D1000-1": [1428, 965],
  "WO-D180-1": [922, 1425],
  "WO-D250-1": [1334, 1422],
  "WO-D400-1": [1403, 1417],
  "WO-D400-2": [1066, 1421],
  "WO-F380-1": [1026, 1418],
  "WO-P100-1": [1426, 1235],
  "WO-P160-1": [1420, 1323],
  "WO-P160-2": [1419, 1328],
  "WO-P160-3": [1309, 1427],
  "WO-P180-1": [1416, 1346],
  "WO-P180-2": [1421, 1358],
  "WO-P180S-1": [1077, 1416],
  "WO-P180S-2": [1353, 1417],
  "WO-XYZ-1": [1361, 1426],
  "WO-XYZ-2": [1030, 1424],
  "WO-XYZ-3": [1230, 1432],
};

function photo(file: string, alt: string): ProductImage {
  const size = IMAGE_SIZE[file];
  if (!size) throw new Error(`Missing image size for ${file}`);
  return { src: `/images/${file}.webp`, alt, width: size[0], height: size[1] };
}

export const HERO_IMAGE: ProductImage = photo(
  "WO-D1000-1",
  "WO-D1000 long-travel desktop platform.",
);

export const FAMILIES: Family[] = [
  {
    id: "portable",
    title: "Portable",
    summary:
      "Instrument-case stages for the bench. Linear-motor or ball-screw drive, with travel from 100 mm to 180 mm.",
    image: photo("WO-P180-1", "WO-P180 portable linear-motor platform, set up and open."),
  },
  {
    id: "desktop",
    title: "Desktop",
    summary:
      "Fixed frames from 250 mm to 1000 mm of travel, including a model where the part moves under a fixed camera.",
    image: photo("WO-D400-1", "WO-D400 desktop high-precision platform."),
  },
  {
    id: "floor",
    title: "Floor",
    summary:
      "A floor frame with 380 mm of linear-motor travel. The camera mount adjusts height and rotation.",
    image: photo("WO-F380-1", "WO-F380 floor-standing platform."),
  },
  {
    id: "multi-axis",
    title: "Multi-axis",
    summary:
      "XYZ, gantry, and line-scan stations, quoted as a set. Travel and repeatability depend on the axes.",
    image: photo("WO-XYZ-1", "WO-XYZ compact XY station."),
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
    images: [
      photo("WO-P180-1", "WO-P180 portable linear-motor platform, open in its instrument case."),
      photo("WO-P180-2", "WO-P180 portable linear-motor platform, packed in its instrument case."),
    ],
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
    images: [
      photo("WO-P180S-1", "WO-P180S portable linear-motor platform, open, with the stowable camera bracket."),
      photo("WO-P180S-2", "WO-P180S portable linear-motor platform, packed."),
    ],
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
    images: [
      photo("WO-P160-1", "WO-P160 portable ball-screw platform, open."),
      photo("WO-P160-2", "WO-P160 portable ball-screw platform, packed."),
      photo("WO-P160-3", "WO-P160 portable ball-screw platform, shorter case, open."),
    ],
  },
  {
    code: "WO-P100",
    name: "Opposed-camera portable platform",
    family: "portable",
    drive: "Ball screw",
    travel: "100 mm",
    repeatability: "±0.02 mm",
    load: "10 kg",
    envelope: "560 × 350 × 235 mm, about 16 kg",
    notes: "Upper and lower camera locks. Lower camera adjusts front/back and left/right.",
    images: [
      photo("WO-P100-1", "WO-P100 opposed-camera portable platform, open."),
    ],
  },
  {
    code: "WO-D180",
    name: "Desktop platform, part moves",
    family: "desktop",
    drive: "Linear motor",
    travel: "180 mm",
    repeatability: "±2 μm",
    load: "5 kg",
    envelope: "Desktop frame, about 500 × 600 × 875 mm class",
    notes: "The part moves under a fixed camera. PLC and HMI included.",
    images: [
      photo("WO-D180-1", "WO-D180 desktop platform. The part moves under a fixed camera."),
    ],
  },
  {
    code: "WO-D400",
    name: "Desktop high-precision platform",
    family: "desktop",
    drive: "Linear motor",
    travel: "400 mm",
    repeatability: "±2 μm",
    load: "5 kg",
    envelope: "730 × 480 × 650 mm, or a shorter 614 × 390 × 650 mm variant",
    notes: "3D camera head. PLC and HMI.",
    images: [
      photo("WO-D400-1", "WO-D400 desktop high-precision platform, 730 × 480 × 650 mm frame."),
      photo("WO-D400-2", "WO-D400 desktop high-precision platform, 614 × 390 × 650 mm frame."),
    ],
  },
  {
    code: "WO-D1000",
    name: "Long-travel desktop platform",
    family: "desktop",
    drive: "Linear motor",
    travel: "1000 mm",
    repeatability: "±1 μm",
    load: "5 kg",
    envelope: "1330 × 490 × 706 mm",
    notes: "Same control stack as the 400 mm desktop. Use when the part is long.",
    images: [
      photo("WO-D1000-1", "WO-D1000 long-travel desktop platform."),
    ],
  },
  {
    code: "WO-D250",
    name: "Compact desktop platform",
    family: "desktop",
    drive: "Linear motor",
    travel: "250 mm",
    repeatability: "±1 μm",
    load: "10 kg",
    envelope: "490 × 470 × 612 mm",
    notes: "Camera mount adjusts height and rotation.",
    images: [
      photo("WO-D250-1", "WO-D250 compact desktop platform."),
    ],
  },
  {
    code: "WO-F380",
    name: "Floor-standing platform",
    family: "floor",
    drive: "Linear motor",
    travel: "380 mm",
    repeatability: "±1 μm",
    load: "10 kg",
    envelope: "640 × 590 × 1300 mm",
    notes: "Floor frame. Camera mount adjusts height and rotation.",
    images: [
      photo("WO-F380-1", "WO-F380 floor-standing platform."),
    ],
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
    images: [
      photo("WO-XYZ-1", "WO-XYZ compact XY station, 180 × 180 mm."),
      photo("WO-XYZ-2", "WO-XYZ desktop station with an XY stage and a Z axis."),
      photo("WO-XYZ-3", "WO-XYZ floor station, 350 / 300 / 300 mm."),
    ],
  },
];

export const FEATURED_CODE = "WO-P180";

export const CUSTOM_BUILD = "Custom build";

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

function lensQuoteOptions(): string[] {
  return LENSES.map(lensQuoteOption);
}

function targetQuoteOptions(): string[] {
  return TARGETS.map(targetQuoteOption);
}

function lightingQuoteOptions(): string[] {
  return [
    lightingQuoteOption(VISIONLUX_KIT.partner, VISIONLUX_KIT.code, VISIONLUX_KIT.name),
    lightingQuoteOption(TMS_KIT.partner, TMS_KIT.code, TMS_KIT.name),
  ];
}

function lightingOptionForCode(code: string): string | undefined {
  return lightingQuoteOptions().find((option) => option.includes(code));
}

export function coverImage(platform: Platform): ProductImage {
  return platform.images[0];
}

export function quoteModelOptions(): string[] {
  return [
    ...PLATFORMS.map(modelOption),
    ...extraQuoteOptions(),
    CUSTOM_BUILD,
    NOT_SURE_MODEL,
  ];
}

function extraQuoteOptions(): string[] {
  return [
    ...lensQuoteOptions(),
    ...targetQuoteOptions(),
    ...lightingQuoteOptions(),
  ];
}

export function resolveModelChoice(value: string | undefined): string {
  if (!value) return "";
  if (value === "custom" || value === CUSTOM_BUILD) return CUSTOM_BUILD;
  const options = quoteModelOptions();
  if (options.includes(value)) return value;
  const platform = platformByCode(value);
  if (platform) return modelOption(platform);
  const lens = lensByCode(value);
  if (lens) return lensQuoteOption(lens);
  const target = targetByCode(value);
  if (target) return targetQuoteOption(target);
  const kit = lightingOptionForCode(value);
  return kit ?? "";
}
