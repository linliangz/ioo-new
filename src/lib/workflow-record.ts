export const WORKFLOW_KINDS = [
  "quote-requests",
  "sample-requests",
  "document-requests",
  "dealer-inquiries",
  "selector/sessions",
] as const;

export type WorkflowKind = (typeof WORKFLOW_KINDS)[number];

const PREFIX: Record<WorkflowKind, string> = {
  "quote-requests": "QR",
  "sample-requests": "SR",
  "document-requests": "DR",
  "dealer-inquiries": "DI",
  "selector/sessions": "SS",
};

export interface WorkflowInsert {
  public_reference: string;
  workflow_kind: WorkflowKind;
  contact_name: string | null;
  email: string | null;
  phone: string | null;
  company: string | null;
  role: string | null;
  country_region: string | null;
  reference_text: string | null;
  quantity_text: string | null;
  application_summary: string | null;
  imaging_context: string | null;
  source_page: string | null;
  payload_json: Record<string, unknown>;
  manual_review_required: true;
}

export interface WorkflowResult {
  ok: boolean;
  message: string;
  reference?: string;
}

function text(payload: Record<string, unknown>, keys: string[], max = 2000): string | null {
  for (const key of keys) {
    const raw = payload[key];
    if (typeof raw !== "string") continue;
    const value = raw.trim();
    if (value) return value.slice(0, max);
  }
  return null;
}

function joined(payload: Record<string, unknown>, keys: string[], max = 4000): string | null {
  const parts: string[] = [];
  for (const key of keys) {
    const value = text(payload, [key], max);
    if (value) parts.push(value);
  }
  if (parts.length === 0) return null;
  return parts.join("\n").slice(0, max);
}

export function buildPublicReference(
  kind: WorkflowKind,
  now = new Date(),
  rand = randomSuffix(),
): string {
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  return `IOO-${PREFIX[kind]}-${y}${m}${d}-${rand}`;
}

function randomSuffix(): string {
  return Math.random().toString(36).slice(2, 7).toUpperCase();
}

export function isWorkflowKind(value: string): value is WorkflowKind {
  return (WORKFLOW_KINDS as readonly string[]).includes(value);
}

export function mapWorkflowInsert(
  kind: WorkflowKind,
  payload: Record<string, unknown>,
  reference = buildPublicReference(kind),
): WorkflowInsert {
  return {
    public_reference: reference,
    workflow_kind: kind,
    contact_name: text(payload, ["name", "contact_name", "full_name"]),
    email: text(payload, ["email"]),
    phone: text(payload, ["phone"]),
    company: text(payload, ["company"]),
    role: text(payload, ["role"]),
    country_region: text(payload, ["country", "country_region"]),
    reference_text: text(payload, ["model", "series_ref", "reference", "ref", "product"]),
    quantity_text: text(payload, ["quantity", "quantity_text"]),
    application_summary: joined(payload, [
      "application",
      "message",
      "capability",
      "inspectionGoal",
      "part",
      "notes",
    ]),
    imaging_context: joined(payload, [
      "fov_wd",
      "fov",
      "workingDistance",
      "imaging_context",
      "surface",
    ]),
    source_page: text(payload, ["source_page"], 500),
    payload_json: payload,
    manual_review_required: true,
  };
}

/**
 * Resend `to` must be a flat list of addresses.
 * The env value may already be a string array (JSON binding) or a
 * comma-separated string. Nested arrays are flattened so the payload
 * is never `string[][]`.
 */
export function notificationRecipients(value: unknown): string[] {
  const items: unknown[] = Array.isArray(value) ? value.flat(Infinity) : [value];
  const recipients: string[] = [];
  for (const item of items) {
    if (typeof item !== "string") continue;
    for (const part of item.split(",")) {
      const trimmed = part.trim();
      if (trimmed && trimmed !== "undefined") recipients.push(trimmed);
    }
  }
  return recipients;
}

export function leadEmailText(row: WorkflowInsert): string {
  const lines = [
    `IOO.PRO lead ${row.public_reference}`,
    `Kind: ${row.workflow_kind}`,
    `Name: ${row.contact_name ?? ""}`,
    `Email: ${row.email ?? ""}`,
    `Phone: ${row.phone ?? ""}`,
    `Company: ${row.company ?? ""}`,
    `Role: ${row.role ?? ""}`,
    `Country: ${row.country_region ?? ""}`,
    `Model / reference: ${row.reference_text ?? ""}`,
    `Quantity: ${row.quantity_text ?? ""}`,
    `Source: ${row.source_page ?? ""}`,
    "",
    "Application:",
    row.application_summary ?? "",
    "",
    "Imaging context:",
    row.imaging_context ?? "",
  ];
  return lines.join("\n");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLead(kind: WorkflowKind, row: WorkflowInsert): string | null {
  if (kind === "selector/sessions") return null;
  if (!row.email || !EMAIL_RE.test(row.email)) return "A valid email address is required.";
  if (!row.contact_name) return "Name is required.";
  return null;
}
