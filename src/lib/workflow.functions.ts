import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import {
  isWorkflowKind,
  leadEmailText,
  mapWorkflowInsert,
  validateLead,
  WORKFLOW_KINDS,
  type WorkflowResult,
} from "./workflow-record";

const Input = z.object({
  kind: z.enum(WORKFLOW_KINDS),
  payload: z.record(z.unknown()),
});

function serverEnv(name: string): string {
  const value = process.env[name];
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed || trimmed === "undefined") return "";
  return trimmed;
}

function missingDeliveryEnv(): string[] {
  const missing: string[] = [];
  if (!serverEnv("SUPABASE_URL") && !serverEnv("VITE_SUPABASE_URL")) missing.push("SUPABASE_URL");
  if (!serverEnv("SUPABASE_SERVICE_ROLE_KEY")) missing.push("SUPABASE_SERVICE_ROLE_KEY");
  if (!serverEnv("RESEND_API_KEY")) missing.push("RESEND_API_KEY");
  if (!serverEnv("IOO_WORKFLOW_NOTIFICATION_FROM")) missing.push("IOO_WORKFLOW_NOTIFICATION_FROM");
  if (!serverEnv("IOO_WORKFLOW_NOTIFICATION_TO")) missing.push("IOO_WORKFLOW_NOTIFICATION_TO");
  return missing;
}

function fromAddress(): string {
  const from = serverEnv("IOO_WORKFLOW_NOTIFICATION_FROM");
  const name = serverEnv("IOO_WORKFLOW_NOTIFICATION_FROM_NAME");
  if (!name || from.includes("<")) return from;
  return `${name} <${from}>`;
}

async function sendLeadEmail(reference: string, text: string): Promise<string | null> {
  const to = serverEnv("IOO_WORKFLOW_NOTIFICATION_TO")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const replyTo = serverEnv("IOO_WORKFLOW_NOTIFICATION_REPLY_TO");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serverEnv("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject: `[IOO] ${reference}`,
      text,
    }),
  });
  if (!response.ok) return `notification email was rejected (${response.status})`;
  return null;
}

export const submitWorkflowRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => Input.parse(input))
  .handler(async ({ data }): Promise<WorkflowResult> => {
    if (!isWorkflowKind(data.kind)) {
      return { ok: false, message: "Unknown request type." };
    }

    const missing = missingDeliveryEnv();
    if (missing.length > 0) {
      return {
        ok: false,
        message: `Lead delivery is not configured. Missing: ${missing.join(", ")}.`,
      };
    }

    const row = mapWorkflowInsert(data.kind, data.payload);
    const invalid = validateLead(data.kind, row);
    if (invalid) return { ok: false, message: invalid };

    const url = serverEnv("SUPABASE_URL") || serverEnv("VITE_SUPABASE_URL");
    const admin = createClient(url, serverEnv("SUPABASE_SERVICE_ROLE_KEY"), {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error } = await admin.from("ioo_workflow_requests").insert(row);
    if (error) {
      console.error("[ioo] workflow_insert_failed", { kind: data.kind, code: error.code });
      return {
        ok: false,
        message: "We could not save your request. Please try again, or email IOO directly.",
      };
    }

    try {
      const emailError = await sendLeadEmail(row.public_reference, leadEmailText(row));
      if (emailError) {
        console.error("[ioo] workflow_email_failed", { reference: row.public_reference });
        return {
          ok: false,
          reference: row.public_reference,
          message: `Your request was saved as ${row.public_reference}, but the notification email could not be sent. Contact IOO and include this reference.`,
        };
      }
    } catch (err) {
      console.error("[ioo] workflow_email_failed", {
        reference: row.public_reference,
        error: err instanceof Error ? err.name : "error",
      });
      return {
        ok: false,
        reference: row.public_reference,
        message: `Your request was saved as ${row.public_reference}, but the notification email could not be sent. Contact IOO and include this reference.`,
      };
    }

    return {
      ok: true,
      reference: row.public_reference,
      message: "Request received. An IOO application engineer will follow up by email.",
    };
  });
