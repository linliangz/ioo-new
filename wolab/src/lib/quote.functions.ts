import { createServerFn } from "@tanstack/react-start";
import { deliverQuote, type QuoteEnv } from "./quote.delivery.ts";
import type { QuoteResponse } from "./quote.schema.ts";

/**
 * Read worker env inside the handler. A module-scope `process.env.X` is empty
 * on Cloudflare because bindings arrive per request. Dynamic `process.env[name]`
 * also keeps Vite from inlining a missing value at build time.
 */
function readEnvValue(name: string): string {
  const value = process.env[name];
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  if (!trimmed || trimmed === "undefined" || trimmed === "null") return "";
  return trimmed;
}

function readEnv(): QuoteEnv {
  return {
    SUPABASE_URL: readEnvValue("SUPABASE_URL"),
    SUPABASE_SERVICE_ROLE_KEY: readEnvValue("SUPABASE_SERVICE_ROLE_KEY"),
    RESEND_API_KEY: readEnvValue("RESEND_API_KEY"),
    QUOTE_NOTIFY_TO: readEnvValue("QUOTE_NOTIFY_TO"),
    QUOTE_FROM: readEnvValue("QUOTE_FROM"),
    dev: import.meta.env.DEV === true || readEnvValue("NODE_ENV") === "development",
  };
}

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => input)
  .handler(async ({ data }): Promise<QuoteResponse> => {
    const result = await deliverQuote(data, readEnv());
    if (result.delivery === "honeypot") {
      return { ok: true, message: result.message, reference: result.reference };
    }
    return {
      ok: result.ok,
      message: result.message,
      reference: result.reference,
      fieldErrors: result.fieldErrors,
    };
  });
