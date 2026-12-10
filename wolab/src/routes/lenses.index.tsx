import { Link, createFileRoute } from "@tanstack/react-router";
import { LENS_SERIES, LENSES } from "@/data/lenses";
import { pageMeta } from "@/lib/meta";
import { CommercialTerms } from "@/components/site/CommercialTerms";
import { PhotoSlot } from "@/components/site/PhotoSlot";

export const Route = createFileRoute("/lenses/")({
  head: () =>
    pageMeta({
      title: "Lenses | WOLAB",
      description:
        "WOLAB fixed focal length C-mount lenses. WL-117 for sensors up to 1/1.7 inch, WL-230 up to 2/3 inch. Inquiry only.",
      path: "/lenses",
    }),
  component: LensesPage,
});

function LensesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">LENSES</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Fixed focal length lenses</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        C-mount lenses sold as WOLAB. Two series, every published focal length. Inquiry only. There
        is no list price.
      </p>
      <div className="mt-4">
        <CommercialTerms />
      </div>
      {LENS_SERIES.map((series) => {
        const models = LENSES.filter((lens) => lens.series === series.id);
        return (
          <section key={series.id} className="mt-14 border-t border-line pt-12">
            <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
              <PhotoSlot label={series.title} />
              <div>
                <h2 className="text-3xl font-semibold tracking-tight">{series.title}</h2>
                <p className="mt-3 max-w-2xl text-muted">{series.summary}</p>
                <p className="mt-2 max-w-2xl text-sm text-muted">{series.sensors}</p>
              </div>
            </div>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-muted">
                    <th className="px-3 py-2 font-medium">Model</th>
                    <th className="px-3 py-2 font-medium">Max sensor</th>
                    <th className="px-3 py-2 font-medium">Image circle</th>
                    <th className="px-3 py-2 font-medium">Focal length</th>
                    <th className="px-3 py-2 font-medium">Resolution</th>
                    <th className="px-3 py-2 font-medium">F/No</th>
                    <th className="px-3 py-2 font-medium">Min. WD</th>
                    <th className="px-3 py-2 font-medium">Mount</th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((lens, index) => (
                    <tr key={lens.code} className={index % 2 === 0 ? "bg-wash" : "bg-white"}>
                      <td className="px-3 py-3">
                        <Link
                          to="/lenses/$code"
                          params={{ code: lens.code }}
                          className="font-mono text-[13px] text-navy hover:underline"
                        >
                          {lens.code}
                        </Link>
                      </td>
                      <td className="px-3 py-3">{lens.maxSensorFormat}</td>
                      <td className="px-3 py-3 font-mono text-[13px]">{lens.imageCircleMm} mm</td>
                      <td className="px-3 py-3 font-mono text-[13px]">{lens.focalLengthMm} mm</td>
                      <td className="px-3 py-3">{lens.resolutionMp} MP</td>
                      <td className="px-3 py-3 font-mono text-[13px]">{lens.fNo}</td>
                      <td className="px-3 py-3 font-mono text-[13px]">{lens.minWorkingDistanceMm} mm</td>
                      <td className="px-3 py-3">{lens.mount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
