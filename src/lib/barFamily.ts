/**
 * IOO Bar Light family: public display names + grouping.
 * These labels are IOO-only customer-facing names. Do not expose source codes.
 */

export const BAR_DISPLAY_NAMES: Record<string, string> = {
  "lbrx-series": "IOO Standard Linear Bar Light",
  "hlbrx-series": "IOO High-Uniformity Linear Bar Light",
  "lbrx2-series": "IOO Enhanced-Intensity Linear Bar Light",
  "mlbx2-series": "IOO High-Intensity Compact Bar Light",
  "lbs-series": "IOO High-Density Linear Bar Light",
  "lbm-series": "IOO Low-Profile Compact Bar Light",
  "hdlb-series": "IOO High-Power Tube Bar Light",
  "hlbs3-series": "IOO High-Power Compact Bar Light",
  "lbrq-series": "IOO Square-FOV Multi-Bar Light",
  "lbq-series": "IOO High-Density Square-FOV Bar Light",
  "lbmq-series": "IOO Compact Square-FOV Bar Light",
  "mlbq-series": "IOO Multi-Color Square-FOV Bar Light",
  "hdlbq-series": "IOO High-Power Large-Area Bar Light",
  "hlbq3-series": "IOO High-Power Compact Square-FOV Bar Light",
};

export function getBarDisplayName(slug: string | null | undefined): string | null {
  if (!slug) return null;
  return BAR_DISPLAY_NAMES[slug.toLowerCase()] ?? null;
}

export interface BarFamilyGroup {
  id: string;
  title: string;
  opticalRole: string;
  applications: string;
  slugs: string[];
}

export const BAR_FAMILY_GROUPS: BarFamilyGroup[] = [
  {
    id: "standard-linear",
    title: "Standard Linear Bars",
    opticalRole: "Directional, uniform linear illumination.",
    applications: "Surface inspection, edge enhancement, conveyor scanning.",
    slugs: ["lbrx-series", "hlbrx-series", "lbrx2-series"],
  },
  {
    id: "high-intensity",
    title: "High-Intensity Bars",
    opticalRole: "Higher radiant flux for fast-moving or strobed inspection.",
    applications: "High-speed lines, low-contrast surface defects.",
    slugs: ["mlbx2-series", "lbs-series"],
  },
  {
    id: "compact",
    title: "Compact Bars",
    opticalRole: "Low-profile illumination for constrained mounting space.",
    applications: "In-line stations, robot end-effectors, tight enclosures.",
    slugs: ["lbm-series", "mlbx2-series"],
  },
  {
    id: "high-power-tube",
    title: "High-Power Tube Bars",
    opticalRole: "Long-throw linear illumination over extended working distance.",
    applications: "Wide conveyors, large-format web inspection.",
    slugs: ["hdlb-series", "hlbs3-series"],
  },
  {
    id: "square-fov-multi",
    title: "Square-FOV Multi-Bars",
    opticalRole: "Four-side bar arrangement for uniform square field illumination.",
    applications: "Pallet inspection, multi-angle defect review, OCR on flat parts.",
    slugs: ["lbrq-series", "lbq-series", "lbmq-series", "mlbq-series"],
  },
  {
    id: "high-power-square-fov",
    title: "High-Power Square-FOV Bars",
    opticalRole: "High-output square-field illumination for large areas.",
    applications: "Large parts, automotive body panels, agricultural sorting.",
    slugs: ["hdlbq-series", "hlbq3-series"],
  },
];
