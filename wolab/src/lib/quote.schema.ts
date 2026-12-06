import { z } from "zod";
import { quoteModelOptions } from "../data/catalog.ts";

export const TIMELINES = [
  "As soon as the quote is ready",
  "Within 30 days",
  "1–3 months",
  "Later this year",
  "Researching",
] as const;

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z
    .string()
    .trim()
    .email("Enter a valid work email.")
    .max(200)
    .transform((value) => value.toLowerCase()),
  company: z.string().trim().min(2, "Enter your company.").max(160),
  country: z.string().trim().min(2, "Enter a country.").max(80),
  application: z.string().trim().min(8, "Tell us what you inspect.").max(2000),
  model: z
    .string()
    .trim()
    .refine((value) => quoteModelOptions().includes(value), "Choose a model."),
  quantity: z.string().trim().min(1, "Enter a quantity.").max(40),
  timeline: z
    .string()
    .trim()
    .refine(
      (value) => (TIMELINES as readonly string[]).includes(value),
      "Choose a timeline.",
    ),
  message: z.string().trim().max(4000).optional().default(""),
  hp_company_url: z.string().max(2000).optional().default(""),
});

export type QuoteSubmission = z.infer<typeof quoteSchema>;

export type QuoteResponse = {
  ok: boolean;
  message: string;
  reference?: string;
  fieldErrors?: Record<string, string>;
};

export function fieldErrorsFrom(error: z.ZodError): Record<string, string> {
  const flat = error.flatten().fieldErrors;
  const out: Record<string, string> = {};
  for (const [key, messages] of Object.entries(flat)) {
    const first = messages?.[0];
    if (first) out[key] = first;
  }
  return out;
}

export function honeypotTripped(raw: unknown): boolean {
  if (!raw || typeof raw !== "object") return false;
  const value = (raw as Record<string, unknown>).hp_company_url;
  if (typeof value !== "string") return value != null;
  return value.trim().length > 0;
}
