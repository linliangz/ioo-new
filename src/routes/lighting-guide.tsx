import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/lighting-guide")({
  head: () => ({
    meta: [
      { title: "Lighting Guide | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "How to choose machine vision lighting: geometries, wavelengths, polarization, strobing, and common failure modes.",
      },
    ],
  }),
  component: GuidePage,
});

const SECTIONS = [
  {
    h: "Geometry First",
    p: "Geometry — front bright-field, dark-field ring, diffuse dome, backlight, coaxial — usually has more impact on image quality than wavelength or intensity. Pick geometry from the surface and the feature to enhance, then refine.",
  },
  {
    h: "Wavelength & Color",
    p: "Use monochrome illumination matched to camera sensitivity for measurement and OCR. Red (625nm) is a common default for contrast. Blue (470nm) suppresses IR contamination and enhances fine surface texture. UV is reserved for fluorescence applications.",
  },
  {
    h: "Diffuse vs. Directional",
    p: "Diffuse light (domes, flats) hides surface texture and is forgiving on curved/specular parts. Directional light (bars, low-angle rings) emphasizes texture, scratches, and edges. Most defect inspection needs directional light; most OCR/print verification needs diffuse light.",
  },
  {
    h: "Strobing & Speed",
    p: "Above ~1 m/s of part motion, strobe the lighting and gate the camera. Continuous overdrive can damage emitters; use IOO controllers rated for strobe duty cycles.",
  },
  {
    h: "Environment",
    p: "Washdown, high-temperature, and hazardous-location requirements constrain housing material, IP rating, and cabling. Specify environment up front — retrofits are expensive.",
  },
  {
    h: "Common Failure Modes",
    p: "Hotspots on specular parts, ambient light leakage, polarization-induced loss of contrast, IR drift from heat, and aging of inexpensive LEDs are the most common reasons a deployed inspection drifts. Plan ambient-light shielding and lighting service life from day one.",
  },
];

function GuidePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Reference"
        title="Machine Vision Lighting Guide"
        description="A working reference for engineers selecting lighting for inspection, measurement, and automation."
      />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 lg:px-6">
        {SECTIONS.map((s) => (
          <section key={s.h}>
            <h2 className="text-base font-bold text-navy">{s.h}</h2>
            <p className="mt-1 text-sm text-foreground/90">{s.p}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
