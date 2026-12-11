export type CalibrationTarget = {
  code: string;
  substrate: string;
  coating: string;
  overallSize: string;
  activeArea: string;
  checker: string;
  array: string;
  featureAccuracy: string;
};

export const TARGETS: CalibrationTarget[] = [
  {
    code: "WL-CT-15-0.5",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "15 × 15 mm",
    activeArea: "6 × 4.5 mm",
    checker: "0.5 × 0.5 mm",
    array: "9 × 12",
    featureAccuracy: "1 μm",
  },
  {
    code: "WL-CT-15-0.75",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "15 × 15 mm",
    // Stored as published. The 0.75 mm checker on a 9 × 12 array would be 9 × 6.75 mm.
    activeArea: "9 × 0.75 mm",
    checker: "0.75 × 0.75 mm",
    array: "9 × 12",
    featureAccuracy: "1 μm",
  },
  {
    code: "WL-CT-15-1.0",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "15 × 15 mm",
    activeArea: "12 × 9 mm",
    checker: "1.0 × 1.0 mm",
    array: "9 × 12",
    featureAccuracy: "1 μm",
  },
  {
    code: "WL-CT-15-1.5",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "15 × 15 mm",
    activeArea: "18 × 13.5 mm",
    checker: "1.5 × 1.5 mm",
    array: "9 × 12",
    featureAccuracy: "1 μm",
  },
  {
    code: "WL-CT-030-2.0",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "30 × 30 mm",
    activeArea: "26 × 24 mm",
    checker: "2.0 × 2.0 mm",
    array: "13 × 12",
    featureAccuracy: "1 μm",
  },
  {
    code: "WL-CT-045-3.0",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "45 × 45 mm",
    activeArea: "39 × 36 mm",
    checker: "3.0 × 3.0 mm",
    array: "13 × 12",
    featureAccuracy: "1 μm",
  },
  {
    code: "WL-CT-060-4.0",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "60 × 60 mm",
    activeArea: "52 × 48 mm",
    checker: "4.0 × 4.0 mm",
    array: "13 × 12",
    featureAccuracy: "1 μm",
  },
  {
    code: "WL-CT-76-5.0",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "76 × 70 mm",
    activeArea: "65 × 60 mm",
    checker: "5.0 × 5.0 mm",
    array: "13 × 12",
    featureAccuracy: "1 μm",
  },
  {
    code: "WL-CT-88-6.0",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "88 × 88 mm",
    activeArea: "78 × 72 mm",
    checker: "6.0 × 6.0 mm",
    array: "13 × 12",
    featureAccuracy: "1 μm",
  },
  {
    code: "WL-CT-111-8.0",
    substrate: "Soda lime glass",
    coating: "Brown chrome",
    overallSize: "111 × 106 mm",
    activeArea: "104 × 96 mm",
    checker: "8.0 × 8.0 mm",
    array: "13 × 12",
    featureAccuracy: "1 μm",
  },
];

/** Process and material specification shared by the checkerboard targets. */
export const TARGET_SPEC_ROWS: Array<{ label: string; value: string }> = [
  { label: "Pattern process", value: "Laser writing" },
  { label: "Minimum feature size accuracy", value: "1 μm / 0.7 μm (square, checker, line width, or dot)" },
  { label: "Feature accuracy, overall", value: "±1 μm" },
  { label: "Glass substrate", value: "Soda lime glass (float glass)" },
  { label: "Transmission at 550 nm", value: ">90%" },
  { label: "Thermal expansion (20–200 °C)", value: "<80×10⁻⁷/K" },
  { label: "Expansion ratio (20–200 °C)", value: "0.00085% (8.5 μm per °C on 1 m)" },
  { label: "Bright chrome reflectivity", value: "<66% at 550 nm; <73% at 650 nm; <68% at 750 nm" },
  { label: "Brown chrome reflectivity", value: "<6% at 550 nm; <17% at 650 nm; <23% at 750 nm" },
  { label: "Blue chrome reflectivity", value: "<13.4% at 550 nm; <1.8% at 650 nm; <2.67% at 750 nm" },
  { label: "Coating thickness", value: "Bright chrome 120 nm (±0.20 nm); brown chrome 100 nm (±0.20 nm); blue chrome 120 nm (±0.20 nm)" },
  { label: "Optical density", value: "Bright chrome >3; brown chrome >3; blue chrome >4.5" },
  { label: "Surface flatness", value: "<5 μm under 100 mm; <20 μm under 200 mm; <50 μm over 200 mm" },
  { label: "Surface roughness", value: "<0.025 μm" },
  { label: "Thickness options", value: "1.6 mm (±0.3 mm); 2.3 mm (±0.3 mm); 3.0 mm (±0.3 mm); 4.8 mm (±0.3 mm)" },
  { label: "White background", value: "Minimum line/space 10 μm, thickness 40 μm, white coating on the back" },
  { label: "Positive / negative", value: "Positive: opaque pattern, clear background. Negative: clear pattern, opaque background." },
  { label: "Frosted back", value: "Available on request" },
  { label: "Overall size range", value: "Minimum 4 × 4 mm; maximum 800 × 960 mm (±0.1 mm)" },
  { label: "Outline", value: "Square, oval, round, or a laser-cut shape. Holes, chamfers, angles, and corners are available." },
];

export function targetByCode(code: string | undefined): CalibrationTarget | undefined {
  if (!code) return undefined;
  const key = code.trim().toUpperCase();
  return TARGETS.find((item) => item.code.toUpperCase() === key);
}

export function targetQuoteOption(target: CalibrationTarget): string {
  return `${target.code} — checkerboard target ${target.overallSize}`;
}
