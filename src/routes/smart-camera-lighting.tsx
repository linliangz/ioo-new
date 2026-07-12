import { createFileRoute } from "@tanstack/react-router";
import { HardwareCatalogPage } from "@/components/site/HardwareCatalogPage";
import {
  SCL_REFERENCE,
  SCL_SHAPES,
  SCL_ECOSYSTEMS,
  SCL_CONTROL,
  SCL_LENS,
  SCL_APPLICATIONS,
} from "@/lib/hardwareCatalog";

export const Route = createFileRoute("/smart-camera-lighting")({
  head: () => ({
    meta: [
      { title: "Smart Camera Lighting Reference Catalog | IOO PRO" },
      {
        name: "description",
        content:
          "Lighting modules designed for smart-camera systems — trigger / strobe sync, I/O control, Ethernet-ready concepts, camera-light coordination, and tunable lens coordination. Compatibility-oriented engineering support.",
      },
      { property: "og:title", content: "Smart Camera Lighting — IOO PRO" },
      {
        property: "og:description",
        content:
          "Lighting modules coordinated with smart cameras (Cognex, Zebra, Keyence, generic I/O). Review and quote only.",
      },
    ],
  }),
  component: SmartCameraLightingPage,
});

function SmartCameraLightingPage() {
  return (
    <HardwareCatalogPage
      eyebrow="Reference Catalog"
      title="Smart Camera Lighting"
      description="Lighting modules coordinated with smart-camera systems — trigger / strobe sync, I/O control, Ethernet-ready concepts, and liquid / tunable lens coordination for smart inspection stations."
      boundaryNote={
        "Reference catalog — review and quote only. Compatibility with Cognex, Zebra, Keyence, and similar smart cameras is engineering-oriented, not an official partnership or certification. IOO engineering confirms integration."
      }
      data={SCL_REFERENCE}
      searchPlaceholder="smart camera, trigger, strobe, I/O, model, keyword"
      typeGroup={{ label: "Lighting shape", options: SCL_SHAPES }}
      attrGroups={[
        { key: "ecosystem", label: "Camera ecosystem", options: SCL_ECOSYSTEMS },
        { key: "control", label: "Control type", options: SCL_CONTROL },
        { key: "lens", label: "Lens coordination", options: SCL_LENS },
      ]}
      applicationOptions={SCL_APPLICATIONS}
      footerNote="Public IOO-SCL model names are used here. Smart-camera compatibility is engineering-oriented — IOO does not imply official partnership or certification with Cognex, Zebra, Keyence, or other vendors."
    />
  );
}
