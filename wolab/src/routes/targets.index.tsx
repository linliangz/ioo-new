import { Link, createFileRoute } from "@tanstack/react-router";
import { TARGETS, TARGET_SPEC_ROWS } from "@/data/targets";
import { pageMeta } from "@/lib/meta";
import { CommercialTerms } from "@/components/site/CommercialTerms";
import { PhotoSlot } from "@/components/site/PhotoSlot";

export const Route = createFileRoute("/targets/")({
  head: () =>
    pageMeta({
      title: "Calibration targets | WOLAB",
      description:
        "WOLAB OpenCV checkerboard camera calibration targets. Every standard size, inquiry only.",
      path: "/targets",
    }),
  component: TargetsPage,
});

function TargetsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">CALIBRATION TARGETS</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
        Checkerboard calibration targets
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        OpenCV checkerboard targets on soda lime glass, sold as WOLAB. Inquiry only. There is no
        list price.
      </p>
      <div className="mt-4">
        <CommercialTerms />
      </div>
      <div className="mt-10 max-w-md">
        <PhotoSlot label="WOLAB checkerboard target" />
      </div>
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line text-muted">
              <th className="px-3 py-2 font-medium">Model</th>
              <th className="px-3 py-2 font-medium">Substrate</th>
              <th className="px-3 py-2 font-medium">Coating</th>
              <th className="px-3 py-2 font-medium">Overall size</th>
              <th className="px-3 py-2 font-medium">Active area</th>
              <th className="px-3 py-2 font-medium">Checker</th>
              <th className="px-3 py-2 font-medium">Array</th>
              <th className="px-3 py-2 font-medium">Feature accuracy</th>
            </tr>
          </thead>
          <tbody>
            {TARGETS.map((target, index) => (
              <tr key={target.code} className={index % 2 === 0 ? "bg-wash" : "bg-white"}>
                <td className="px-3 py-3">
                  <Link
                    to="/targets/$code"
                    params={{ code: target.code }}
                    className="font-mono text-[13px] text-navy hover:underline"
                  >
                    {target.code}
                  </Link>
                </td>
                <td className="px-3 py-3">{target.substrate}</td>
                <td className="px-3 py-3">{target.coating}</td>
                <td className="px-3 py-3 font-mono text-[13px]">{target.overallSize}</td>
                <td className="px-3 py-3 font-mono text-[13px]">{target.activeArea}</td>
                <td className="px-3 py-3 font-mono text-[13px]">{target.checker}</td>
                <td className="px-3 py-3 font-mono text-[13px]">{target.array}</td>
                <td className="px-3 py-3">{target.featureAccuracy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mt-14 text-2xl font-semibold tracking-tight">Process and material</h2>
      <dl className="mt-4 max-w-3xl">
        {TARGET_SPEC_ROWS.map((row) => (
          <div key={row.label} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-sm text-muted">{row.label}</dt>
            <dd className="text-sm">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
