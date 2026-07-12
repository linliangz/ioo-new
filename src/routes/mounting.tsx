import { createFileRoute } from "@tanstack/react-router";
import { HardwareCatalogPage } from "@/components/site/HardwareCatalogPage";
import {
  MOUNTING_REFERENCE,
  MOUNTING_TYPES,
  MOUNTING_PATTERNS,
  MOUNTING_ADJUSTMENTS,
  MOUNTING_APPLICATIONS,
} from "@/lib/hardwareCatalog";

export const Route = createFileRoute("/mounting")({
  head: () => ({
    meta: [
      { title: "Mounting Hardware Reference Catalog | IOO PRO" },
      {
        name: "description",
        content:
          "Industrial optical and machine-vision mounting hardware — test stands, base plates, camera/light/lens mounts, adjustable rails, posts, clamps, and fixture kits. Reference references for engineering review.",
      },
      { property: "og:title", content: "Mounting Hardware — IOO PRO" },
      {
        property: "og:description",
        content:
          "Test stands, base plates, camera/light/lens mounts, rails, posts, clamps, and smart-camera fixture kits. Review and quote only.",
      },
    ],
  }),
  component: MountingPage,
});

function MountingPage() {
  return (
    <HardwareCatalogPage
      eyebrow="Reference Catalog"
      title="Mounting Hardware"
      description="Optical test stands, base plates, camera/light/lens mounts, adjustable rails, posts, clamps, and inspection-station fixture kits. Filter by product type, mounting pattern, adjustment axis, and application."
      boundaryNote="Reference catalog — review and quote only. IOO does not publish inventory, pricing, lead time, or warranty here. Final fixture fit depends on your camera, lens, light, and mechanical envelope."
      data={MOUNTING_REFERENCE}
      searchPlaceholder="model, plate, bracket, stand, rail, keyword"
      typeGroup={{ label: "Product type", options: MOUNTING_TYPES }}
      attrGroups={[
        { key: "pattern", label: "Mounting pattern", options: MOUNTING_PATTERNS },
        { key: "adjustment", label: "Adjustment", options: MOUNTING_ADJUSTMENTS },
      ]}
      applicationOptions={MOUNTING_APPLICATIONS}
      footerNote="Public IOO-MNT model names are used here. Final mechanical fit and pattern compatibility are confirmed by IOO engineering."
    />
  );
}
