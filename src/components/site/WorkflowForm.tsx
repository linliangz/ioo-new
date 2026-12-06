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
  /** Field name treated as the application/message summary for quality guard. */
  summaryField?: string;
  /** Minimum length for the summary field (anti-spam quality guard). Default 30. */
  minSummaryLength?: number;
  /** Custom success headline. */
  successTitle?: string;
  /** Custom success body text. */
  successMessage?: string;
  /** Optional extra payload to merge into submission (e.g., source_page). */
  extraPayload?: Record<string, unknown>;
  /** Failure panel body text. */
  failureMessage?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com",
  "aol.com", "qq.com", "163.com", "126.com", "mail.com", "proton.me",
]);

const DEFAULT_FAILURE =
  "Submission failed. Please retry. If the issue persists, use Talk to an Engineer.";

export function WorkflowForm({
  kind,
  fields,
  submitLabel,
  intro: _intro,
  summaryField,
  minSummaryLength = 30,
  successTitle,
  successMessage,
  extraPayload,
  failureMessage,
}: WorkflowFormProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [result, setResult] = useState<{
    ok: boolean;
    message: string;
    reference?: string;
  } | null>(null);

  const sumKey =
    summaryField ??
    (fields.find((x) => x.name === "application")
      ? "application"
      : fields.find((x) => x.name === "message")
        ? "message"
        : fields.find((x) => x.name === "capability")
          ? "capability"
          : null);

  function validateField(f: WorkflowFormProps["fields"][number], raw: unknown): string | null {
    const v = String(raw ?? "").trim();
    if (f.required && !v) {
      if (f.type === "select") return `Please select a ${f.label.toLowerCase()}.`;
      return `${f.label} is required.`;
    }
    if (f.type === "email" && v) {
      const isWork = /work\s*email/i.test(f.label);
      if (!EMAIL_RE.test(v)) {
        return isWork ? "Valid work email is required." : "Please enter a valid email address.";
      }
      if (isWork && FREE_EMAIL_DOMAINS.has(v.split("@")[1]?.toLowerCase() ?? "")) {
        return "Please use a work email address so an engineer can verify the request.";
      }
    }
    if (sumKey && f.name === sumKey && v && v.length < minSummaryLength) {
      return `Please enter at least ${minSummaryLength} characters.`;
    }
    return null;
  }

  function validateAll(payload: Record<string, unknown>): Record<string, string> {
    const errs: Record<string, string> = {};
    for (const f of fields) {
      const e = validateField(f, payload[f.name]);
      if (e) errs[f.name] = e;
    }
    return errs;
  }

  function onFieldChange(name: string, value: unknown) {
    const f = fields.find((x) => x.name === name);
    if (!f) return;
    if (!(submitAttempted || touched[name])) return;
    const err = validateField(f, value);
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (err) next[name] = err;
      else delete next[name];
      return next;
    });
  }

  function onFieldBlur(name: string, value: unknown) {
    setTouched((t) => ({ ...t, [name]: true }));
    const f = fields.find((x) => x.name === name);
    if (!f) return;
    const err = validateField(f, value);
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (err) next[name] = err;
      else delete next[name];
      return next;
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitAttempted(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = {};
    formData.forEach((v, k) => (payload[k] = v));

    const errs = validateAll(payload);
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setError("Please correct the highlighted fields and try again.");
      if (import.meta.env.DEV) {
        console.info("[workflow] submit_failed", { kind, reason: "validation" });
      }
      return;
    }
    setFieldErrors({});

    setBusy(true);
    if (import.meta.env.DEV) console.info("[workflow] submit_started", { kind });
    try {
      const merged = {
        ...payload,
        source_page:
          typeof window !== "undefined" ? `${window.location.pathname}${window.location.search}` : "",
        ...(extraPayload ?? {}),
      };
      const r = await submitWorkflow(kind, merged);
      if (!r.ok) {
        setError(r.message);
        if (import.meta.env.DEV) console.info("[workflow] submit_failed", { kind, reference: r.reference });
        return;
      }
      setResult(r);
      if (import.meta.env.DEV) console.info("[workflow] submit_success", { kind, reference: r.reference });
    } catch {
      setError(failureMessage ?? DEFAULT_FAILURE);
      if (import.meta.env.DEV) console.info("[workflow] submit_failed", { kind, reason: "network_or_backend" });
    } finally {
      setBusy(false);
    }
  }

  function resetForm() {
    setResult(null);
    setError(null);
    setFieldErrors({});
    setTouched({});
    setSubmitAttempted(false);
    setBusy(false);
    setFormKey((k) => k + 1);
  }

  if (result?.ok) {
    return (
      <div className="rounded border border-border bg-surface p-6" role="status" aria-live="polite">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="navy">Received</Badge>
          <ManualReviewBadge />
        </div>
        <h2 className="mt-3 text-lg font-bold text-navy">
          {successTitle ?? "Your inquiry has been received for manual engineering review."}
        </h2>
        <p className="mt-2 text-sm text-foreground">
          {successMessage ?? result.message}
        </p>
        {result.reference ? (
          <div className="mt-4 rounded border border-navy/20 bg-navy/5 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-navy/70">
              Reference ID
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-navy break-all">
              {result.reference}
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Keep this ID for follow-up. IOO may contact you by email for images, drawings, or sample parts.
            </p>
          </div>
        ) : null}
        <p className="mt-4 text-xs text-muted-foreground">
          Recommendations are reviewed by IOO engineering before final confirmation. No pricing,
          inventory, shipping, warranty, or sample approval is implied by this submission.
        </p>
        <div className="mt-4">
          <button
            type="button"
            onClick={resetForm}
            className="rounded border border-navy px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy/5"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form key={formKey} onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((f) => {
          const showErr = submitAttempted || touched[f.name];
          const fieldErr = showErr ? fieldErrors[f.name] : undefined;
          const common = {
            name: f.name,
            required: f.required,
            placeholder: f.placeholder,
            defaultValue: f.defaultValue,
            "aria-invalid": fieldErr ? true : undefined,
            onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
              onFieldChange(f.name, ev.currentTarget.value),
            onBlur: (ev: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
              onFieldBlur(f.name, ev.currentTarget.value),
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
          className="inline-flex items-center gap-2 rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90 disabled:opacity-60"
        >
          {busy ? (
            <>
              <span
                aria-hidden
                className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-navy-foreground/40 border-t-navy-foreground"
              />
              Submitting…
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
      <DebugPanel
        submitState={busy ? "submitting" : error ? "failure" : result?.ok ? "success" : "idle"}
        attempted={submitAttempted}
        fieldErrors={fieldErrors}
      />
    </form>
  );
}

function DebugPanel({
  submitState,
  attempted,
  fieldErrors,
}: {
  submitState: "idle" | "submitting" | "success" | "failure";
  attempted: boolean;
  fieldErrors: Record<string, string>;
}) {
  const enabled =
    typeof window !== "undefined" &&
    (window.localStorage?.getItem("ioo:debug") === "1" ||
      new URLSearchParams(window.location.search).get("debug") === "1");
  if (!enabled) return null;
  const missing = Object.keys(fieldErrors);
  const validation = !attempted ? "untouched" : missing.length === 0 ? "valid" : "invalid";
  return (
    <div className="rounded border border-dashed border-muted-foreground/40 bg-muted/40 px-3 py-2 font-mono text-[11px] text-muted-foreground">
      <div>[debug] submit_state: {submitState}</div>
      <div>[debug] validation: {validation}{missing.length ? ` (missing: ${missing.join(", ")})` : ""}</div>
    </div>
  );
}
