/**
 * IOO PRO reference catalog — curated examples for cameras and lenses.
 *
 * All entries are review/quote-only reference. Model text is illustrative for
 * engineering discussion. No inventory, pricing, lead time, warranty, or fit
 * is guaranteed from this file. IOO engineering confirms final selection.
 *
 * Image system: every entry has an optional `imageUrl`. When absent, the UI
 * falls back to a clean IOO placeholder via `resolveCatalogImage`. Real
 * product photography can be swapped in by updating `imageUrl` here — no
 * page component changes needed. Structure kept close to Shopify's product
 * media shape (name, model, imageUrl, tags, specs) for future migration.
 */

export interface CameraReference {
  id: string;
  model: string;
  name: string;
  type:
    | "Area-scan"
    | "Line-scan"
    | "SWIR"
    | "Compact"
    | "Board-level"
    | "Smart camera";
  interface: "USB3" | "GigE" | "5GigE" | "10 GigE" | "CoaXPress" | "Camera Link";
  resolutionMP: number; // effective megapixels for filtering
  resolution: string; // display text
  sensor: string;
  sensorFormat: '1/3"' | '1/2"' | '2/3"' | '1"' | '1.1"' | 'APS-C' | 'Line';
  frameRate: string;
  frameRateClass: "Standard" | "High-speed" | "Ultra-high-speed";
  colorMode: "Mono" | "Color";
  shutter: string;
  mount: string;
  applications: string[];
  tags: string[];
  imageUrl?: string;
  summary: string;
  reviewNote?: string;
}

export interface LensReference {
  id: string;
  model: string;
  name: string;
  type:
    | "Fixed focal length"
    | "Telecentric"
    | "Macro"
    | "Zoom"
    | "Line scan"
    | "SWIR";
  focalLengthMM: number | null; // null for telecentric/zoom
  focalLength: string;
  mount: "C-mount" | "CS-mount" | "F-mount" | "M12" | "M42" | "M58" | "M72";
  sensorFormat: '1/2"' | '2/3"' | '1"' | '1.1"' | 'APS-C' | 'Line scan';
  imageCircle: string;
  workingDistanceClass: "Short" | "Medium" | "Long" | "Telecentric";
  workingDistance: string;
  applications: string[];
  tags: string[];
  imageUrl?: string;
  summary: string;
  reviewNote?: string;
}

export const CAMERA_REFERENCE: CameraReference[] = [
  {
    id: "cam-2mp-gige",
    model: "REF-CAM-2MP-GIGE",
    name: "2 MP GigE area-scan (general inspection)",
    type: "Area-scan",
    interface: "GigE",
    resolutionMP: 2,
    resolution: "1920 × 1200",
    sensor: '1/1.7" CMOS, 4.5 µm pixel',
    sensorFormat: '2/3"',
    frameRate: "60 fps",
    frameRateClass: "Standard",
    colorMode: "Mono",
    shutter: "Global",
    mount: "C-mount",
    applications: ["Inspection", "OCR", "Measurement"],
    tags: ["general purpose", "gige", "global shutter"],
    summary:
      "General-purpose 2 MP area-scan for presence/absence, dimensioning, and OCR at moderate speeds.",
    reviewNote:
      "Confirm lens image circle and pixel-per-feature target with IOO before selection.",
  },
  {
    id: "cam-5mp-usb3",
    model: "REF-CAM-5MP-USB3",
    name: "5 MP USB3 area-scan (high resolution)",
    type: "Area-scan",
    interface: "USB3",
    resolutionMP: 5,
    resolution: "2448 × 2048",
    sensor: '2/3" CMOS, 3.45 µm pixel',
    sensorFormat: '2/3"',
    frameRate: "35 fps",
    frameRateClass: "Standard",
    colorMode: "Color",
    shutter: "Global",
    mount: "C-mount",
    applications: ["Inspection", "Measurement", "Robotics"],
    tags: ["desktop", "usb3", "color"],
    summary:
      "Higher-resolution reference for defect detection and fine-feature inspection at shorter cable runs.",
    reviewNote: "USB3 cable length and host bandwidth reviewed per deployment.",
  },
  {
    id: "cam-12mp-10gige",
    model: "REF-CAM-12MP-10G",
    name: "12 MP 10 GigE area-scan (large FOV)",
    type: "Area-scan",
    interface: "10 GigE",
    resolutionMP: 12,
    resolution: "4096 × 3000",
    sensor: '1.1" CMOS, 3.45 µm pixel',
    sensorFormat: '1.1"',
    frameRate: "42 fps",
    frameRateClass: "High-speed",
    colorMode: "Mono",
    shutter: "Global",
    mount: "M42",
    applications: ["Inspection", "Measurement"],
    tags: ["large fov", "10gige", "high resolution"],
    summary: "Large-FOV reference for high-resolution surface and dimensional inspection.",
    reviewNote: "Confirm host NIC, switch, and cable spec with IOO.",
  },
  {
    id: "cam-line-8k",
    model: "REF-CAM-LS-8K",
    name: "8k mono line-scan (web / continuous)",
    type: "Line-scan",
    interface: "CoaXPress",
    resolutionMP: 8,
    resolution: "8192 px × 1 line",
    sensor: "CMOS, 7.0 µm pixel",
    sensorFormat: "Line",
    frameRate: "80 kHz line rate",
    frameRateClass: "Ultra-high-speed",
    colorMode: "Mono",
    shutter: "—",
    mount: "M72",
    applications: ["Inspection", "High speed"],
    tags: ["web", "print", "continuous", "coaxpress"],
    summary:
      "Line-scan for continuous web, print, and moving-surface inspection at high line rates.",
    reviewNote: "Encoder trigger, lighting geometry, and lens F-mount reviewed together.",
  },
  {
    id: "cam-compact-3mp",
    model: "REF-CAM-3MP-CMP",
    name: "3 MP compact GigE (space-constrained)",
    type: "Compact",
    interface: "GigE",
    resolutionMP: 3,
    resolution: "2064 × 1544",
    sensor: '1/1.8" CMOS, 3.45 µm pixel',
    sensorFormat: '1/2"',
    frameRate: "55 fps",
    frameRateClass: "Standard",
    colorMode: "Mono",
    shutter: "Global",
    mount: "C-mount",
    applications: ["Robotics", "Inspection"],
    tags: ["compact", "space constrained", "gige"],
    summary:
      "Compact GigE reference for tight fixture / equipment integration where housing size matters.",
  },
  {
    id: "cam-board-2mp",
    model: "REF-CAM-2MP-BRD",
    name: "2 MP board-level (OEM integration)",
    type: "Board-level",
    interface: "USB3",
    resolutionMP: 2,
    resolution: "1920 × 1200",
    sensor: '1/2.9" CMOS, 2.9 µm pixel',
    sensorFormat: '1/3"',
    frameRate: "120 fps",
    frameRateClass: "High-speed",
    colorMode: "Color",
    shutter: "Global",
    mount: "M12",
    applications: ["Robotics", "Inspection"],
    tags: ["board-level", "equipment integration", "usb3"],
    summary:
      "Board-level reference for equipment / machine integration where cameras sit inside a housing.",
    reviewNote: "Thermal and EMC design reviewed with the integrator.",
  },
  {
    id: "cam-smart-2mp",
    model: "REF-CAM-2MP-SMART",
    name: "2 MP smart camera (on-device processing)",
    type: "Smart camera",
    interface: "GigE",
    resolutionMP: 2,
    resolution: "1920 × 1200",
    sensor: '1/1.7" CMOS, 4.5 µm pixel',
    sensorFormat: '1/2"',
    frameRate: "60 fps",
    frameRateClass: "Standard",
    colorMode: "Mono",
    shutter: "Global",
    mount: "C-mount",
    applications: ["OCR", "Inspection"],
    tags: ["smart camera", "on-device", "compact"],
    summary:
      "Smart camera reference — on-device vision processing for simple OCR and inspection tasks.",
  },
  {
    id: "cam-lowlight-2mp",
    model: "REF-CAM-2MP-LOW",
    name: "2 MP low-light area-scan (BSI CMOS)",
    type: "Area-scan",
    interface: "USB3",
    resolutionMP: 2,
    resolution: "1920 × 1080",
    sensor: '1/1.8" BSI CMOS, 5.86 µm pixel',
    sensorFormat: '2/3"',
    frameRate: "80 fps",
    frameRateClass: "High-speed",
    colorMode: "Mono",
    shutter: "Global",
    mount: "C-mount",
    applications: ["Low light", "Inspection"],
    tags: ["low light", "bsi", "high sensitivity"],
    summary:
      "Reference for low-light or short-exposure inspection where signal-to-noise dominates lens choice.",
  },
  {
    id: "cam-swir-05mp",
    model: "REF-CAM-SWIR-05",
    name: "0.3 MP SWIR camera (900–1700 nm)",
    type: "SWIR",
    interface: "GigE",
    resolutionMP: 1,
    resolution: "640 × 512",
    sensor: "InGaAs, 15 µm pixel",
    sensorFormat: '1/2"',
    frameRate: "60 fps",
    frameRateClass: "Standard",
    colorMode: "Mono",
    shutter: "Global",
    mount: "C-mount",
    applications: ["Inspection"],
    tags: ["swir", "ingaas", "material sorting"],
    summary:
      "SWIR reference for moisture, silicon inspection, and material sorting through opaque plastics.",
    reviewNote: "SWIR lens and lighting must match the sensor band.",
  },
];

export const LENS_REFERENCE: LensReference[] = [
  {
    id: "lens-fa-12",
    model: "REF-LENS-FA-12",
    name: "12 mm fixed-focal FA lens",
    type: "Fixed focal length",
    focalLengthMM: 12,
    focalLength: "12 mm",
    mount: "C-mount",
    sensorFormat: '2/3"',
    imageCircle: "11 mm",
    workingDistanceClass: "Short",
    workingDistance: "100–500 mm typical",
    applications: ["Large FOV", "Inspection"],
    tags: ["wide", "fa", "c-mount"],
    summary: "Wide-FOV fixed-focal reference for short working distance area-scan.",
  },
  {
    id: "lens-fa-16",
    model: "REF-LENS-FA-16",
    name: "16 mm fixed-focal FA lens",
    type: "Fixed focal length",
    focalLengthMM: 16,
    focalLength: "16 mm",
    mount: "C-mount",
    sensorFormat: '2/3"',
    imageCircle: "11 mm",
    workingDistanceClass: "Medium",
    workingDistance: "150–700 mm typical",
    applications: ["Inspection", "OCR"],
    tags: ["fa", "c-mount"],
    summary: "General-purpose fixed-focal for moderate FOV inspection and OCR.",
  },
  {
    id: "lens-fa-25",
    model: "REF-LENS-FA-25",
    name: "25 mm fixed-focal FA lens",
    type: "Fixed focal length",
    focalLengthMM: 25,
    focalLength: "25 mm",
    mount: "C-mount",
    sensorFormat: '2/3"',
    imageCircle: "11 mm",
    workingDistanceClass: "Medium",
    workingDistance: "200–1000 mm typical",
    applications: ["Inspection", "Measurement", "OCR"],
    tags: ["fa", "c-mount", "general purpose"],
    summary: "General-purpose fixed-focal reference for area-scan cameras up to 2/3\" sensors.",
    reviewNote: "Confirm resolving power and iris setting with IOO for target pixel size.",
  },
  {
    id: "lens-fa-35",
    model: "REF-LENS-FA-35",
    name: "35 mm fixed-focal FA lens",
    type: "Fixed focal length",
    focalLengthMM: 35,
    focalLength: "35 mm",
    mount: "C-mount",
    sensorFormat: '1"',
    imageCircle: "16 mm",
    workingDistanceClass: "Long",
    workingDistance: "300–2000 mm typical",
    applications: ["Measurement", "Defect inspection"],
    tags: ["fa", "c-mount"],
    summary: "Longer working-distance fixed-focal for narrower FOV inspection.",
  },
  {
    id: "lens-fa-50",
    model: "REF-LENS-FA-50",
    name: "50 mm fixed-focal FA lens",
    type: "Fixed focal length",
    focalLengthMM: 50,
    focalLength: "50 mm",
    mount: "C-mount",
    sensorFormat: '1.1"',
    imageCircle: "17.5 mm",
    workingDistanceClass: "Long",
    workingDistance: "300–1500 mm typical",
    applications: ["Measurement", "Defect inspection"],
    tags: ["fa", "c-mount", "high resolution"],
    summary: "Longer focal reference for higher-resolution sensors and tighter FOV inspection.",
  },
  {
    id: "lens-tc-05x",
    model: "REF-LENS-TC-05X",
    name: "0.5× bi-telecentric lens",
    type: "Telecentric",
    focalLengthMM: null,
    focalLength: "0.5× magnification",
    mount: "C-mount",
    sensorFormat: '2/3"',
    imageCircle: "11 mm",
    workingDistanceClass: "Telecentric",
    workingDistance: "Fixed telecentric range",
    applications: ["Measurement", "Low distortion"],
    tags: ["telecentric", "bi-telecentric", "precision"],
    summary: "Bi-telecentric reference for precision dimensional measurement of small parts.",
    reviewNote: "Depth of field and part height reviewed vs. telecentric range.",
  },
  {
    id: "lens-tc-1x",
    model: "REF-LENS-TC-1X",
    name: "1× bi-telecentric lens",
    type: "Telecentric",
    focalLengthMM: null,
    focalLength: "1× magnification",
    mount: "C-mount",
    sensorFormat: '1"',
    imageCircle: "16 mm",
    workingDistanceClass: "Telecentric",
    workingDistance: "Fixed telecentric range",
    applications: ["Measurement", "Low distortion"],
    tags: ["telecentric", "1x", "precision"],
    summary: "1× telecentric reference for fine-feature dimensional inspection.",
  },
  {
    id: "lens-macro-1x",
    model: "REF-LENS-MACRO-1X",
    name: "1× macro lens",
    type: "Macro",
    focalLengthMM: null,
    focalLength: "≈75 mm eq., 1× mag",
    mount: "C-mount",
    sensorFormat: '1.1"',
    imageCircle: "17.5 mm",
    workingDistanceClass: "Short",
    workingDistance: "≈100 mm typical",
    applications: ["Defect inspection", "Measurement"],
    tags: ["macro", "fine features"],
    summary: "Macro reference for fine-feature and small-defect inspection at 1× magnification.",
  },
  {
    id: "lens-zoom",
    model: "REF-LENS-ZOOM-18-108",
    name: "18–108 mm zoom lens",
    type: "Zoom",
    focalLengthMM: null,
    focalLength: "18–108 mm",
    mount: "C-mount",
    sensorFormat: '2/3"',
    imageCircle: "11 mm",
    workingDistanceClass: "Medium",
    workingDistance: "300–1500 mm typical",
    applications: ["Inspection"],
    tags: ["zoom", "flexible"],
    summary:
      "Zoom lens reference for lab, R&D, and pilot lines where FOV is not yet fixed.",
    reviewNote: "Zoom lenses are typically not used in final production fixtures.",
  },
  {
    id: "lens-linescan-f",
    model: "REF-LENS-LS-F70",
    name: "70 mm line-scan lens (F-mount)",
    type: "Line scan",
    focalLengthMM: 70,
    focalLength: "70 mm",
    mount: "F-mount",
    sensorFormat: "Line scan",
    imageCircle: "62 mm",
    workingDistanceClass: "Long",
    workingDistance: "500–2000 mm typical",
    applications: ["Inspection", "Large FOV"],
    tags: ["line scan", "f-mount", "web"],
    summary: "Line-scan lens reference for high-line-rate web and print inspection.",
  },
  {
    id: "lens-swir-25",
    model: "REF-LENS-SWIR-25",
    name: "25 mm SWIR lens (900–1700 nm)",
    type: "SWIR",
    focalLengthMM: 25,
    focalLength: "25 mm",
    mount: "C-mount",
    sensorFormat: '1/2"',
    imageCircle: "8 mm",
    workingDistanceClass: "Medium",
    workingDistance: "200–1000 mm typical",
    applications: ["Inspection"],
    tags: ["swir", "ingaas"],
    summary: "SWIR-corrected lens reference matched to InGaAs SWIR sensors.",
  },
];
