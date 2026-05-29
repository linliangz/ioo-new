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
  /** Field name treated as the application/message summary for quality guard. Default: "application" or "message". */
  summaryField?: string;
  /** Minimum length for the summary field (anti-spam quality guard). Default 30. */
  minSummaryLength?: number;
  /** Custom success headline (default: "Request captured"). */
  successTitle?: string;
  /** Custom success body text. */
  successMessage?: string;
  /** Optional extra payload to merge into submission (e.g., source_page). */
  extraPayload?: Record<string, unknown>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Block obvious free-mail / disposable when "work email" is requested
const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com",
  "aol.com", "qq.com", "163.com", "126.com", "mail.com", "proton.me",
]);

export function WorkflowForm({
  kind,
  fields,
  submitLabel,
  intro,
  summaryField,
  minSummaryLength = 30,
  successTitle,
  successMessage,
  extraPayload,
}: WorkflowFormProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{
    ok: boolean;
    mode: string;
    message: string;
    reference?: string;
  } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = {};
    formData.forEach((v, k) => (payload[k] = v));

    // Required field guard (defense in depth — browser also enforces)
    for (const f of fields) {
      if (f.required && !String(payload[f.name] ?? "").trim()) {
        setError(`Required field missing: ${f.label}`);
        return;
      }
    }
    // Email format
    const emailField = fields.find((f) => f.type === "email");
    if (emailField) {
      const v = String(payload[emailField.name] ?? "").trim();
      if (v && !EMAIL_RE.test(v)) {
        setError("Please enter a valid work email address.");
        return;
      }
    }
    // Summary min length (anti-spam quality guard)
    const sumKey =
      summaryField ??
      (fields.find((f) => f.name === "application")
        ? "application"
        : fields.find((f) => f.name === "message")
          ? "message"
          : fields.find((f) => f.name === "capability")
            ? "capability"
            : null);
    if (sumKey) {
      const v = String(payload[sumKey] ?? "").trim();
      if (v && v.length < minSummaryLength) {
        setError(
          `Please provide at least ${minSummaryLength} characters in the description so an engineer can review it.`,
        );
        return;
      }
    }

    setBusy(true);
    try {
      const r = await submitWorkflow(kind, payload);
      setResult(r);
    } catch {
      setError("Submission failed. Please retry, or contact IOO directly.");
    } finally {
      setBusy(false);
    }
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
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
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
      {error ? (
        <div
          role="alert"
          className="rounded border border-amber/60 bg-amber/10 px-3 py-2 text-xs text-amber"
        >
          {error}
        </div>
      ) : null}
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
