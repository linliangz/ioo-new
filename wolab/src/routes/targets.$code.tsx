import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { TARGET_SPEC_ROWS, targetByCode, targetQuoteOption } from "@/data/targets";
import { pageMeta } from "@/lib/meta";
import { primaryClass } from "@/components/site/buttonStyles";
import { CommercialTerms } from "@/components/site/CommercialTerms";
import { PhotoSlot } from "@/components/site/PhotoSlot";

export const Route = createFileRoute("/targets/$code")({
  loader: ({ params }) => {
    const target = targetByCode(params.code);
    if (!target) throw notFound();
    return { target };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageMeta({
        title: "Calibration target | WOLAB",
        description: "A WOLAB checkerboard camera calibration target.",
        path: "/targets",
      });
    }
    const { target } = loaderData;
    return pageMeta({
      title: `${target.code} calibration target | WOLAB`,
      description: `${target.code}, checkerboard ${target.checker}, overall ${target.overallSize}. Inquiry only.`,
      path: `/targets/${target.code}`,
    });
  },
  component: TargetDetail,
  notFoundComponent: TargetMissing,
});

function TargetMissing() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Target not found</h1>
      <p className="mt-4 text-lg text-muted">That model code is not in the WOLAB target lineup.</p>
      <Link to="/targets" className={`${primaryClass} mt-8`}>
        All calibration targets
      </Link>
    </div>
  );
}

function TargetDetail() {
  const { target } = Route.useLoaderData();
  const rows = [
    { label: "Model", value: target.code },
    { label: "Substrate", value: target.substrate },
    { label: "Coating", value: target.coating },
    { label: "Overall size", value: target.overallSize },
    { label: "Active area", value: target.activeArea },
    { label: "Checker size", value: target.checker },
    { label: "Array", value: target.array },
    { label: "Feature accuracy", value: target.featureAccuracy },
  ];

  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">
        <Link to="/targets" className="hover:underline">
          CALIBRATION TARGETS
        </Link>
      </p>
      <p className="mt-4 font-mono text-sm text-navy">{target.code}</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        Checkerboard target, {target.overallSize}
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        WOLAB OpenCV checkerboard target. Inquiry only. There is no list price.
      </p>
      <div className="mt-4">
        <CommercialTerms />
      </div>
      <div className="mt-10 max-w-xl">
        <PhotoSlot label={target.code} />
      </div>
      <h2 className="mt-12 text-2xl font-semibold tracking-tight">This model</h2>
      <dl className="mt-4 max-w-3xl">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-sm text-muted">{row.label}</dt>
            <dd className="text-sm">{row.value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-12 text-2xl font-semibold tracking-tight">Process and material</h2>
      <dl className="mt-4 max-w-3xl">
        {TARGET_SPEC_ROWS.map((row) => (
          <div key={row.label} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-sm text-muted">{row.label}</dt>
            <dd className="text-sm">{row.value}</dd>
          </div>
        ))}
      </dl>
      <Link to="/quote" search={{ model: targetQuoteOption(target) }} className={`${primaryClass} mt-10`}>
        Request a quote for {target.code}
      </Link>
    </article>
  );
}
