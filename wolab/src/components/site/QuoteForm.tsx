import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { TIMELINES, fieldErrorsFrom, quoteSchema, type QuoteResponse } from "@/lib/quote.schema";
import { quoteModelOptions, resolveModelChoice } from "@/data/catalog";
import { submitQuote } from "@/lib/quote.functions";
import { cx } from "@/lib/cx";
import { primaryClass, secondaryClass } from "./buttonStyles";

type Values = {
  name: string;
  email: string;
  company: string;
  country: string;
  application: string;
  model: string;
  quantity: string;
  timeline: string;
  message: string;
  hp_company_url: string;
};

const empty: Values = {
  name: "",
  email: "",
  company: "",
  country: "",
  application: "",
  model: "",
  quantity: "",
  timeline: "",
  message: "",
  hp_company_url: "",
};

const fieldClass =
  "w-full rounded-[4px] border border-input bg-white px-3 py-3 text-base text-ink focus-visible:border-navy focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/15";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function QuoteForm({ initialModel }: { initialModel?: string }) {
  const [values, setValues] = useState<Values>(() => ({
    ...empty,
    model: resolveModelChoice(initialModel),
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<QuoteResponse | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setValues((current) => ({ ...current, model: resolveModelChoice(initialModel) || current.model }));
  }, [initialModel]);

  useEffect(() => {
    if (done?.reference) headingRef.current?.focus();
  }, [done]);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const parsed = quoteSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrorsFrom(parsed.error));
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const result = await submitQuote({ data: values });
      if (result.reference) {
        setDone(result);
        return;
      }
      setFormError(result.message);
      setErrors(result.fieldErrors ?? {});
    } catch {
      setFormError("Something went wrong sending the form. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (done?.reference) {
    return (
      <div data-testid="quote-success" className="max-w-xl">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-3xl font-semibold tracking-tight text-ink outline-none"
        >
          {done.ok ? "Request received" : "Request saved"}
        </h2>
        <p className="mt-6 text-sm font-medium text-muted">Reference</p>
        <p data-testid="quote-reference" className="mt-1 font-mono text-3xl text-navy">
          {done.reference}
        </p>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted">{done.message}</p>
        <Link to="/platforms" className={cx(secondaryClass, "mt-8")}>
          Back to platforms
        </Link>
      </div>
    );
  }

  const described = (id: string) => (errors[id] ? `${id}-error` : undefined);

  return (
    <form data-testid="quote-form" className="relative max-w-xl" onSubmit={onSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => set("name", event.target.value)}
            className={fieldClass}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={described("name")}
            required
          />
        </Field>
        <Field id="email" label="Work email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            value={values.email}
            onChange={(event) => set("email", event.target.value)}
            className={fieldClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={described("email")}
            required
          />
        </Field>
        <Field id="company" label="Company" error={errors.company}>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => set("company", event.target.value)}
            className={fieldClass}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={described("company")}
            required
          />
        </Field>
        <Field id="country" label="Country" error={errors.country}>
          <input
            id="country"
            name="country"
            autoComplete="country-name"
            value={values.country}
            onChange={(event) => set("country", event.target.value)}
            className={fieldClass}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={described("country")}
            required
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="application" label="What you inspect" error={errors.application}>
          <textarea
            id="application"
            name="application"
            rows={4}
            value={values.application}
            onChange={(event) => set("application", event.target.value)}
            placeholder="Part size, material, and what the camera has to see."
            className={fieldClass}
            aria-invalid={Boolean(errors.application)}
            aria-describedby={described("application")}
            required
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="model" label="Model of interest" error={errors.model}>
          <select
            id="model"
            name="model"
            value={values.model}
            onChange={(event) => set("model", event.target.value)}
            className={fieldClass}
            aria-invalid={Boolean(errors.model)}
            aria-describedby={described("model")}
            required
          >
            <option value="">Select a model</option>
            {quoteModelOptions().map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field id="quantity" label="Quantity" error={errors.quantity}>
          <input
            id="quantity"
            name="quantity"
            inputMode="numeric"
            value={values.quantity}
            onChange={(event) => set("quantity", event.target.value)}
            placeholder="1"
            className={fieldClass}
            aria-invalid={Boolean(errors.quantity)}
            aria-describedby={described("quantity")}
            required
          />
        </Field>
        <Field id="timeline" label="Timeline" error={errors.timeline}>
          <select
            id="timeline"
            name="timeline"
            value={values.timeline}
            onChange={(event) => set("timeline", event.target.value)}
            className={fieldClass}
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={described("timeline")}
            required
          >
            <option value="">Select a timeline</option>
            {TIMELINES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field id="message" label="Message" error={errors.message}>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => set("message", event.target.value)}
            placeholder="Mounting constraints, part weight, or anything else we should know."
            className={fieldClass}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={described("message")}
          />
        </Field>
      </div>

      <div className="absolute left-0 top-0 h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="hp_company_url">Company website</label>
        <input
          id="hp_company_url"
          name="hp_company_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.hp_company_url}
          onChange={(event) => set("hp_company_url", event.target.value)}
        />
      </div>

      {formError ? (
        <p role="alert" className="mt-5 text-sm text-danger">
          {formError}
        </p>
      ) : null}

      <button type="submit" className={cx(primaryClass, "mt-6 w-full sm:w-auto")} disabled={pending}>
        {pending ? "Sending…" : "Request a quote"}
      </button>
      <p className="mt-4 text-sm text-muted">We use this only to reply about your quote.</p>
      <noscript>
        <p className="mt-4 text-sm text-danger">JavaScript is required to send this form.</p>
      </noscript>
    </form>
  );
}
