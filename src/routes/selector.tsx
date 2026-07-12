import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ManualReviewBadge } from "@/components/site/Badges";

export const Route = createFileRoute("/selector")({
  head: () => ({
    meta: [
      { title: "AI Selector | IOO PRO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Step-by-step engineering intake for machine vision. Describe your inspection goal, part, FOV, feature size, speed, and environment — IOO returns candidate lighting, camera, and lens references for engineering review.",
      },
    ],
  }),
  component: SelectorPage,
});

interface SelectorState {
  goal: string;
  part: string;
  surface: string;
  fov: string;
  workingDistance: string;
  targetFeature: string;
  speed: string;
  environment: string;
  cameraKnown: string;
  lensKnown: string;
  lightKnown: string;
  notes: string;
}

const INITIAL: SelectorState = {
  goal: "",
  part: "",
  surface: "",
  fov: "",
  workingDistance: "",
  targetFeature: "",
  speed: "",
  environment: "",
  cameraKnown: "",
  lensKnown: "",
  lightKnown: "",
  notes: "",
};

const STEPS = [
  { key: "goal", title: "Application goal", hint: "What must the vision system decide?" },
  { key: "part", title: "Part & surface", hint: "Material, geometry, and surface reflectivity." },
  { key: "fov", title: "FOV & working distance", hint: "Camera-to-part geometry." },
  { key: "feature", title: "Feature size", hint: "Smallest defect / character / measurement." },
  { key: "speed", title: "Speed & trigger", hint: "Static, continuous, or high-speed strobed?" },
  { key: "env", title: "Environment", hint: "Lab, industrial, washdown, hazardous." },
  { key: "existing", title: "Existing camera / lens / light", hint: "Optional — leave blank if none." },
] as const;

const PROMPT_CHIPS = [
  "OCR on printed labels",
  "Detect scratches on metal",
  "Measure transparent parts",
  "Inspect moving conveyor parts",
  "Read date codes on curved bottles",
  "Verify PCB assembly presence",
];

function applyChip(chip: string, set: (s: SelectorState) => void, prev: SelectorState) {
  const next = { ...prev };
  if (chip.includes("OCR")) {
    next.goal = "OCR / code reading";
    next.part = "Printed label on packaging";
    next.surface = "Matte / diffuse";
    next.targetFeature = "Character height ~2 mm";
  } else if (chip.includes("scratches")) {
    next.goal = "Defect detection";
    next.part = "Machined / brushed metal surface";
    next.surface = "Semi-gloss";
    next.targetFeature = "Scratches ~50 µm wide";
  } else if (chip.includes("transparent")) {
    next.goal = "Dimensional measurement";
    next.part = "Transparent molded part";
    next.surface = "Transparent";
    next.targetFeature = "±20 µm measurement tolerance";
  } else if (chip.includes("conveyor")) {
    next.goal = "Presence / absence";
    next.part = "Discrete parts on a moving conveyor";
    next.surface = "Matte / diffuse";
    next.speed = "Continuous moving";
  } else if (chip.includes("date codes")) {
    next.goal = "OCR / code reading";
    next.part = "Curved plastic bottle";
    next.surface = "Semi-gloss";
    next.targetFeature = "Character height ~1.5 mm";
  } else if (chip.includes("PCB")) {
    next.goal = "Presence / absence";
    next.part = "Populated PCB assembly";
    next.surface = "Mixed matte / specular";
    next.targetFeature = "0402 components";
  }
  set(next);
}

function SelectorPage() {
  const [state, setState] = useState<SelectorState>(INITIAL);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const update =
    (k: keyof SelectorState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setState((s) => ({ ...s, [k]: e.target.value }));

  const next = () => {
    if (step === 0 && !state.goal) return setError("Select an application goal to continue.");
    if (step === 1 && state.part.trim().length < 4)
      return setError("Describe the part / material (at least a few words).");
    setError(null);
    if (step < STEPS.length - 1) setStep(step + 1);
    else submit();
  };

  const back = () => {
    setError(null);
    if (step > 0) setStep(step - 1);
  };

  const submit = () => {
    sessionStorage.setItem("ioo:selector", JSON.stringify(state));
    navigate({ to: "/selector/results" });
  };

  return (
    <div className="w-full max-w-full">
      <PageHeader
        eyebrow="Engineering Intake"
        title="IOO AI Selector"
        description="A guided intake that turns your inspection problem into candidate lighting, camera, and lens references. Recommendations are engineering suggestions and require IOO review before deployment."
        actions={<ManualReviewBadge />}
      />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-6">
        {/* Main intake */}
        <div className="min-w-0">
          {/* Prompt chips */}
          <div className="mb-4 rounded border border-border bg-surface p-3">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-navy">
              <Sparkles className="h-3.5 w-3.5 text-amber" />
              Start from an example
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROMPT_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => applyChip(chip, setState, state)}
                  className="rounded-full border border-navy/40 bg-background px-2.5 py-1 text-xs font-medium text-navy hover:bg-navy hover:text-navy-foreground"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Stepper */}
          <div className="mb-4 flex flex-wrap items-center gap-1 text-[11px]">
            {STEPS.map((s, i) => {
              const active = i === step;
              const done = i < step;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setStep(i)}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-semibold ${
                    active
                      ? "border-navy bg-navy text-navy-foreground"
                      : done
                      ? "border-navy/40 bg-navy/5 text-navy"
                      : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {done ? <Check className="h-3 w-3" /> : <span>{i + 1}</span>}
                  <span className="hidden sm:inline">{s.title}</span>
                </button>
              );
            })}
          </div>

          {/* Step panel */}
          <div className="rounded border border-border bg-card p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-amber">
              Step {step + 1} of {STEPS.length}
            </div>
            <h2 className="mt-0.5 text-lg font-bold text-navy">{STEPS[step].title}</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">{STEPS[step].hint}</p>

            <div className="mt-4 space-y-4">
              {step === 0 ? (
                <Field label="Inspection goal">
                  <select value={state.goal} onChange={update("goal")} className="input">
                    <option value="">Select…</option>
                    <option>Presence / absence</option>
                    <option>Defect detection</option>
                    <option>Dimensional measurement</option>
                    <option>OCR / code reading</option>
                    <option>Color verification</option>
                    <option>Surface texture / finish</option>
                  </select>
                </Field>
              ) : null}

              {step === 1 ? (
                <>
                  <Field label="Part / material" hint="e.g. anodized aluminum housing, PET bottle, FR4 PCB">
                    <textarea rows={2} value={state.part} onChange={update("part")} className="input" />
                  </Field>
                  <Field label="Surface / reflectivity">
                    <select value={state.surface} onChange={update("surface")} className="input">
                      <option value="">Select…</option>
                      <option>Matte / diffuse</option>
                      <option>Semi-gloss</option>
                      <option>Specular / mirror</option>
                      <option>Transparent</option>
                      <option>Translucent</option>
                      <option>Textured / rough</option>
                      <option>Mixed matte / specular</option>
                    </select>
                  </Field>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <Field label="Field of view (mm)" hint="Width × height">
                    <input value={state.fov} onChange={update("fov")} placeholder="e.g. 80 × 60" className="input" />
                  </Field>
                  <Field label="Working distance (mm)">
                    <input value={state.workingDistance} onChange={update("workingDistance")} className="input" />
                  </Field>
                </>
              ) : null}

              {step === 3 ? (
                <Field label="Smallest feature or defect to detect">
                  <input value={state.targetFeature} onChange={update("targetFeature")} className="input" placeholder="e.g. 50 µm scratch, 1.5 mm character" />
                </Field>
              ) : null}

              {step === 4 ? (
                <Field label="Speed / trigger">
                  <select value={state.speed} onChange={update("speed")} className="input">
                    <option value="">Select…</option>
                    <option>Static / low speed</option>
                    <option>Continuous moving</option>
                    <option>High speed — strobing required</option>
                  </select>
                </Field>
              ) : null}

              {step === 5 ? (
                <Field label="Environment">
                  <select value={state.environment} onChange={update("environment")} className="input">
                    <option value="">Select…</option>
                    <option>Clean lab / office</option>
                    <option>Light industrial</option>
                    <option>Washdown / IP65+</option>
                    <option>High temperature</option>
                    <option>Hazardous location</option>
                  </select>
                </Field>
              ) : null}

              {step === 6 ? (
                <>
                  <Field label="Existing camera (optional)">
                    <input value={state.cameraKnown} onChange={update("cameraKnown")} className="input" placeholder="Model or blank" />
                  </Field>
                  <Field label="Existing lens (optional)">
                    <input value={state.lensKnown} onChange={update("lensKnown")} className="input" placeholder="Focal / mount or blank" />
                  </Field>
                  <Field label="Existing light (optional)">
                    <input value={state.lightKnown} onChange={update("lightKnown")} className="input" placeholder="Family or blank" />
                  </Field>
                  <Field label="Anything else for IOO engineering?">
                    <textarea rows={2} value={state.notes} onChange={update("notes")} className="input" />
                  </Field>
                </>
              ) : null}

              {error ? (
                <div className="rounded border border-amber/60 bg-amber/10 px-3 py-2 text-xs text-navy">
                  {error}
                </div>
              ) : null}
            </div>

            <div className="mt-5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={back}
                disabled={step === 0}
                className="inline-flex items-center gap-1 rounded border border-border px-3 py-1.5 text-xs font-semibold text-navy disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-1 rounded bg-navy px-4 py-1.5 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
              >
                {step === STEPS.length - 1 ? "Generate recommendation" : "Next"}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right rail — what you get */}
        <aside className="min-w-0 rounded border border-border bg-surface p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-amber">You'll get</div>
          <ul className="mt-2 space-y-2 text-sm text-navy">
            <li>• Suggested lighting approach and geometry</li>
            <li>• Candidate camera reference (sensor / interface)</li>
            <li>• Candidate lens reference (focal / mount)</li>
            <li>• Mounting / fixture direction (stand, plate, rails)</li>
            <li>• Smart-camera lighting path if applicable</li>
            <li>• Optical accessories (filter, polarizer, calibration)</li>
            <li>• Data / sample image notes</li>
            <li>• Unknowns to confirm before deployment</li>
            <li>• One-click Review &amp; Quote</li>
          </ul>
          <div className="mt-4 rounded border border-amber/40 bg-amber/10 p-3 text-[11px] text-navy">
            Recommendations are an engineering aid. IOO application engineers confirm final fit,
            including camera / lens / lighting compatibility, environment, and cabling. No pricing,
            inventory, lead time, warranty, or delivery is committed here.
          </div>
          <Link
            to="/quote"
            className="mt-3 block rounded border border-navy px-3 py-1.5 text-center text-xs font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
          >
            Skip — go straight to Review &amp; Quote
          </Link>
        </aside>
      </div>

      <style>{`
        .input {
          width: 100%;
          border: 1px solid var(--color-input);
          background: var(--color-background);
          border-radius: 0.375rem;
          padding: 0.45rem 0.6rem;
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
