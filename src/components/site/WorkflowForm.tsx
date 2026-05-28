import { useState, type ReactNode } from "react";
import { submitWorkflow, type WorkflowKind } from "@/lib/ioo-api";
import { Badge, ManualReviewBadge } from "./Badges";

interface WorkflowFormProps {
  kind: WorkflowKind;
  fields: Array<{
    name: string;
    label: string;
    type?: "text" | "email" | "tel" | "textarea" | "select";
    required?: boolean;
    placeholder?: string;
    options?: string[];
    defaultValue?: string;
  }>;
  submitLabel: string;
  intro?: ReactNode;
}

export function WorkflowForm({ kind, fields, submitLabel, intro }: WorkflowFormProps) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    mode: string;
    message: string;
    reference?: string;
  } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const formData = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = {};
    formData.forEach((v, k) => (payload[k] = v));
    const r = await submitWorkflow(kind, payload);
    setResult(r);
    setBusy(false);
  }

  if (result?.ok) {
    return (
      <div className="rounded border border-border bg-surface p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={result.mode === "backend" ? "navy" : "warning"}>
            {result.mode === "backend" ? "Received" : "Local prototype only"}
          </Badge>
          <ManualReviewBadge />
        </div>
        <h2 className="mt-3 text-lg font-bold text-navy">Request captured</h2>
        <p className="mt-2 text-sm text-foreground">{result.message}</p>
        {result.reference ? (
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            Reference: {result.reference}
          </p>
        ) : null}
        <p className="mt-4 text-xs text-muted-foreground">
          This is not a price, sample, document, or contract commitment. IOO application
          engineering reviews every request manually before responding.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {intro ? <div className="rounded border border-border bg-surface p-4 text-sm">{intro}</div> : null}
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((f) => {
          const common = {
            name: f.name,
            required: f.required,
            placeholder: f.placeholder,
            defaultValue: f.defaultValue,
            className:
              "w-full rounded border border-input bg-background px-2.5 py-1.5 text-sm focus:border-navy focus:outline-none",
          };
          return (
            <label
              key={f.name}
              className={f.type === "textarea" ? "md:col-span-2 block" : "block"}
            >
              <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-navy">
                {f.label}
                {f.required ? <span className="text-amber"> *</span> : null}
              </div>
              {f.type === "textarea" ? (
                <textarea rows={4} {...common} />
              ) : f.type === "select" ? (
                <select {...common}>
                  <option value="">Select…</option>
                  {f.options?.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input type={f.type ?? "text"} {...common} />
              )}
            </label>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-3 rounded border border-border bg-surface p-3 text-xs text-muted-foreground">
        <span>
          Submitting captures your request for manual engineering review. No pricing, inventory,
          shipping, warranty, or sample approval is implied or made.
        </span>
        <button
          type="submit"
          disabled={busy}
          className="rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90 disabled:opacity-60"
        >
          {busy ? "Submitting…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
