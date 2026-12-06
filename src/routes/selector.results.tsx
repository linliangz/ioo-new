import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge, ManualReviewBadge } from "@/components/site/Badges";
import { getProductSeries, submitWorkflow } from "@/lib/ioo-api";
import { safeDescription } from "@/lib/ioo-format";

export const Route = createFileRoute("/selector/results")({
  head: () => ({
    meta: [
      { title: "Selector Results | IOO" },
      {
        name: "description",
        content:
          "Candidate lighting approaches for your inspection application. Manual engineering review required.",
      },
    ],
  }),
  component: ResultsPage,
});

interface Stored {
  part: string;
  surface: string;
  inspectionGoal: string;
  targetFeature: string;
  fov: string;
  workingDistance: string;
  cameraKnown: string;
  speed: string;
  environment: string;
  nextAction: string;
}

function ResultsPage() {
  const [state, setState] = useState<Stored | null>(null);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { data: series = [] } = useQuery({ queryKey: ["series"], queryFn: getProductSeries });

  useEffect(() => {
    const raw = typeof window !== "undefined" ? sessionStorage.getItem("ioo:selector") : null;
    if (raw) setState(JSON.parse(raw));
  }, []);

  useEffect(() => {
    if (!state) return;
    let cancelled = false;
    submitWorkflow("selector/sessions", state as unknown as Record<string, unknown>)
      .then((r) => {
        if (cancelled) return;
        if (r.ok) {
          setSubmitted(r.reference ?? "saved");
          setSubmitError(null);
        } else {
          setSubmitted(null);
          setSubmitError(r.message);
        }
      })
      .catch(() => {
        if (!cancelled) setSubmitError("We could not save this selector session.");
      });
    return () => {
      cancelled = true;
    };
  }, [state]);


  const { candidates, missing, summary, approach, confidence } = useMemo(() => {
    if (!state)
      return { candidates: [], missing: [], summary: "", approach: "", confidence: "low" as const };
    return analyze(state, series);
  }, [state, series]);

  if (!state) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-navy">No selector session yet</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Open the selector and describe your application.
        </p>
        <Link
          to="/selector"
          className="mt-6 inline-flex rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground"
        >
          Open selector
        </Link>
      </div>
    );
  }

  const insufficient = !state.part || state.part.trim().length < 4 || !state.inspectionGoal;
  const missingInputs: string[] = [];
  if (!state.part || state.part.trim().length < 4) missingInputs.push("Part / material description (min 4 chars)");
  if (!state.inspectionGoal) missingInputs.push("Inspection goal");

  const debugEnabled =
    typeof window !== "undefined" &&
    (window.localStorage?.getItem("ioo:debug") === "1" ||
      new URLSearchParams(window.location.search).get("debug") === "1");

  return (
    <div>
      <PageHeader
        eyebrow="Selector Results"
        title="Candidate Lighting Approach"
        description="Engineering-assist output. Final selection must be validated by an IOO application engineer."
        actions={
          <>
            <Badge tone={confidence === "high" ? "navy" : confidence === "medium" ? "amber" : "muted"}>
              Confidence: {confidence}
            </Badge>
            <ManualReviewBadge />
          </>
        }
      />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-3 lg:px-6">
        <div className="space-y-6 lg:col-span-2" data-testid="selector-result-card">
          {insufficient ? (
            <>
              <Card title="1 · Recommended lighting direction">
                <p className="text-sm">
                  <strong>Insufficient input.</strong> Provide a part description and inspection goal to
                  receive a directional recommendation.
                </p>
              </Card>
              <Card title="2 · Why this recommendation fits">
                <p className="text-sm text-muted-foreground">
                  A recommendation cannot be justified without knowing what is being inspected and what the
                  inspection must verify. IOO does not generate speculative lighting choices.
                </p>
              </Card>
              <Card title="3 · Unknowns / risks to verify">
                <ul className="list-disc space-y-1 pl-5 text-sm text-foreground">
                  {missingInputs.map((m) => (
                    <li key={m}>Missing: {m}</li>
                  ))}
                  <li>Surface reflectivity, FOV, working distance, and motion speed still need to be confirmed.</li>
                </ul>
              </Card>
              <Card title="4 · Next validation step">
                <ol className="list-decimal space-y-1 pl-5 text-sm text-foreground">
                  <li>Return to the selector and complete the required fields.</li>
                  <li>Or request engineer follow-up to scope the application directly.</li>
                </ol>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link to="/selector" className="rounded bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground hover:bg-navy/90">
                    Back to selector
                  </Link>
                  <Link to="/contact" className="rounded border border-navy px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy/5">
                    Request engineer follow-up
                  </Link>
                </div>
              </Card>
            </>
          ) : (
            <>
              <Card title="1 · Recommended lighting direction">
                <p className="text-sm">{approach}</p>
              </Card>
              <Card title="2 · Why this recommendation fits">
                <p className="text-sm">{summary}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Recommendation derives from inspection goal, surface reflectivity, motion speed, and
                  FOV/working-distance constraints you provided.
                </p>
              </Card>
              <Card title="3 · Unknowns / risks to verify">
                {missing.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    All key fields provided. Residual risk is application-specific (ambient light,
                    production-speed margin, fixturing) and must be validated on a sample image.
                  </p>
                ) : (
                  <ul className="list-disc space-y-1 pl-5 text-sm text-foreground">
                    {missing.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                )}
              </Card>
              <Card title="4 · Next validation step">
                <ol className="list-decimal space-y-1 pl-5 text-sm text-foreground">
                  <li>Capture a sample image with the recommended geometry on a representative part.</li>
                  <li>Verify contrast on the target feature at production speed (not lab speed).</li>
                  <li>Request engineering review before locking the fixture BOM.</li>
                </ol>
                <div className="mt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center rounded bg-amber px-3 py-1.5 text-xs font-semibold text-amber-foreground hover:bg-amber/90"
                  >
                    Request engineer follow-up →
                  </Link>
                </div>
              </Card>
              <Card title="Candidate IOO Product Families">
                {candidates.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Not enough information to narrow candidates. Provide more detail in the selector
                    or request an engineering review.
                  </p>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2">
                    {candidates.map((s) => (
                      <Link
                        key={s.slug}
                        to="/products/$slug"
                        params={{ slug: s.slug }}
                        className="rounded border border-border p-3 hover:border-navy"
                      >
                        <div className="font-mono text-[11px] text-muted-foreground">
                          {s.public_series_code}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-navy">{s.public_name}</div>
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                          {safeDescription(s.description_public)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </Card>
            </>
          )}
          {debugEnabled ? (
            <div className="rounded border border-dashed border-muted-foreground/40 bg-muted/40 px-3 py-2 font-mono text-[11px] text-muted-foreground">
              <div>[debug] selector_render: rendered</div>
              <div>[debug] input_state: {insufficient ? `insufficient (missing: ${missingInputs.join(", ")})` : "sufficient"}</div>
              <div>[debug] candidates: {candidates.length}</div>
              <div>[debug] submit_mode: {submitted ?? "pending"}</div>
            </div>
          ) : null}
        </div>



        <aside className="space-y-3">
          <div className="rounded border border-border bg-card p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-navy">
              Next Steps
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/quote" className="btn-primary">
                Request Sample
              </Link>
              <Link to="/quote" className="btn-primary">
                Request Quote
              </Link>
              <Link to="/quote" className="btn-secondary">
                Request Documents
              </Link>
              <Link to="/contact" className="btn-secondary">
                Talk to Application Engineer
              </Link>
            </div>
          </div>
          <div
            className={`rounded border p-3 text-xs ${submitError ? "border-amber/60 bg-amber/10 text-amber" : "border-border bg-surface text-muted-foreground"}`}
            role={submitError ? "alert" : "status"}
          >
            {submitError
              ? submitError
              : submitted
                ? `Selector session saved (${submitted}). IOO will review it manually. No pricing or sample approval is implied.`
                : "Saving this selector session for engineering review."}
          </div>
        </aside>
      </div>

      <style>{`
        .btn-primary { display:inline-block; text-align:center; background:var(--color-navy); color:var(--color-navy-foreground); padding:.5rem .75rem; font-size:.8rem; font-weight:600; border-radius:.375rem; }
        .btn-primary:hover { background: oklch(from var(--color-navy) calc(l - 0.04) c h); }
        .btn-secondary { display:inline-block; text-align:center; background:transparent; color:var(--color-navy); padding:.5rem .75rem; font-size:.8rem; font-weight:600; border-radius:.375rem; border:1px solid var(--color-border); }
        .btn-secondary:hover { background:var(--color-secondary); }
      `}</style>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded border border-border bg-card">
      <header className="border-b border-border px-4 py-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-navy">{title}</h2>
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}

function analyze(
  s: Stored,
  series: Awaited<ReturnType<typeof getProductSeries>>,
) {
  const missing: string[] = [];
  if (!s.fov) missing.push("Field of view (mm)");
  if (!s.workingDistance) missing.push("Working distance (mm)");
  if (!s.surface) missing.push("Surface / reflectivity");
  if (!s.environment) missing.push("Environment / IP requirement");
  if (!s.cameraKnown) missing.push("Camera / lens selection status");

  let approach = "Diffuse front lighting is a reasonable starting point.";
  const want = new Set<string>();

  if (s.inspectionGoal === "Dimensional measurement") {
    approach =
      "Use a collimated red backlight with a telecentric lens for sub-pixel edge measurement. Front lighting is generally avoided.";
    want.add("Backlight");
  } else if (s.inspectionGoal === "OCR / code reading") {
    approach =
      "Use a diffuse dome (for curved/specular) or coaxial (for flat reflective) light. Red illumination typically maximizes printed contrast.";
    want.add("Dome");
    want.add("Coaxial");
  } else if (s.inspectionGoal === "Defect detection" || s.inspectionGoal === "Surface texture / finish") {
    approach =
      "Use a low-angle / dark-field ring to enhance topology and scratches. For high reflectivity, pair with a diffuse fallback.";
    want.add("Ring");
    want.add("Dome");
  } else if (s.inspectionGoal === "Color verification") {
    approach = "Use a diffuse dome with calibrated white illumination to avoid spectral bias.";
    want.add("Dome");
  } else if (s.inspectionGoal === "Presence / absence") {
    approach =
      "A backlight or simple bar light is usually sufficient. Choice depends on part transparency.";
    want.add("Backlight");
    want.add("Bar");
  }

  if (s.surface === "Specular / mirror") {
    approach += " Avoid bright-field; suppress hotspots with diffuse dome or dark-field ring.";
    want.add("Dome");
    want.add("Ring");
  }
  if (s.speed === "High speed — strobing required") {
    approach += " Use a strobed high-intensity spot or pulsed bar light.";
    want.add("Spot");
    want.add("Bar");
  }

  const candidates = series
    .filter((p) => p.illumination_type && want.has(p.illumination_type))
    .slice(0, 4);

  const confidence: "low" | "medium" | "high" =
    missing.length === 0 && candidates.length >= 2
      ? "high"
      : missing.length <= 2 && candidates.length >= 1
        ? "medium"
        : "low";

  const summary = `${s.inspectionGoal || "Inspection"} on ${s.part || "specified part"}. Surface: ${s.surface || "—"}. FOV ${s.fov || "—"} mm, WD ${s.workingDistance || "—"} mm. Environment: ${s.environment || "—"}.`;

  return { candidates, missing, summary, approach, confidence };
}
