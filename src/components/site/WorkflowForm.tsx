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
}: WorkflowFormProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [result, setResult] = useState<{
    ok: boolean;
    mode: string;
    message: string;
    reference?: string;
  } | null>(null);

  function validateValue(f: WorkflowFormProps["fields"][number], raw: unknown): string | null {
    const v = String(raw ?? "").trim();
    if (f.required && !v) return `${f.label} is required.`;
    if (f.type === "email" && v) {
      if (!EMAIL_RE.test(v)) return "Please enter a valid email address.";
      if (
        /work\s*email/i.test(f.label) &&
        FREE_EMAIL_DOMAINS.has(v.split("@")[1]?.toLowerCase() ?? "")
      ) {
        return "Please use a work email address so an engineer can verify the request.";
      }
    }
    const sumKey =
      summaryField ??
      (fields.find((x) => x.name === "application")
        ? "application"
        : fields.find((x) => x.name === "message")
          ? "message"
          : fields.find((x) => x.name === "capability")
            ? "capability"
            : null);
    if (sumKey && f.name === sumKey && v && v.length < minSummaryLength) {
      return `Please provide at least ${minSummaryLength} characters so an engineer can review it.`;
    }
    return null;
  }

    setError(null);
    setFieldErrors({});
    const formData = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = {};
    formData.forEach((v, k) => (payload[k] = v));

    const errs: Record<string, string> = {};

    // Required field guard (per-field inline)
    for (const f of fields) {
      if (f.required && !String(payload[f.name] ?? "").trim()) {
        errs[f.name] = `${f.label} is required.`;
      }
    }
    // Email format + work-email heuristic
    const emailField = fields.find((f) => f.type === "email");
    if (emailField && !errs[emailField.name]) {
      const v = String(payload[emailField.name] ?? "").trim();
      if (v && !EMAIL_RE.test(v)) {
        errs[emailField.name] = "Please enter a valid email address.";
      } else if (
        v &&
        /work\s*email/i.test(emailField.label) &&
        FREE_EMAIL_DOMAINS.has(v.split("@")[1]?.toLowerCase() ?? "")
      ) {
        errs[emailField.name] =
          "Please use a work email address so an engineer can verify the request.";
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
    if (sumKey && !errs[sumKey]) {
      const v = String(payload[sumKey] ?? "").trim();
      if (v && v.length < minSummaryLength) {
        errs[sumKey] = `Please provide at least ${minSummaryLength} characters so an engineer can review it.`;
      }
    }

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setError("Please correct the highlighted fields and try again.");
      return;
    }

    setBusy(true);
    try {
      const merged = { ...payload, ...(extraPayload ?? {}) };
      const r = await submitWorkflow(kind, merged);
      setResult(r);
    } catch {
      setError("Submission failed. Please retry or contact us directly.");
    } finally {
      setBusy(false);
    }
  }

  if (result?.ok) {
    return (
      <div className="rounded border border-border bg-surface p-6" role="status" aria-live="polite">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={result.mode === "backend" ? "navy" : "warning"}>
            {result.mode === "backend" ? "Received" : "Captured (prototype)"}
          </Badge>
          <ManualReviewBadge />
        </div>
        <h2 className="mt-3 text-lg font-bold text-navy">
          {successTitle ?? "Your inquiry has been received for manual engineering review."}
        </h2>
        <p className="mt-2 text-sm text-foreground">
          {successMessage ?? result.message}
        </p>
        {result.reference ? (
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            Reference: {result.reference}
          </p>
        ) : null}
        <p className="mt-4 text-xs text-muted-foreground">
          Recommendations are reviewed by IOO engineering before final confirmation. No pricing,
          inventory, shipping, warranty, or sample approval is implied by this submission.
        </p>
      </div>
    );
  }


  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((f) => {
          const fieldErr = fieldErrors[f.name];
          const common = {
            name: f.name,
            required: f.required,
            placeholder: f.placeholder,
            defaultValue: f.defaultValue,
            "aria-invalid": fieldErr ? true : undefined,
            className:
              "w-full rounded border bg-background px-2.5 py-2 text-sm focus:outline-none " +
              (fieldErr
                ? "border-amber focus:border-amber"
                : "border-input focus:border-navy"),
          } as const;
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
              {fieldErr ? (
                <div className="mt-1 text-[11px] text-amber" role="alert">
                  {fieldErr}
                </div>
              ) : null}
            </label>
          );
        })}
      </div>
      {error ? (
        <div
          role="alert"
          aria-live="polite"
          className="rounded border border-amber/60 bg-amber/10 px-3 py-2 text-xs text-amber"
        >
          {error}
        </div>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-border bg-surface p-3 text-xs text-muted-foreground">
        <span className="max-w-prose">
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

