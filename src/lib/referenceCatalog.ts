/**
 * IOO PRO reference catalog — curated examples for cameras and lenses.
 *
 * These entries are review/quote-only reference. Brand or model text shown
 * is illustrative for engineering discussion. No inventory, pricing, lead
 * time, or compatibility is guaranteed from this file.
 */

export interface CameraReference {
  id: string;
  model: string;
  name: string;
  type: string;
  interface: string;
  resolution: string;
  sensor: string;
  frameRate: string;
  shutter: string;
  mount: string;
  summary: string;
  reviewNote?: string;
}

export interface LensReference {
  id: string;
  model: string;
  name: string;
  type: string;
  focalLength: string;
  sensorFormat: string;
  imageCircle: string;
  workingDistance: string;
  mount: string;
  summary: string;
  reviewNote?: string;
}

export const CAMERA_REFERENCE: CameraReference[] = [
  {
    id: "cam-2mp-gige",
    model: "REF-CAM-2MP-GIGE",
    name: "2 MP GigE area-scan (general inspection)",
    type: "Area-scan",
    interface: "GigE Vision",
    resolution: "1920 × 1200",
    sensor: "1/1.7\" CMOS, 4.5 µm pixel",
    frameRate: "60 fps",
    shutter: "Global",
    mount: "C-mount",
    summary:
      "General-purpose 2 MP area-scan reference for presence/absence, dimensioning, and OCR at moderate speeds.",
    reviewNote: "Confirm lens image circle and pixel-per-feature target with IOO before selection.",
  },
  {
    id: "cam-5mp-usb3",
    model: "REF-CAM-5MP-USB3",
    name: "5 MP USB3 area-scan (high resolution)",
    type: "Area-scan",
    interface: "USB3 Vision",
    resolution: "2448 × 2048",
    sensor: "2/3\" CMOS, 3.45 µm pixel",
    frameRate: "35 fps",
    shutter: "Global",
    mount: "C-mount",
    summary:
      "Higher-resolution reference for defect detection and fine-feature inspection at shorter cable runs.",
    reviewNote: "USB3 cable length and host bandwidth reviewed per deployment.",
  },
  {
    id: "cam-12mp-10gige",
    model: "REF-CAM-12MP-10G",
    name: "12 MP 10 GigE area-scan (large FOV)",
    type: "Area-scan",
    interface: "10 GigE Vision",
    resolution: "4096 × 3000",
    sensor: "1.1\" CMOS, 3.45 µm pixel",
    frameRate: "42 fps",
    shutter: "Global",
    mount: "M42",
    summary:
      "Large-FOV reference for high-resolution surface and dimensional inspection.",
    reviewNote: "Confirm host NIC, switch, and cable spec with IOO.",
  },
  {
    id: "cam-line-8k",
    model: "REF-CAM-LS-8K",
    name: "8k mono line-scan (web / continuous)",
    type: "Line-scan",
    interface: "CoaXPress",
    resolution: "8192 px, 1 line",
    sensor: "CMOS, 7.0 µm pixel",
    frameRate: "80 kHz line rate",
    shutter: "—",
    mount: "M72",
    summary:
      "Reference line-scan for continuous web, print, and moving-surface inspection at high line rates.",
    reviewNote: "Encoder trigger, lighting geometry, and lens F-mount reviewed together.",
  },
];

export const LENS_REFERENCE: LensReference[] = [
  {
    id: "lens-fa-25",
    model: "REF-LENS-FA-25",
    name: "25 mm fixed-focal FA lens",
    type: "Fixed-focal (FA)",
    focalLength: "25 mm",
    sensorFormat: "2/3\"",
    imageCircle: "11 mm",
    workingDistance: "200–1000 mm typical",
    mount: "C-mount",
    summary:
      "General-purpose fixed-focal lens reference for area-scan cameras up to 2/3\" sensors.",
    reviewNote: "Confirm resolving power and iris setting with IOO for target pixel size.",
  },
  {
    id: "lens-fa-50",
    model: "REF-LENS-FA-50",
    name: "50 mm fixed-focal FA lens",
    type: "Fixed-focal (FA)",
    focalLength: "50 mm",
    sensorFormat: "1.1\"",
    imageCircle: "17.5 mm",
    workingDistance: "300–1500 mm typical",
    mount: "C-mount",
    summary:
      "Longer focal reference for higher-resolution sensors and tighter FOV inspection.",
  },
  {
    id: "lens-tc-0.5x",
    model: "REF-LENS-TC-05X",
    name: "0.5× bi-telecentric lens",
    type: "Telecentric",
    focalLength: "0.5× magnification",
    sensorFormat: "2/3\"",
    imageCircle: "11 mm",
    workingDistance: "Fixed telecentric range",
    mount: "C-mount",
    summary:
      "Bi-telecentric reference for precision dimensional measurement of small parts.",
    reviewNote: "Depth of field and part height reviewed vs. telecentric range.",
  },
  {
    id: "lens-macro-1x",
    model: "REF-LENS-MACRO-1X",
    name: "1× macro lens",
    type: "Macro",
    focalLength: "≈75 mm eq., 1× mag",
    sensorFormat: "1.1\"",
    imageCircle: "17.5 mm",
    workingDistance: "≈100 mm typical",
    mount: "C-mount",
    summary:
      "Macro reference for fine-feature and small-defect inspection at 1× magnification.",
  },
];
