export interface VisionModel {
  id: string;
  name: string;
  drive: string;
  travel: string;
  repeatability: string;
  load: string;
  envelope: string;
  notes: string;
}

/** Public IOO.PRO names. Supplier catalog codes are not used. */
export const VISION_MODELS: VisionModel[] = [
  {
    id: "IOO-VTP-P180",
    name: "Portable linear-motor platform",
    drive: "Linear motor",
    travel: "180 mm",
    repeatability: "±2 μm",
    load: "5 kg",
    envelope: "518 × 410 × 200 mm, about 22 kg",
    notes: "Instrument case. Camera head with up/down, left/right, and rotation fine adjust.",
  },
  {
    id: "IOO-VTP-P180S",
    name: "Portable linear-motor platform, stowable bracket",
    drive: "Linear motor",
    travel: "180 mm",
    repeatability: "±2 μm",
    load: "5 kg",
    envelope: "535 × 420 × 255 mm, about 24 kg",
    notes: "Camera bracket stores in the case so a set-up can travel without a full re-align.",
  },
  {
    id: "IOO-VTP-P160",
    name: "Portable ball-screw platform",
    drive: "Ball screw",
    travel: "160 mm",
    repeatability: "±0.02 mm",
    load: "10 kg",
    envelope:
      "518 × 410 × 200 mm, about 16 kg. A shorter case (475 × 390 × 220 mm) is also available.",
    notes: "Camera head with up/down and left/right fine adjust.",
  },
  {
    id: "IOO-VTP-P100",
    name: "Opposed-camera portable platform",
    drive: "Ball screw",
    travel: "100 mm",
    repeatability: "±0.02 mm",
    load: "Confirm on quote",
    envelope: "560 × 350 × 235 mm, about 16 kg",
    notes: "Upper and lower camera locks. Lower camera adjusts front/back and left/right.",
  },
  {
    id: "IOO-VTP-D180",
    name: "Desktop platform, part moves",
    drive: "Linear motor",
    travel: "180 mm",
    repeatability: "±2 μm",
    load: "Confirm on quote",
    envelope: "Desktop frame, about 500 × 600 × 875 mm class",
    notes: "The part moves under a fixed camera. PLC and HMI included.",
  },
  {
    id: "IOO-VTP-D400",
    name: "Desktop high-precision platform",
    drive: "Linear motor",
    travel: "400 mm",
    repeatability: "±2 μm",
    load: "Confirm on quote",
    envelope: "730 × 480 × 650 mm, or a shorter 614 × 390 × 650 mm variant",
    notes: "3D camera head. PLC and HMI.",
  },
  {
    id: "IOO-VTP-D1000",
    name: "Long-travel desktop platform",
    drive: "Linear motor",
    travel: "1000 mm",
    repeatability: "±1 μm",
    load: "Confirm on quote",
    envelope: "1330 × 490 × 706 mm",
    notes: "Same control stack as the 400 mm desktop. Use when the part is long.",
  },
  {
    id: "IOO-VTP-D250",
    name: "Compact desktop platform",
    drive: "Linear motor",
    travel: "250 mm",
    repeatability: "±1 μm",
    load: "Confirm on quote",
    envelope: "490 × 470 × 612 mm",
    notes: "Camera mount adjusts height and rotation.",
  },
  {
    id: "IOO-VTP-F380",
    name: "Floor-standing platform",
    drive: "Linear motor",
    travel: "380 mm",
    repeatability: "±1 μm",
    load: "Confirm on quote",
    envelope: "640 × 590 × 1300 mm",
    notes: "Floor frame. Camera mount adjusts height and rotation.",
  },
  {
    id: "IOO-VTP-XYZ",
    name: "Multi-axis station",
    drive: "Linear motor or ball screw, per axis",
    travel: "Quoted per axis. Examples: XY 180 × 180 mm, or floor XYZ 350 / 300 / 300 mm.",
    repeatability: "±1 μm on the compact XY example; ±0.5 μm on the floor XYZ example",
    load: "Confirm on quote",
    envelope: "Depends on axis travel",
    notes:
      "XYZ, gantry, and line-scan stations are quoted as a set. Tell us the part size and which axes must move.",
  },
];

export const VISION_MODEL_OPTIONS = [
  ...VISION_MODELS.map((model) => `${model.id} — ${model.name}`),
  "Not sure yet — recommend a platform",
];

export function visionOptionFor(modelId: string | undefined): string {
  if (!modelId) return VISION_MODEL_OPTIONS[0];
  const match = VISION_MODEL_OPTIONS.find((option) => option.startsWith(modelId));
  return match ?? VISION_MODEL_OPTIONS[0];
}

export const VISION_SPEC_NEEDED = [
  "Unbranded IOO.PRO specification PDF covering the portable, desktop, floor, and multi-axis families",
  "Per-model outline drawing (envelope, camera-head travel, and mounting hole pattern)",
  "US wiring note for 208/240 V input, and the 110 V option where it is offered",
  "PLC I/O list: trigger, encoder, 24 V, and spare inputs/outputs",
  "Load rating for the opposed-camera portable and the desktop/floor frames",
];
