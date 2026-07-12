import { createFileRoute } from "@tanstack/react-router";
import { HardwareCatalogPage } from "@/components/site/HardwareCatalogPage";
import {
  ACC_REFERENCE,
  ACC_TYPES,
  ACC_SIZES,
  ACC_FUNCTIONS,
  ACC_APPLICATIONS,
} from "@/lib/hardwareCatalog";

export const Route = createFileRoute("/optical-accessories")({
  head: () => ({
    meta: [
      { title: "Optical Accessories Reference Catalog | IOO PRO" },
      {
        name: "description",
        content:
          "Machine vision optical accessories — filters, polarizers, diffusers, calibration targets, checkerboards, lens adapters, spacers, and protective windows. Reference references for engineering review.",
      },
      { property: "og:title", content: "Optical Accessories — IOO PRO" },
      {
        property: "og:description",
        content:
          "Filters, polarizers, diffusers, calibration targets, adapters, spacers, and protective windows. Review and quote only.",
      },
    ],
  }),
  component: OpticalAccessoriesPage,
});

function OpticalAccessoriesPage() {
  return (
    <HardwareCatalogPage
      eyebrow="Reference Catalog"
      title="Optical Accessories"
      description="Filters, polarizers, diffusers, calibration targets, checkerboards, lens adapters, spacers, and protective windows for machine vision setups. Filter by product type, size / format, optical function, and application."
      boundaryNote="Reference catalog — review and quote only. IOO does not publish inventory, pricing, lead time, or warranty here. Final accessory fit depends on your camera, lens, and inspection target."
      data={ACC_REFERENCE}
      searchPlaceholder="filter, polarizer, calibration target, adapter, keyword"
      typeGroup={{ label: "Product type", options: ACC_TYPES }}
      attrGroups={[
        { key: "size", label: "Size / format", options: ACC_SIZES },
        { key: "fn", label: "Optical function", options: ACC_FUNCTIONS },
      ]}
      applicationOptions={ACC_APPLICATIONS}
      footerNote="Public IOO-ACC model names are used here. Filter wavelength, polarizer orientation, and adapter fit are confirmed by IOO engineering during review."
    />
  );
}
