import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { LENS_SERIES, lensByCode, lensQuoteOption } from "@/data/lenses";
import { pageMeta } from "@/lib/meta";
import { primaryClass } from "@/components/site/buttonStyles";
import { CommercialTerms } from "@/components/site/CommercialTerms";
import { PhotoSlot } from "@/components/site/PhotoSlot";

export const Route = createFileRoute("/lenses/$code")({
  loader: ({ params }) => {
    const lens = lensByCode(params.code);
    if (!lens) throw notFound();
    return { lens };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageMeta({
        title: "Lens | WOLAB",
        description: "A WOLAB fixed focal length C-mount lens.",
        path: "/lenses",
      });
    }
    const { lens } = loaderData;
    return pageMeta({
      title: `${lens.code} ${lens.focalLengthMm} mm lens | WOLAB`,
      description: `${lens.code}, ${lens.focalLengthMm} mm C-mount lens. Max sensor ${lens.maxSensorFormat}. F/${lens.fNo}. Inquiry only.`,
      path: `/lenses/${lens.code}`,
    });
  },
  component: LensDetail,
  notFoundComponent: LensMissing,
});

function LensMissing() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Lens not found</h1>
      <p className="mt-4 text-lg text-muted">That model code is not in the WOLAB lens lineup.</p>
      <Link to="/lenses" className={`${primaryClass} mt-8`}>
        All lenses
      </Link>
    </div>
  );
}

function LensDetail() {
  const { lens } = Route.useLoaderData();
  const series = LENS_SERIES.find((item) => item.id === lens.series);
  const focusDiffers = lens.minWorkingDistanceMm !== lens.datasheetFocusDistanceMm;
  const rows: Array<{ label: string; value: string }> = [
    { label: "Model", value: lens.code },
    { label: "Series", value: series?.title ?? lens.series },
    { label: "Focal length", value: `${lens.focalLengthMm} mm` },
    { label: "Max sensor format", value: lens.maxSensorFormat },
    { label: "Image circle", value: `${lens.imageCircleMm} mm` },
    { label: "Max sensor size", value: lens.maxSensorSize },
    { label: "Resolution", value: `${lens.resolutionMp} MP` },
    { label: "F/No", value: lens.fNo },
    { label: "Minimum working distance", value: `${lens.minWorkingDistanceMm} mm` },
    {
      label: "Datasheet minimum focus distance",
      value: focusDiffers ? `${lens.datasheetFocusDistanceMm} mm` : `${lens.datasheetFocusDistanceMm} mm (same as the series table)`,
    },
    { label: "Mount", value: lens.mount },
    { label: "Filter thread", value: lens.filterThread },
    { label: "Distortion", value: lens.distortion },
    { label: "Relative illumination", value: lens.relativeIllumination ?? "Not published" },
  ];

  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">
        <Link to="/lenses" className="hover:underline">
          LENSES
        </Link>
      </p>
      <p className="mt-4 font-mono text-sm text-navy">{lens.code}</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        {lens.focalLengthMm} mm C-mount lens
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        WOLAB {series?.title ?? lens.series}. Inquiry only. There is no list price.
      </p>
      <div className="mt-4">
        <CommercialTerms />
      </div>
      <div className="mt-10 max-w-xl">
        <PhotoSlot label={lens.code} />
      </div>
      <h2 className="mt-12 text-2xl font-semibold tracking-tight">Specifications</h2>
      <dl className="mt-4 max-w-3xl">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-sm text-muted">{row.label}</dt>
            <dd className="font-mono text-sm">{row.value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-12 text-2xl font-semibold tracking-tight">Angle of view</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
          <caption className="sr-only">Angle of view for {lens.code}</caption>
          <thead>
            <tr className="border-b border-line text-muted">
              <th className="px-3 py-2 font-medium">Picture size</th>
              <th className="px-3 py-2 font-medium">Horizontal</th>
              <th className="px-3 py-2 font-medium">Vertical</th>
              <th className="px-3 py-2 font-medium">Diagonal</th>
            </tr>
          </thead>
          <tbody>
            {lens.angles.map((angle, index) => (
              <tr key={angle.picture} className={index % 2 === 0 ? "bg-wash" : "bg-white"}>
                <td className="px-3 py-2">{angle.picture}</td>
                <td className="px-3 py-2 font-mono text-[13px]">{angle.h}</td>
                <td className="px-3 py-2 font-mono text-[13px]">{angle.v}</td>
                <td className="px-3 py-2 font-mono text-[13px]">{angle.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Link to="/quote" search={{ model: lensQuoteOption(lens) }} className={`${primaryClass} mt-10`}>
        Request a quote for {lens.code}
      </Link>
    </article>
  );
}
