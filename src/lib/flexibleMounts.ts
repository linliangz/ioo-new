export interface FlexibleMount {
  id: string;
  name: string;
  summary: string;
  setup: string;
}

export const FLEXIBLE_MOUNTS: FlexibleMount[] = [
  {
    id: "IOO-FM-MAG",
    name: "Magnetic flexible arm",
    summary: "Magnetic base and a locking arm for a camera, lens, or light on a steel surface.",
    setup: "Sits on a breadboard or machine skin when a clamp is in the way.",
  },
  {
    id: "IOO-FM-CLAMP",
    name: "Dual C-clamp flexible arm",
    summary:
      "Two C-clamps and a locking arm for benches, frames, and extrusion that are not magnetic.",
    setup: "Clamps to the edge of a table or a machine frame.",
  },
  {
    id: "IOO-FM-BASE",
    name: "Flexible arm with support base",
    summary: "A weighted or bolted support base with a locking arm for a fixed station.",
    setup: "Stands on a breadboard next to the part.",
  },
  {
    id: "IOO-FM-RAIL",
    name: "Vertical rail module",
    summary:
      "A vertical rail with a sliding carriage for height changes without rebuilding the arm.",
    setup: "Bolts to a breadboard. An arm can be added on the carriage.",
  },
];

export const FLEXIBLE_MOUNT_OPTIONS = [
  ...FLEXIBLE_MOUNTS.map((mount) => `${mount.id} — ${mount.name}`),
  "Set of modules — help me choose",
];

export function mountOptionFor(modelId: string | undefined): string {
  if (!modelId) return FLEXIBLE_MOUNT_OPTIONS[0];
  const match = FLEXIBLE_MOUNT_OPTIONS.find((option) => option.startsWith(modelId));
  return match ?? FLEXIBLE_MOUNT_OPTIONS[0];
}

export const MOUNT_SPEC_NEEDED = [
  "Unbranded IOO.PRO flyer or one-page spec for the four modules (do not publish a supplier-branded sheet)",
  "Arm length, clamp opening, magnet face size, and rail height for each module",
  "Rated load at full extension, and the lock style",
  "Breadboard hole pattern and fastener size used in the application setups",
  "Which camera, lens, and light mounts ship with each module",
];
