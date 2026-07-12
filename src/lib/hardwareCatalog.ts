/**
 * IOO PRO reference catalog for Mounting, Smart Camera Lighting, and
 * Optical Accessories. All entries are review/quote-only reference — no
 * inventory, pricing, lead time, warranty, or fit is guaranteed. IOO
 * engineering confirms the final selection.
 */

import { CATEGORY_IMAGES } from "./categoryImages";

export interface HardwareReference {
  id: string;
  model: string;
  name: string;
  summary: string;
  productType: string;
  tags: string[];
  applications: string[];
  imageUrl?: string;
  // Free-form spec pairs displayed in the row
  specs: Array<[label: string, value: string]>;
  // Category-specific attribute buckets (used for filtering)
  attrs: Record<string, string[]>;
}

// -----------------------------------------------------------------------------
// Mounting — IOO-MNT series
// -----------------------------------------------------------------------------

export const MOUNTING_TYPES = [
  "Optical test stand",
  "Base plate",
  "Camera mount",
  "Light mount",
  "Lens mount",
  "Adjustable rail",
  "Post / clamp",
  "Fixture kit",
] as const;

export const MOUNTING_PATTERNS = ["M4", "M6", "1/4-20", "T-slot", "Custom"] as const;

export const MOUNTING_ADJUSTMENTS = [
  "Fixed",
  "Height adjustable",
  "XY adjustable",
  "Angle adjustable",
  "Multi-axis",
] as const;

export const MOUNTING_APPLICATIONS = [
  "Lab testing",
  "Machine vision setup",
  "Smart camera station",
  "Lighting evaluation",
  "Lens/FOV testing",
  "Production fixture",
] as const;

export const MOUNTING_REFERENCE: HardwareReference[] = [
  {
    id: "mnt-stand-01",
    model: "IOO-MNT-STAND-01",
    name: "Benchtop Optical Test Stand",
    summary:
      "Rigid post-and-plate test stand for camera, lens, and lighting evaluation on the bench.",
    productType: "Optical test stand",
    tags: ["Bench", "Multi-axis"],
    applications: ["Lab testing", "Lens/FOV testing", "Lighting evaluation"],
    imageUrl: CATEGORY_IMAGES.mounting,
    specs: [
      ["Base", "300 × 400 mm anodized"],
      ["Post", "Ø25 mm, 500 mm"],
      ["Pattern", "M6 grid"],
    ],
    attrs: {
      pattern: ["M6"],
      adjustment: ["Height adjustable", "Angle adjustable", "Multi-axis"],
    },
  },
  {
    id: "mnt-plate-01",
    model: "IOO-MNT-PLATE-01",
    name: "Optical Base Plate — M6 Grid",
    summary:
      "Anodized aluminum base plate with M6 tapped grid for repeatable fixture builds.",
    productType: "Base plate",
    tags: ["Grid", "Anodized"],
    applications: ["Machine vision setup", "Lab testing", "Production fixture"],
    imageUrl: CATEGORY_IMAGES.mounting,
    specs: [
      ["Size", "300 × 450 mm"],
      ["Pattern", "M6 × 25 mm"],
      ["Finish", "Black anodized"],
    ],
    attrs: { pattern: ["M6"], adjustment: ["Fixed"] },
  },
  {
    id: "mnt-cam-01",
    model: "IOO-MNT-CAM-01",
    name: "Adjustable Camera Mount",
    summary:
      "Camera bracket with tip / tilt / rotation for aligning industrial vision cameras.",
    productType: "Camera mount",
    tags: ["Tip/Tilt", "1/4-20"],
    applications: ["Machine vision setup", "Smart camera station"],
    imageUrl: CATEGORY_IMAGES.mounting,
    specs: [
      ["Interface", "1/4-20 + M4"],
      ["Range", "±20° tilt"],
    ],
    attrs: {
      pattern: ["1/4-20", "M4"],
      adjustment: ["Angle adjustable", "Multi-axis"],
    },
  },
  {
    id: "mnt-light-01",
    model: "IOO-MNT-LIGHT-01",
    name: "Bar / Ring Light Mount",
    summary:
      "Universal light bracket for bar, ring, and dome heads with adjustable arm.",
    productType: "Light mount",
    tags: ["Universal", "Arm"],
    applications: ["Lighting evaluation", "Machine vision setup"],
    imageUrl: CATEGORY_IMAGES.mounting,
    specs: [
      ["Arm", "150 mm articulated"],
      ["Pattern", "M4 / M6"],
    ],
    attrs: {
      pattern: ["M4", "M6"],
      adjustment: ["Angle adjustable", "Height adjustable"],
    },
  },
  {
    id: "mnt-lens-01",
    model: "IOO-MNT-LENS-01",
    name: "Lens Mount Ring — C-mount",
    summary:
      "Rigid ring mount for holding C-mount lenses on optical stands and fixtures.",
    productType: "Lens mount",
    tags: ["C-mount", "Rigid"],
    applications: ["Lens/FOV testing", "Lab testing"],
    imageUrl: CATEGORY_IMAGES.mounting,
    specs: [
      ["Thread", "1-32 UN (C-mount)"],
      ["Body", "Aluminum, black anodized"],
    ],
    attrs: { pattern: ["M4"], adjustment: ["Fixed"] },
  },
  {
    id: "mnt-rail-01",
    model: "IOO-MNT-RAIL-01",
    name: "Adjustable Optical Rail",
    summary:
      "T-slot rail for repositioning camera / lens / light along a common axis.",
    productType: "Adjustable rail",
    tags: ["T-slot", "500 mm"],
    applications: ["Lab testing", "Lens/FOV testing"],
    imageUrl: CATEGORY_IMAGES.mounting,
    specs: [
      ["Length", "500 mm"],
      ["Slot", "T-slot standard"],
    ],
    attrs: {
      pattern: ["T-slot"],
      adjustment: ["Height adjustable", "XY adjustable"],
    },
  },
  {
    id: "mnt-post-01",
    model: "IOO-MNT-POST-01",
    name: "Post & Clamp Kit",
    summary:
      "Ø25 mm posts with right-angle clamps for building custom vision fixtures.",
    productType: "Post / clamp",
    tags: ["Ø25 mm", "Modular"],
    applications: ["Lab testing", "Production fixture"],
    imageUrl: CATEGORY_IMAGES.mounting,
    specs: [
      ["Post OD", "Ø25 mm"],
      ["Lengths", "150 / 300 / 500 mm"],
    ],
    attrs: { pattern: ["M6"], adjustment: ["Height adjustable", "Multi-axis"] },
  },
  {
    id: "mnt-kit-01",
    model: "IOO-MNT-KIT-01",
    name: "Smart Camera Fixture Kit",
    summary:
      "Ready-to-assemble kit for building an inspection station around a smart camera + light.",
    productType: "Fixture kit",
    tags: ["Kit", "Smart camera"],
    applications: ["Smart camera station", "Machine vision setup"],
    imageUrl: CATEGORY_IMAGES.mounting,
    specs: [
      ["Includes", "Plate + posts + camera + light mount"],
      ["Pattern", "M6 grid"],
    ],
    attrs: {
      pattern: ["M6", "1/4-20"],
      adjustment: ["Height adjustable", "Angle adjustable", "Multi-axis"],
    },
  },
];

// -----------------------------------------------------------------------------
// Smart Camera Lighting — IOO-SCL series
// -----------------------------------------------------------------------------

export const SCL_ECOSYSTEMS = [
  "Cognex-compatible",
  "Zebra-compatible",
  "Keyence-compatible",
  "Generic smart camera I/O",
  "Custom integration",
] as const;

export const SCL_SHAPES = [
  "Bar",
  "Ring",
  "Coaxial",
  "Dome / Diffuse",
  "Backlight",
  "Custom head",
] as const;

export const SCL_CONTROL = [
  "Trigger input",
  "Strobe output",
  "I/O module",
  "Ethernet-ready",
  "Controller integrated",
] as const;

export const SCL_LENS = [
  "Fixed lens",
  "Liquid lens / tunable lens",
  "External lens control",
] as const;

export const SCL_APPLICATIONS = [
  "Code reading",
  "OCR",
  "Packaging inspection",
  "Robot guidance",
  "Presence detection",
  "High-speed inspection",
] as const;

export const SCL_REFERENCE: HardwareReference[] = [
  {
    id: "scl-bar-cognex",
    model: "IOO-SCL-BAR-01",
    name: "Smart Bar Light — Trigger Sync",
    summary:
      "Bar light with strobe input matched to smart camera trigger timing for code reading and OCR.",
    productType: "Bar",
    tags: ["Strobe", "Cognex-compatible"],
    applications: ["Code reading", "OCR", "Packaging inspection"],
    imageUrl: CATEGORY_IMAGES.smartCameraLighting,
    specs: [
      ["Interface", "Trigger / strobe input"],
      ["Voltage", "24 V"],
      ["Color", "White / Red option"],
    ],
    attrs: {
      ecosystem: ["Cognex-compatible", "Generic smart camera I/O"],
      shape: ["Bar"],
      control: ["Trigger input", "Strobe output"],
      lens: ["Fixed lens"],
    },
  },
  {
    id: "scl-ring-cognex",
    model: "IOO-SCL-RING-01",
    name: "Smart Ring Light — Integrated Controller",
    summary:
      "Ring head with integrated controller for smart cameras that lack a dedicated lighting output.",
    productType: "Ring",
    tags: ["Ring", "Integrated controller"],
    applications: ["Presence detection", "Code reading"],
    imageUrl: CATEGORY_IMAGES.smartCameraLighting,
    specs: [
      ["Interface", "Trigger / continuous"],
      ["Voltage", "24 V"],
    ],
    attrs: {
      ecosystem: ["Cognex-compatible", "Keyence-compatible"],
      shape: ["Ring"],
      control: ["Controller integrated", "Trigger input"],
      lens: ["Fixed lens"],
    },
  },
  {
    id: "scl-coax-zebra",
    model: "IOO-SCL-COAX-01",
    name: "Coaxial Head — Reflective Surface",
    summary:
      "Coaxial illumination for flat reflective parts; strobe-synced with smart camera trigger.",
    productType: "Coaxial",
    tags: ["Coaxial", "Zebra-compatible"],
    applications: ["Code reading", "OCR"],
    imageUrl: CATEGORY_IMAGES.smartCameraLighting,
    specs: [
      ["Interface", "Strobe input"],
      ["Aperture", "50 × 50 mm"],
    ],
    attrs: {
      ecosystem: ["Zebra-compatible", "Generic smart camera I/O"],
      shape: ["Coaxial"],
      control: ["Trigger input", "Strobe output"],
      lens: ["Fixed lens"],
    },
  },
  {
    id: "scl-dome-keyence",
    model: "IOO-SCL-DOME-01",
    name: "Diffuse Dome — Curved Surfaces",
    summary:
      "Diffuse dome for curved / specular parts; works with Ethernet-triggered smart cameras.",
    productType: "Dome / Diffuse",
    tags: ["Dome", "Ethernet-ready"],
    applications: ["Packaging inspection", "OCR"],
    imageUrl: CATEGORY_IMAGES.smartCameraLighting,
    specs: [
      ["Diameter", "150 mm"],
      ["Interface", "Ethernet / trigger"],
    ],
    attrs: {
      ecosystem: ["Keyence-compatible", "Generic smart camera I/O"],
      shape: ["Dome / Diffuse"],
      control: ["Ethernet-ready", "Trigger input"],
      lens: ["Fixed lens"],
    },
  },
  {
    id: "scl-back-01",
    model: "IOO-SCL-BACK-01",
    name: "Backlight — Presence & Silhouette",
    summary:
      "Backlight for silhouette inspection and presence detection on moving conveyors.",
    productType: "Backlight",
    tags: ["Silhouette", "Conveyor"],
    applications: ["Presence detection", "High-speed inspection"],
    imageUrl: CATEGORY_IMAGES.smartCameraLighting,
    specs: [
      ["Aperture", "100 × 100 mm"],
      ["Interface", "Trigger / continuous"],
    ],
    attrs: {
      ecosystem: ["Generic smart camera I/O", "Custom integration"],
      shape: ["Backlight"],
      control: ["Trigger input", "Strobe output"],
      lens: ["Fixed lens"],
    },
  },
  {
    id: "scl-liquid-01",
    model: "IOO-SCL-LIQ-01",
    name: "Bar Light + Tunable Lens Coordination",
    summary:
      "Bar illumination coordinated with liquid / electrically tunable lens focus steps.",
    productType: "Bar",
    tags: ["Tunable lens", "Multi-focus"],
    applications: ["Robot guidance", "High-speed inspection"],
    imageUrl: CATEGORY_IMAGES.smartCameraLighting,
    specs: [
      ["Interface", "I/O module + serial"],
      ["Sync", "Focus step trigger"],
    ],
    attrs: {
      ecosystem: ["Custom integration", "Cognex-compatible"],
      shape: ["Bar", "Custom head"],
      control: ["I/O module", "Trigger input"],
      lens: ["Liquid lens / tunable lens", "External lens control"],
    },
  },
];

// -----------------------------------------------------------------------------
// Optical Accessories — IOO-ACC series
// -----------------------------------------------------------------------------

export const ACC_TYPES = [
  "Optical filter",
  "Polarizer",
  "Diffuser",
  "Calibration target",
  "Checkerboard",
  "Lens adapter",
  "Spacer / extension ring",
  "Protective window",
] as const;

export const ACC_SIZES = [
  "M25.5",
  "M27",
  "M30.5",
  "M42",
  "C-mount",
  "Custom",
] as const;

export const ACC_FUNCTIONS = [
  "Glare reduction",
  "Wavelength control",
  "Calibration",
  "Protection",
  "Spacing / focus adjustment",
] as const;

export const ACC_APPLICATIONS = [
  "Measurement",
  "Color inspection",
  "OCR",
  "Reflective surface inspection",
  "Camera calibration",
  "Lens setup",
] as const;

export const ACC_REFERENCE: HardwareReference[] = [
  {
    id: "acc-filt-01",
    model: "IOO-ACC-FILT-01",
    name: "Bandpass Filter — 660 nm",
    summary:
      "Screw-in bandpass filter to isolate red illumination and reject ambient light.",
    productType: "Optical filter",
    tags: ["660 nm", "Bandpass"],
    applications: ["OCR", "Measurement"],
    imageUrl: CATEGORY_IMAGES.opticalAccessories,
    specs: [
      ["Center", "660 nm"],
      ["Sizes", "M25.5 / M27 / M30.5"],
    ],
    attrs: {
      size: ["M25.5", "M27", "M30.5"],
      fn: ["Wavelength control", "Glare reduction"],
    },
  },
  {
    id: "acc-pol-01",
    model: "IOO-ACC-POL-01",
    name: "Linear Polarizer",
    summary:
      "Linear polarizer for cutting glare on glossy and reflective surfaces.",
    productType: "Polarizer",
    tags: ["Linear", "Anti-glare"],
    applications: ["Reflective surface inspection", "OCR"],
    imageUrl: CATEGORY_IMAGES.opticalAccessories,
    specs: [
      ["Type", "Linear"],
      ["Sizes", "M27 / M30.5 / M42"],
    ],
    attrs: {
      size: ["M27", "M30.5", "M42"],
      fn: ["Glare reduction"],
    },
  },
  {
    id: "acc-diff-01",
    model: "IOO-ACC-DIFF-01",
    name: "Diffuser Sheet",
    summary:
      "Optical diffuser sheet for softening bar / ring lighting on specular parts.",
    productType: "Diffuser",
    tags: ["Diffuser", "Softbox"],
    applications: ["Reflective surface inspection"],
    imageUrl: CATEGORY_IMAGES.opticalAccessories,
    specs: [
      ["Sheet", "200 × 200 mm"],
      ["Transmission", "~60%"],
    ],
    attrs: { size: ["Custom"], fn: ["Glare reduction"] },
  },
  {
    id: "acc-cal-01",
    model: "IOO-ACC-CAL-01",
    name: "Dot Grid Calibration Target",
    summary:
      "Precision dot-grid target for camera / lens calibration and distortion correction.",
    productType: "Calibration target",
    tags: ["Dot grid", "Calibration"],
    applications: ["Camera calibration", "Measurement"],
    imageUrl: CATEGORY_IMAGES.opticalAccessories,
    specs: [
      ["Grid", "0.5 mm dots"],
      ["Size", "100 × 100 mm"],
    ],
    attrs: { size: ["Custom"], fn: ["Calibration"] },
  },
  {
    id: "acc-check-01",
    model: "IOO-ACC-CHK-01",
    name: "Checkerboard Target",
    summary:
      "Standard checkerboard for OpenCV-style camera calibration and lens distortion checks.",
    productType: "Checkerboard",
    tags: ["Checkerboard", "OpenCV"],
    applications: ["Camera calibration", "Lens setup"],
    imageUrl: CATEGORY_IMAGES.opticalAccessories,
    specs: [
      ["Squares", "10 mm"],
      ["Size", "200 × 150 mm"],
    ],
    attrs: { size: ["Custom"], fn: ["Calibration"] },
  },
  {
    id: "acc-adp-01",
    model: "IOO-ACC-ADP-01",
    name: "C-mount to CS-mount Adapter",
    summary:
      "Precision adapter for pairing C-mount lenses with CS-mount cameras.",
    productType: "Lens adapter",
    tags: ["C↔CS", "Adapter"],
    applications: ["Lens setup"],
    imageUrl: CATEGORY_IMAGES.opticalAccessories,
    specs: [
      ["From", "C-mount"],
      ["To", "CS-mount"],
    ],
    attrs: { size: ["C-mount"], fn: ["Spacing / focus adjustment"] },
  },
  {
    id: "acc-spc-01",
    model: "IOO-ACC-SPC-01",
    name: "Extension Ring Set — C-mount",
    summary:
      "Extension rings for shortening working distance and enabling macro imaging.",
    productType: "Spacer / extension ring",
    tags: ["Extension", "Macro"],
    applications: ["Lens setup", "Measurement"],
    imageUrl: CATEGORY_IMAGES.opticalAccessories,
    specs: [
      ["Set", "0.5 / 1 / 5 / 10 mm"],
      ["Thread", "C-mount"],
    ],
    attrs: { size: ["C-mount"], fn: ["Spacing / focus adjustment"] },
  },
  {
    id: "acc-win-01",
    model: "IOO-ACC-WIN-01",
    name: "Protective Front Window",
    summary:
      "AR-coated glass window to protect optics from dust, oil mist, and washdown spray.",
    productType: "Protective window",
    tags: ["AR coated", "Protection"],
    applications: ["Lens setup"],
    imageUrl: CATEGORY_IMAGES.opticalAccessories,
    specs: [
      ["Sizes", "M27 / M30.5 / M42"],
      ["Coating", "Broadband AR"],
    ],
    attrs: { size: ["M27", "M30.5", "M42"], fn: ["Protection"] },
  },
];
