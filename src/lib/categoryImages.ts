import bar from "@/assets/categories/bar.jpg";
import ring from "@/assets/categories/ring.jpg";
import backlight from "@/assets/categories/backlight.jpg";
import coaxial from "@/assets/categories/coaxial.jpg";
import dome from "@/assets/categories/dome.jpg";
import spot from "@/assets/categories/spot.jpg";
import controller from "@/assets/categories/controller.jpg";
import camera from "@/assets/categories/camera.jpg";
import lens from "@/assets/categories/lens.jpg";
import mounting from "@/assets/categories/mounting.jpg";
import smartCameraLighting from "@/assets/categories/smart-camera-lighting.jpg";
import opticalAccessories from "@/assets/categories/optical-accessories.jpg";

export const CATEGORY_IMAGES = {
  bar,
  ring,
  backlight,
  coaxial,
  dome,
  spot,
  controller,
  camera,
  lens,
  mounting,
  smartCameraLighting,
  opticalAccessories,
} as const;

export type CategoryImageKey = keyof typeof CATEGORY_IMAGES;

/**
 * Best-effort mapping from an IOO series' illumination_type / geometry to a
 * category thumbnail. Falls back to bar (most common).
 */
export function pickCategoryImage(
  illumination?: string | null,
  geometry?: string | null,
): string {
  const t = `${illumination ?? ""} ${geometry ?? ""}`.toLowerCase();
  if (t.includes("dome")) return CATEGORY_IMAGES.dome;
  if (t.includes("ring")) return CATEGORY_IMAGES.ring;
  if (t.includes("back")) return CATEGORY_IMAGES.backlight;
  if (t.includes("coax")) return CATEGORY_IMAGES.coaxial;
  if (t.includes("spot")) return CATEGORY_IMAGES.spot;
  if (t.includes("control")) return CATEGORY_IMAGES.controller;
  return CATEGORY_IMAGES.bar;
}
