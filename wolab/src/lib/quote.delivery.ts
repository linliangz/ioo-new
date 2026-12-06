import {
  fieldErrorsFrom,
  honeypotTripped,
  quoteSchema,
  type QuoteResponse,
  type QuoteSubmission,
} from "./quote.schema.ts";

export type QuoteEnv = {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  RESEND_API_KEY: string;
  QUOTE_NOTIFY_TO: string;
  QUOTE_FROM: string;
  /** True for `vite dev` / an explicit development runtime. */
  dev: boolean;
};

export type QuoteDeliveryResult = QuoteResponse & {
  delivery:
    | "logged"
    | "sent"
    | "saved_without_email"
    | "honeypot"
    | "unconfigured"
    | "rejected"
    | "error";
};

type Log = {
  log: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
};

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const RECEIVED = "Request received. We will reply to your work email. Keep this reference.";
const SAVED_NO_EMAIL =
  "We saved your request, but the notification email did not send. Keep this reference.";
const NOT_CONFIGURED = "Quote delivery is not configured yet. Please try again later.";
const SAVE_FAILED = "We could not save your request. Please try again.";
const CHECK_FIELDS = "Check the highlighted fields.";

export function newReference(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let code = "WQ-";
  for (const byte of bytes) {
    code += ALPHABET[byte % ALPHABET.length];
  }
  return code;
}

/** Comma, semicolon, or newline separated. Always a flat list of strings. */
export function notifyRecipients(raw: string): string[] {
  return raw
    .split(/[,;\n]/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export function quoteEmailText(reference: string, row: QuoteSubmission): string {
  return [
    `WOLAB quote ${reference}`,
    "",
    `Name: ${row.name}`,
    `Work email: ${row.email}`,
    `Company: ${row.company}`,
    `Country: ${row.country}`,
    `What they inspect: ${row.application}`,
    `Model: ${row.model}`,
    `Quantity: ${row.quantity}`,
    `Timeline: ${row.timeline}`,
    `Message: ${row.message || "(none)"}`,
  ].join("\n");
}

function missingEnv(env: QuoteEnv): string[] {
  const missing: string[] = [];
  if (!env.SUPABASE_URL) missing.push("SUPABASE_URL");
  if (!env.SUPABASE_SERVICE_ROLE_KEY) missing.push("SUPABASE_SERVICE_ROLE_KEY");
  if (!env.RESEND_API_KEY) missing.push("RESEND_API_KEY");
  if (!env.QUOTE_FROM) missing.push("QUOTE_FROM");
  if (notifyRecipients(env.QUOTE_NOTIFY_TO).length === 0) missing.push("QUOTE_NOTIFY_TO");
  return missing;
}

function scrub(value: string): string {
  return value
    .replace(/eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, "[redacted]")
    .replace(/\b(sb_secret|sb_publishable|re_)[A-Za-z0-9_-]{6,}/g, "[redacted]")
    .slice(0, 300);
}

function supabaseEndpoint(url: string): string {
  const base = url.replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
  return `${base}/rest/v1/wolab_quote_requests`;
}

function submissionRow(reference: string, row: QuoteSubmission) {
  return {
    reference,
    name: row.name,
    email: row.email,
    company: row.company,
    country: row.country,
    application: row.application,
    model: row.model,
    quantity: row.quantity,
    timeline: row.timeline,
    message: row.message,
  };
}

function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}

function multiLine(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

export async function deliverQuote(
  raw: unknown,
  env: QuoteEnv,
  deps?: { fetchImpl?: typeof fetch; log?: Log },
): Promise<QuoteDeliveryResult> {
  const fetchImpl = deps?.fetchImpl ?? fetch;
  const log = deps?.log ?? console;

  if (honeypotTripped(raw)) {
    log.log(JSON.stringify({ event: "wolab_quote_honeypot" }));
    return {
      ok: true,
      delivery: "honeypot",
      reference: newReference(),
      message: RECEIVED,
    };
  }

  const parsed = quoteSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      delivery: "rejected",
      message: CHECK_FIELDS,
      fieldErrors: fieldErrorsFrom(parsed.error),
    };
  }

  const submission: QuoteSubmission = {
    ...parsed.data,
    name: singleLine(parsed.data.name),
    company: singleLine(parsed.data.company),
    country: singleLine(parsed.data.country),
    quantity: singleLine(parsed.data.quantity),
    application: multiLine(parsed.data.application),
    message: multiLine(parsed.data.message),
  };

  const missing = missingEnv(env);
  if (missing.length > 0) {
    const reference = newReference();
    log.log(
      JSON.stringify({
        event: "wolab_quote_logged",
        dev: env.dev,
        missing,
        reference,
        submission: submissionRow(reference, submission),
      }),
    );
    if (env.dev) {
      return { ok: true, delivery: "logged", reference, message: RECEIVED };
    }
    return { ok: false, delivery: "unconfigured", message: NOT_CONFIGURED };
  }

  const to = notifyRecipients(env.QUOTE_NOTIFY_TO);
  if (!Array.isArray(to) || to.some((item) => typeof item !== "string")) {
    log.error(JSON.stringify({ event: "wolab_quote_recipients_invalid" }));
    return { ok: false, delivery: "error", message: SAVE_FAILED };
  }

  let lastStatus = 0;
  for (let attempt = 0; attempt < 2; attempt++) {
    const reference = newReference();
    const inserted = await insertQuote(fetchImpl, log, env, reference, submission);
    if (inserted.ok) {
      const emailed = await sendQuoteEmail(fetchImpl, log, env, to, reference, submission);
      if (emailed) {
        log.log(JSON.stringify({ event: "wolab_quote_sent", reference }));
        return { ok: true, delivery: "sent", reference, message: RECEIVED };
      }
      return {
        ok: false,
        delivery: "saved_without_email",
        reference,
        message: SAVED_NO_EMAIL,
      };
    }
    lastStatus = inserted.status;
    if (!inserted.conflict) break;
  }

  log.error(JSON.stringify({ event: "wolab_quote_insert_gave_up", status: lastStatus }));
  return { ok: false, delivery: "error", message: SAVE_FAILED };
}

async function insertQuote(
  fetchImpl: typeof fetch,
  log: Log,
  env: QuoteEnv,
  reference: string,
  submission: QuoteSubmission,
): Promise<{ ok: true } | { ok: false; status: number; conflict: boolean }> {
  try {
    const response = await fetchImpl(supabaseEndpoint(env.SUPABASE_URL), {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(submissionRow(reference, submission)),
      signal: AbortSignal.timeout(12_000),
    });
    if (response.ok) return { ok: true };
    const detail = scrub(await response.text());
    log.error(
      JSON.stringify({
        event: "wolab_quote_insert_failed",
        reference,
        status: response.status,
        detail,
      }),
    );
    const conflict = response.status === 409 || detail.includes("23505");
    return { ok: false, status: response.status, conflict };
  } catch (error) {
    log.error(
      JSON.stringify({
        event: "wolab_quote_insert_failed",
        reference,
        error: error instanceof Error ? error.name : "Error",
      }),
    );
    return { ok: false, status: 0, conflict: false };
  }
}

async function sendQuoteEmail(
  fetchImpl: typeof fetch,
  log: Log,
  env: QuoteEnv,
  to: string[],
  reference: string,
  submission: QuoteSubmission,
): Promise<boolean> {
  try {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.QUOTE_FROM,
        to,
        reply_to: submission.email,
        subject: `WOLAB quote ${reference}`,
        text: quoteEmailText(reference, submission),
      }),
      signal: AbortSignal.timeout(12_000),
    });
    if (response.ok) return true;
    const detail = scrub(await response.text());
    log.error(
      JSON.stringify({
        event: "wolab_quote_email_failed",
        reference,
        status: response.status,
        detail,
      }),
    );
    return false;
  } catch (error) {
    log.error(
      JSON.stringify({
        event: "wolab_quote_email_failed",
        reference,
        error: error instanceof Error ? error.name : "Error",
      }),
    );
    return false;
  }
}
