import assert from "node:assert/strict";
import test from "node:test";
import { NOT_SURE_MODEL } from "../src/data/catalog.ts";
import {
  deliverQuote,
  newReference,
  notifyRecipients,
  type QuoteEnv,
} from "../src/lib/quote.delivery.ts";

const good = {
  name: "Ada Lovelace",
  email: "Ada@Analytical.example",
  company: "Analytical Engines",
  country: "United Kingdom",
  application: "Solder joints on a small PCB.",
  model: "WO-P180 — Portable linear-motor platform",
  quantity: "2",
  timeline: "Within 30 days",
  message: "Need the instrument case.",
  hp_company_url: "",
};

const configured: QuoteEnv = {
  SUPABASE_URL: "https://example.supabase.co/",
  SUPABASE_SERVICE_ROLE_KEY: "service-role-test",
  RESEND_API_KEY: "test-key",
  QUOTE_NOTIFY_TO: "one@example.com, two@example.com",
  QUOTE_FROM: "WOLAB <quotes@example.com>",
  dev: false,
};

const emptyEnv: QuoteEnv = {
  SUPABASE_URL: "",
  SUPABASE_SERVICE_ROLE_KEY: "",
  RESEND_API_KEY: "",
  QUOTE_NOTIFY_TO: "",
  QUOTE_FROM: "",
  dev: true,
};

function logger() {
  const lines: string[] = [];
  return {
    lines,
    log: {
      log: (...args: unknown[]) => {
        lines.push(args.map(String).join(" "));
      },
      error: (...args: unknown[]) => {
        lines.push(args.map(String).join(" "));
      },
    },
  };
}

function callsOf(impl: { calls: Array<{ url: string; init?: RequestInit }> }) {
  return impl.calls;
}

function mockFetch(handler: (url: string, init: RequestInit | undefined, index: number) => Response) {
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  const fetchImpl: typeof fetch = async (input, init) => {
    const url = String(input);
    calls.push({ url, init });
    return handler(url, init, calls.length);
  };
  return { fetchImpl, calls };
}

test("reference and notify list", () => {
  const seen = new Set<string>();
  for (let i = 0; i < 30; i++) {
    const reference = newReference();
    assert.match(reference, /^WQ-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8}$/);
    seen.add(reference);
  }
  assert.ok(seen.size > 20);
  const to = notifyRecipients(" one@example.com, two@example.com;three@example.com ");
  assert.deepEqual(to, ["one@example.com", "two@example.com", "three@example.com"]);
  assert.equal(to.every((item) => typeof item === "string"), true);
});

test("dev without env logs the submission and succeeds", async () => {
  const { fetchImpl, calls } = mockFetch(() => {
    throw new Error("should not send");
  });
  const log = logger();
  const result = await deliverQuote(good, emptyEnv, { fetchImpl, log: log.log });
  assert.equal(result.ok, true);
  assert.equal(result.delivery, "logged");
  assert.match(result.reference ?? "", /^WQ-/);
  assert.equal(calls.length, 0);
  const text = log.lines.join("\n");
  assert.match(text, /wolab_quote_logged/);
  assert.match(text, /ada@analytical.example/);
});

test("production without env does not pretend the quote was sent", async () => {
  const { fetchImpl, calls } = mockFetch(() => {
    throw new Error("should not send");
  });
  const log = logger();
  const result = await deliverQuote(good, { ...emptyEnv, dev: false }, { fetchImpl, log: log.log });
  assert.equal(result.ok, false);
  assert.equal(result.delivery, "unconfigured");
  assert.equal(result.reference, undefined);
  assert.equal(calls.length, 0);
  assert.match(log.lines.join("\n"), /wolab_quote_logged/);
});

test("honeypot and invalid input do not call the network", async () => {
  const { fetchImpl, calls } = mockFetch(() => {
    throw new Error("should not send");
  });
  const honeypot = await deliverQuote(
    { ...good, hp_company_url: "https://spam.example" },
    configured,
    { fetchImpl },
  );
  assert.equal(honeypot.ok, true);
  assert.equal(honeypot.delivery, "honeypot");
  const invalid = await deliverQuote({ ...good, email: "not-an-email" }, configured, { fetchImpl });
  assert.equal(invalid.ok, false);
  assert.equal(invalid.delivery, "rejected");
  assert.match(invalid.fieldErrors?.email ?? "", /work email/i);
  assert.equal(calls.length, 0);
});

test("configured submit inserts over REST and emails a flat string array", async () => {
  const { fetchImpl, calls } = mockFetch((url) => {
    if (url.includes("wolab_quote_requests")) return new Response(null, { status: 201 });
    return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
  });
  const result = await deliverQuote(
    { ...good, model: NOT_SURE_MODEL, name: "Ada\nLovelace" },
    configured,
    { fetchImpl },
  );
  assert.equal(result.ok, true);
  assert.equal(result.delivery, "sent");
  assert.equal(calls.length, 2);

  const insert = callsOf({ calls })[0];
  assert.equal(insert.url, "https://example.supabase.co/rest/v1/wolab_quote_requests");
  const headers = insert.init?.headers as Record<string, string>;
  assert.equal(headers.apikey, configured.SUPABASE_SERVICE_ROLE_KEY);
  assert.equal(headers.Authorization, `Bearer ${configured.SUPABASE_SERVICE_ROLE_KEY}`);
  const row = JSON.parse(String(insert.init?.body));
  assert.equal(row.email, "ada@analytical.example");
  assert.equal(row.name, "Ada Lovelace");
  assert.equal(row.model, NOT_SURE_MODEL);
  assert.equal("hp_company_url" in row, false);
  assert.match(row.reference, /^WQ-/);

  const email = JSON.parse(String(calls[1].init?.body));
  assert.deepEqual(email.to, ["one@example.com", "two@example.com"]);
  assert.equal(Array.isArray(email.to), true);
  assert.equal(email.to.every((item: unknown) => typeof item === "string"), true);
  assert.equal(email.from, configured.QUOTE_FROM);
  assert.match(email.text, new RegExp(row.reference));
  assert.equal(email.text.includes("hp_company_url"), false);
});

test("a saved quote still returns the reference when email fails", async () => {
  const { fetchImpl } = mockFetch((url) => {
    if (url.includes("wolab_quote_requests")) return new Response(null, { status: 201 });
    return new Response(JSON.stringify({ message: "blocked" }), { status: 403 });
  });
  const result = await deliverQuote(good, configured, { fetchImpl });
  assert.equal(result.ok, false);
  assert.equal(result.delivery, "saved_without_email");
  assert.match(result.reference ?? "", /^WQ-/);
});

test("insert errors are scrubbed and conflicts retry", async () => {
  let inserts = 0;
  const log = logger();
  const { fetchImpl } = mockFetch((url) => {
    if (url.includes("wolab_quote_requests")) {
      inserts += 1;
      if (inserts === 1) {
        return new Response(
          JSON.stringify({
            code: "23505",
            message: "duplicate eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.aaa.bbb",
          }),
          { status: 409 },
        );
      }
      return new Response(null, { status: 201 });
    }
    return new Response(null, { status: 200 });
  });
  const result = await deliverQuote(good, configured, { fetchImpl, log: log.log });
  assert.equal(result.delivery, "sent");
  assert.equal(inserts, 2);
  const text = log.lines.join("\n");
  assert.equal(text.includes("eyJhbGci"), false);
  assert.match(text, /\[redacted\]/);
});
