export type AngleSet = { h: string; v: string; d: string };

export type LensModel = {
  code: string;
  series: "WL-117" | "WL-230";
  focalLengthMm: number;
  maxSensorFormat: string;
  imageCircleMm: string;
  resolutionMp: number;
  fNo: string;
  minWorkingDistanceMm: number;
  /** Datasheet minimum focus distance, when it differs from the series table. */
  datasheetFocusDistanceMm: number;
  mount: string;
  filterThread: string;
  maxSensorSize: string;
  distortion: string;
  relativeIllumination: string | null;
  /** Horizontal, vertical, and diagonal angles by picture size. */
  angles: Array<{ picture: string } & AngleSet>;
};

export const LENS_SERIES = [
  {
    id: "WL-117" as const,
    title: "WL-117 series",
    summary:
      "Fixed focal length C-mount lenses for sensors up to 1/1.7 inch. Focal lengths 8 mm to 50 mm, rated for 12 megapixels and 1.85 μm pixels, up to 270 line pairs per millimetre.",
    sensors: "Up to 1/1.7 inch. Compatible camera sensors include IMX226, IMX430, IMX433, and GMAX4002.",
  },
  {
    id: "WL-230" as const,
    title: "WL-230 series",
    summary:
      "Fixed focal length C-mount lenses for sensors up to 2/3 inch, with a 4.5 mm model for 1/1.8 inch. Rated for 10 megapixels and 2.5 μm pixels. Focal lengths 4.5 mm to 75 mm.",
    sensors: "Compatible camera sensors include GMAX2509, IMX536, IMX537, GMAX2505, and IMX252.",
  },
];

export const LENSES: LensModel[] = [
  {
    code: "WL-117-0828",
    series: "WL-117",
    focalLengthMm: 8,
    maxSensorFormat: '1/1.7"',
    imageCircleMm: "9.4",
    resolutionMp: 12,
    fNo: "2.8–16",
    minWorkingDistanceMm: 75,
    datasheetFocusDistanceMm: 75,
    mount: "C-mount",
    filterThread: "M27.0 P0.5",
    maxSensorSize: "Φ9.4 (1/1.7 inch)",
    distortion: "<0.12%",
    relativeIllumination: "73%",
    angles: [
      { picture: '1/1.7"', h: "49.64°", v: "38.4°", d: "60.17°" },
      { picture: '1/1.8"', h: "49.3°", v: "34.0°", d: "58.5°" },
      { picture: '1/2"', h: "43.5°", v: "33.2°", d: "53.4°" },
    ],
  },
  {
    code: "WL-117-1228",
    series: "WL-117",
    focalLengthMm: 12,
    maxSensorFormat: '1/1.7"',
    imageCircleMm: "9.4",
    resolutionMp: 12,
    fNo: "2.8–16",
    minWorkingDistanceMm: 110,
    datasheetFocusDistanceMm: 110,
    mount: "C-mount",
    filterThread: "M27.0 P0.5",
    maxSensorSize: "Φ9.4 (1/1.7 inch)",
    distortion: "<0.2%",
    relativeIllumination: null,
    angles: [
      { picture: '1/1.7"', h: "34.74°", v: "26.56°", d: "42.71°" },
      { picture: '1/1.8"', h: "34.4°", v: "23.4°", d: "41.2°" },
      { picture: '1/2"', h: "30.2°", v: "22.8°", d: "37.2°" },
    ],
  },
  {
    code: "WL-117-1628",
    series: "WL-117",
    focalLengthMm: 16,
    maxSensorFormat: '1/1.7"',
    imageCircleMm: "9.4",
    resolutionMp: 12,
    fNo: "2.8–16",
    minWorkingDistanceMm: 110,
    datasheetFocusDistanceMm: 110,
    mount: "C-mount",
    filterThread: "M27.0 P0.5",
    maxSensorSize: "Φ9.4 (1/1.7 inch)",
    distortion: "<0.06%",
    relativeIllumination: null,
    angles: [
      { picture: '1/1.7"', h: "25.94°", v: "19.72°", d: "32.14°" },
      { picture: '1/1.8"', h: "25.7°", v: "17.5°", d: "31°" },
      { picture: '1/2"', h: "22.3°", v: "16.9°", d: "28.0°" },
    ],
  },
  {
    code: "WL-117-2528",
    series: "WL-117",
    focalLengthMm: 25,
    maxSensorFormat: '1/1.7"',
    imageCircleMm: "9.4",
    resolutionMp: 12,
    fNo: "2.8–16",
    minWorkingDistanceMm: 150,
    datasheetFocusDistanceMm: 110,
    mount: "C-mount",
    filterThread: "M27.0 P0.5",
    maxSensorSize: "Φ9.4 (1/1.7 inch)",
    distortion: "<0.15%",
    relativeIllumination: null,
    angles: [
      { picture: '1/1.7"', h: "16.51°", v: "12.50°", d: "20.60°" },
      { picture: '1/1.8"', h: "16.35°", v: "10.96°", d: "19.82°" },
      { picture: '1/2"', h: "14.22°", v: "10.69°", d: "17.73°" },
    ],
  },
  {
    code: "WL-117-3528",
    series: "WL-117",
    focalLengthMm: 35,
    maxSensorFormat: '1/1.7"',
    imageCircleMm: "9.4",
    resolutionMp: 12,
    fNo: "2.8–16",
    minWorkingDistanceMm: 200,
    datasheetFocusDistanceMm: 200,
    mount: "C-mount",
    filterThread: "M27.0 P0.5",
    maxSensorSize: "Φ9.4 (1/1.7 inch)",
    distortion: "<0.05%",
    relativeIllumination: null,
    angles: [
      { picture: '1/1.7"', h: "11.44°", v: "8.64°", d: "14.32°" },
      { picture: '1/1.8"', h: "11.3°", v: "7.6°", d: "13.8°" },
      { picture: '1/2"', h: "9.8°", v: "7.4°", d: "12.3°" },
    ],
  },
  {
    code: "WL-117-5028",
    series: "WL-117",
    focalLengthMm: 50,
    maxSensorFormat: '1/1.7"',
    imageCircleMm: "9.4",
    resolutionMp: 12,
    fNo: "2.8–16",
    minWorkingDistanceMm: 300,
    datasheetFocusDistanceMm: 300,
    mount: "C-mount",
    filterThread: "M27.0 P0.5",
    maxSensorSize: "Φ9.4 (1/1.7 inch)",
    distortion: "<0.03%",
    relativeIllumination: null,
    angles: [
      { picture: '1/1.7"', h: "8.07°", v: "6.1°", d: "10.11°" },
      { picture: '1/1.8"', h: "8.0°", v: "5.4°", d: "9.7°" },
      { picture: '1/2"', h: "7.0°", v: "5.2°", d: "8.7°" },
    ],
  },
  {
    code: "WL-230-04514",
    series: "WL-230",
    focalLengthMm: 4.5,
    maxSensorFormat: '1/1.8"',
    imageCircleMm: "8.83",
    resolutionMp: 10,
    fNo: "1.4–16",
    minWorkingDistanceMm: 50,
    datasheetFocusDistanceMm: 50,
    mount: "C-mount",
    filterThread: "M72 P0.75",
    maxSensorSize: "Φ9.2 (1/1.8 inch)",
    distortion: "<0.91%",
    relativeIllumination: null,
    angles: [{ picture: '1/1.8"', h: "78.54°", v: "57.43°", d: "88.00°" }],
  },
  {
    code: "WL-230-1214",
    series: "WL-230",
    focalLengthMm: 12,
    maxSensorFormat: '2/3"',
    imageCircleMm: "11.8",
    resolutionMp: 10,
    fNo: "1.4–16",
    minWorkingDistanceMm: 50,
    datasheetFocusDistanceMm: 50,
    mount: "C-mount",
    filterThread: "M34 P0.5",
    maxSensorSize: "Φ11 (2/3 inch)",
    distortion: "<0.19%",
    relativeIllumination: "47.6%",
    angles: [{ picture: '2/3"', h: "37.95°", v: "32.39°", d: "48.34°" }],
  },
  {
    code: "WL-230-1614",
    series: "WL-230",
    focalLengthMm: 16,
    maxSensorFormat: '2/3"',
    imageCircleMm: "11.6",
    resolutionMp: 10,
    fNo: "1.4–16",
    minWorkingDistanceMm: 100,
    datasheetFocusDistanceMm: 100,
    mount: "C-mount",
    filterThread: "M34 P0.5",
    maxSensorSize: "Φ11 (2/3 inch)",
    distortion: "<0.18%",
    relativeIllumination: null,
    angles: [{ picture: '2/3"', h: "29.76°", v: "25.30°", d: "38.34°" }],
  },
  {
    code: "WL-230-2514",
    series: "WL-230",
    focalLengthMm: 25,
    maxSensorFormat: '2/3"',
    imageCircleMm: "11.6",
    resolutionMp: 10,
    fNo: "1.4–16",
    minWorkingDistanceMm: 100,
    datasheetFocusDistanceMm: 100,
    mount: "C-mount",
    filterThread: "M34 P0.5",
    maxSensorSize: "Φ11 (2/3 inch)",
    distortion: "<0.07%",
    relativeIllumination: null,
    angles: [{ picture: '2/3"', h: "17.31°", v: "14.65°", d: "22.57°" }],
  },
  {
    code: "WL-230-3516",
    series: "WL-230",
    focalLengthMm: 35,
    maxSensorFormat: '2/3"',
    imageCircleMm: "11.4",
    resolutionMp: 10,
    fNo: "1.6–16",
    minWorkingDistanceMm: 150,
    datasheetFocusDistanceMm: 150,
    mount: "C-mount",
    filterThread: "M30.5 P0.5",
    maxSensorSize: "Φ11 (2/3 inch)",
    distortion: "<0.01%",
    relativeIllumination: null,
    angles: [{ picture: '2/3"', h: "12.13°", v: "10.25°", d: "15.85°" }],
  },
  {
    code: "WL-230-7520",
    series: "WL-230",
    focalLengthMm: 75,
    maxSensorFormat: '2/3"',
    imageCircleMm: "11.4",
    resolutionMp: 10,
    fNo: "2.0–16",
    minWorkingDistanceMm: 400,
    datasheetFocusDistanceMm: 400,
    mount: "C-mount",
    filterThread: "M43 P0.75",
    maxSensorSize: "Φ11 (2/3 inch)",
    distortion: "<0.02%",
    relativeIllumination: null,
    angles: [{ picture: '2/3"', h: "5.99°", v: "5.08°", d: "7.80°" }],
  },
];

export function lensByCode(code: string | undefined): LensModel | undefined {
  if (!code) return undefined;
  const key = code.trim().toUpperCase();
  return LENSES.find((item) => item.code.toUpperCase() === key);
}

export function lensQuoteOption(lens: LensModel): string {
  return `${lens.code} — ${lens.focalLengthMm} mm C-mount lens`;
}
