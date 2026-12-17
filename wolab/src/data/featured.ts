/**
 * Homepage flagship platforms.
 * Leave promoBadge and promoNote unset until a campaign is ready to show.
 * Stations stay quote-based; these fields are display copy only.
 */
export type FeaturedPlatform = {
  slug: string;
  badge: string;
  specs: string;
  value: string;
  promoBadge?: string;
  promoNote?: string;
};

export const FEATURED_PLATFORMS: FeaturedPlatform[] = [
  {
    slug: "wl-3dbx180",
    badge: "Portable · On the Go",
    specs: "180 mm linear motor · ±2 μm · 22 kg case",
    value: "Micron-grade 3D & 2D demos straight out of a rolling instrument case.",
  },
  {
    slug: "wl-3dbx170",
    badge: "Portable · On the Go",
    specs: "160 mm ball screw · 10 kg load · 16 kg case",
    value: "Lighter carry-case station with higher payload for field demos and trade shows.",
  },
  {
    slug: "wl-3d400-a",
    badge: "Desktop 3D",
    specs: "400 mm linear motor · ±2 μm · side-by-side console",
    value: "Benchtop 3D profiling with dedicated PLC/HMI console for daily lab validation.",
  },
  {
    slug: "wl-3d400-d",
    badge: "Desktop 3D",
    specs: "400 mm linear motor · ±2 μm · compact base",
    value: "Same 400 mm ±2 μm linear-motor accuracy in a smaller bench footprint.",
  },
  {
    slug: "wl-xs380-l",
    badge: "Line-Scan",
    specs: "380 mm ball screw · 15 kg load · bar-light mounts",
    value: "Ready-to-run desktop line-scan rig with integrated dual lighting brackets.",
  },
  {
    slug: "wl-xs380-d",
    badge: "Line-Scan · Portable Case",
    specs: "380 mm linear motor · ±2 μm · optional case",
    value: "High-speed linear-motor line-scan station that packs into a transport case.",
  },
  {
    slug: "wl-xs380-gt-01",
    badge: "Line-Scan Rotary",
    specs: "Ø150×280 mm roller · 36,000 PPR · 400 W servo",
    value: "Continuous rotary drum platform for cylindrical parts and 360° line-scan testing.",
  },
  {
    slug: "wl-xyz350300300-01",
    badge: "Floor-Standing XYZ",
    specs: "350×300×300 mm · ±0.5 μm · granite base",
    value: "Sub-micron multi-pass 3D inspection station for larger parts and metrology labs.",
  },
];
