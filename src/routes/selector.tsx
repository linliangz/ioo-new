import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { ManualReviewBadge } from "@/components/site/Badges";

export const Route = createFileRoute("/selector")({
  head: () => ({
    meta: [
      { title: "Lighting Selector | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Describe your part, surface, inspection goal, field of view, and working distance. The IOO selector returns candidate lighting families for manual engineering review.",
      },
    ],
  }),
  component: SelectorPage,
});

interface SelectorState {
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

const INITIAL: SelectorState = {
  part: "",
  surface: "",
  inspectionGoal: "",
  targetFeature: "",
  fov: "",
  workingDistance: "",
  cameraKnown: "",
  speed: "",
  environment: "",
  nextAction: "recommendation",
};

function SelectorPage() {
  const [state, setState] = useState<SelectorState>(INITIAL);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const update =
    (k: keyof SelectorState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setState((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.part.trim() || state.part.trim().length < 4) {
      setError("Please describe the part / material (at least 4 characters).");
      return;
    }
    if (!state.inspectionGoal) {
      setError("Select an inspection goal so the assistant can recommend a geometry.");
      return;
    }
    setError(null);
    sessionStorage.setItem("ioo:selector", JSON.stringify(state));
    navigate({ to: "/selector/results" });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Engineering"
        title="IOO Lighting Selector"
        description="Provide what you know. Missing fields are fine — the selector flags them and an IOO application engineer follows up."
        actions={<ManualReviewBadge />}
      />
      <form
        onSubmit={submit}
        className="mx-auto grid max-w-5xl gap-6 px-4 py-8 lg:grid-cols-2 lg:px-6"
      >
        <Field label="Part / Material" hint="e.g. anodized aluminum housing, PET bottle, FR4 PCB">
          <textarea
            required
            rows={2}
            value={state.part}
            onChange={update("part")}
            className="input"
          />
        </Field>
        <Field label="Surface / Reflectivity">
          <select value={state.surface} onChange={update("surface")} className="input">
            <option value="">Select…</option>
            <option>Matte / diffuse</option>
            <option>Semi-gloss</option>
            <option>Specular / mirror</option>
            <option>Transparent</option>
            <option>Translucent</option>
            <option>Textured / rough</option>
          </select>
        </Field>
        <Field label="Inspection Goal">
          <select
            required
            value={state.inspectionGoal}
            onChange={update("inspectionGoal")}
            className="input"
          >
            <option value="">Select…</option>
            <option>Presence / absence</option>
            <option>Defect detection</option>
            <option>Dimensional measurement</option>
            <option>OCR / code reading</option>
            <option>Color verification</option>
            <option>Surface texture / finish</option>
          </select>
        </Field>
        <Field label="Target Feature / Defect" hint="What must be visible to the camera?">
          <input value={state.targetFeature} onChange={update("targetFeature")} className="input" />
        </Field>
        <Field label="Field of View (mm)">
          <input
            value={state.fov}
            onChange={update("fov")}
            placeholder="e.g. 80 x 60"
            className="input"
          />
        </Field>
        <Field label="Working Distance (mm)">
          <input value={state.workingDistance} onChange={update("workingDistance")} className="input" />
        </Field>
        <Field label="Camera / Lens Known?">
          <select value={state.cameraKnown} onChange={update("cameraKnown")} className="input">
            <option value="">Select…</option>
            <option>Yes — fixed</option>
            <option>Yes — flexible</option>
            <option>Not yet selected</option>
          </select>
        </Field>
        <Field label="Speed / Strobe Need">
          <select value={state.speed} onChange={update("speed")} className="input">
            <option value="">Select…</option>
            <option>Static / low speed</option>
            <option>Continuous moving</option>
            <option>High speed — strobing required</option>
          </select>
        </Field>
        <Field label="Environment / IP Need">
          <select value={state.environment} onChange={update("environment")} className="input">
            <option value="">Select…</option>
            <option>Clean lab / office</option>
            <option>Light industrial</option>
            <option>Washdown / IP65+</option>
            <option>High temperature</option>
            <option>Hazardous location</option>
          </select>
        </Field>
        <Field label="Preferred Next Action">
          <select value={state.nextAction} onChange={update("nextAction")} className="input">
            <option value="recommendation">Lighting recommendation</option>
            <option value="sample">Request a sample</option>
            <option value="quote">Request a quote</option>
            <option value="documents">Request documents</option>
            <option value="engineer">Talk to an application engineer</option>
          </select>
        <div className="lg:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded border border-border bg-surface p-4">
          <p className="text-xs text-muted-foreground">
            Results are an engineering aid only. IOO does not guarantee fit, performance, pricing,
            availability, or lead time from this interface.
          </p>
          <button
            type="submit"
            className="rounded bg-navy px-5 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
          >
            Generate Candidates
          </button>
          {error ? (
            <div className="basis-full rounded border border-amber/60 bg-amber/10 px-3 py-2 text-xs text-amber-foreground">
              {error}
            </div>
          ) : null}
        </div>
      </form>

        </div>
      </form>

      <style>{`
        .input {
          width: 100%;
          border: 1px solid var(--color-input);
          background: var(--color-background);
          border-radius: 0.375rem;
          padding: 0.4rem 0.55rem;
          font-size: 0.875rem;
        }
        .input:focus { outline: none; border-color: var(--color-navy); }
      `}</style>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="text-xs font-semibold uppercase tracking-wider text-navy">{label}</div>
      {hint ? <div className="text-[11px] text-muted-foreground">{hint}</div> : null}
      <div className="mt-1">{children}</div>
    </label>
  );
}
