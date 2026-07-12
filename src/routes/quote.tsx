import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CheckCircle2, ClipboardList, Info } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { WorkflowForm } from "@/components/site/WorkflowForm";
import { backendEnabled } from "@/lib/ioo-api";
import { supabaseEnabled } from "@/lib/supabase";

const search = z.object({
  ref: z.string().optional(),
  type: z
    .enum([
      "quote",
      "sample",
      "documents",
      "configure",
      "camera",
      "lens",
      "data-services",
    ])
    .optional(),
  from: z.string().optional(),
});

export const Route = createFileRoute("/quote")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Request an Engineering Review | IOO PRO" },
      {
        name: "description",
        content:
          "Submit a manually reviewed engineering intake to IOO. No pricing, inventory, shipping, warranty, or sample approval is implied by this form.",
      },
    ],
  }),
  component: QuotePage,
});

const PREP_CHECKLIST = [
  "Part image or short video (representative OK and NG if available)",
  "Defect type or inspection goal (presence, dimension, OCR, surface, etc.)",
  "Field of view (FOV) and target feature size",
  "Working distance and mechanical constraints",
  "Line speed / cycle time and trigger source",
  "Surface (matte, glossy, transparent, curved, textured)",
  "Current camera, lens, light, or smart-camera platform (if any)",
  "Mounting envelope, pattern (M4 / M6 / 1/4-20 / T-slot), and adjustment needs",
  "Filters, polarizers, calibration targets, or adapters already in use",
  "Environment (ambient light, temperature, washdown, vibration)",
];

function QuotePage() {
  const { ref, type } = Route.useSearch();
  const kind =
    type === "sample"
      ? ("sample-requests" as const)
      : type === "documents"
        ? ("document-requests" as const)
        : ("quote-requests" as const);
  const labelMap: Record<string, string> = {
    quote: "Quote",
    sample: "Sample",
    documents: "Documents",
    configure: "Configuration Review",
    camera: "Camera Review",
    lens: "Lens Review",
    "data-services": "Data Services Review",
  };
  const label = labelMap[type ?? "quote"] ?? "Quote";
  const submitConfigured = backendEnabled || supabaseEnabled;

  return (
    <div className="w-full max-w-full">
      <PageHeader
        eyebrow="Engineering Intake"
        title={`Request a ${label}`}
        description="Every request is reviewed manually by IOO application engineering. No pricing, inventory, shipping, warranty, dispatch timing, or sample approval is implied by this form."
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-6">
        <div className="min-w-0">
          {!submitConfigured ? (
            <div
              role="status"
              className="mb-4 flex min-w-0 max-w-full items-start gap-2 rounded border border-amber/50 bg-amber/10 p-3 text-xs text-amber"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="min-w-0 break-words">
                Preview mode: external submission is not configured in this environment. Your
                request will be captured locally for review, not sent externally.
              </span>
            </div>
          ) : null}

          <WorkflowForm
            kind={kind}
            submitLabel={`Submit ${label} Request`}
            intro={
              ref
                ? `Reference series: ${ref}`
                : "Share your contact details and application context. IOO will follow up by email."
            }
            successTitle="Request received for manual engineering review."
            successMessage="An IOO application engineer will follow up by email. No pricing, inventory, delivery, warranty, or sample approval is implied by this submission."
            fields={[
              { name: "name", label: "Full Name", required: true },
              { name: "email", label: "Work Email", type: "email", required: true },
              { name: "company", label: "Company", required: true },
              { name: "phone", label: "Phone", type: "tel" },
              { name: "country", label: "Country / Region", defaultValue: "United States" },
              {
                name: "role",
                label: "Role",
                type: "select",
                options: [
                  "Application engineer",
                  "System integrator",
                  "Automation engineer",
                  "Equipment / machine integration",
                  "Technical sourcing",
                  "Other",
                ],
              },
              {
                name: "product_category",
                label: "Product Category",
                type: "select",
                options: [
                  "Lighting",
                  "Camera",
                  "Lens",
                  "Mounting",
                  "Smart Camera Lighting",
                  "Optical Accessories",
                  "Controller / Accessory",
                  "Data services",
                  "Full stack review",
                ],
              },
              {
                name: "application_type",
                label: "Application Type",
                type: "select",
                options: [
                  "Presence / absence",
                  "Dimensional measurement",
                  "Surface / defect",
                  "OCR / code reading",
                  "Assembly verification",
                  "Robot guidance",
                  "Other",
                ],
              },
              {
                name: "series_ref",
                label: "Series of Interest",
                defaultValue: ref ?? "",
                placeholder: "e.g. IOO-LGT-10010001",
              },
              {
                name: "quantity",
                label: "Estimated Quantity",
                placeholder: "Prototype / Pilot / Production volume",
              },
              {
                name: "urgency",
                label: "Urgency",
                type: "select",
                options: [
                  "Exploring",
                  "Active project — this quarter",
                  "Active project — this month",
                  "Time-sensitive review",
                ],
              },
              {
                name: "fov_wd",
                label: "FOV / Working Distance",
                placeholder: "e.g. FOV 120 × 90 mm at WD 200 mm",
              },
              {
                name: "feature_size",
                label: "Target Feature Size",
                placeholder: "e.g. 0.2 mm defect / 1 mm character",
              },
              {
                name: "current_camera_lens",
                label: "Current Camera / Lens (if any)",
                placeholder: "e.g. 5 MP GigE, 16 mm C-mount",
              },
              {
                name: "attachments_note",
                label: "Image / Data Attachments",
                placeholder:
                  "Describe sample images or links. Upload will be arranged during engineer follow-up.",
              },
              {
                name: "application",
                label: "Application Description",
                type: "textarea",
                required: true,
                placeholder:
                  "Part / material, surface, inspection goal, FOV, working distance, speed, environment, constraints.",
              },
            ]}
            failureMessage="Submission failed. Please retry, or contact IOO directly. No commitment is implied by an attempted submission."
          />
        </div>

        <aside className="min-w-0 space-y-4">
          <div className="rounded border border-border bg-surface p-4">
            <div className="flex min-w-0 items-start gap-2">
              <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
              <div className="min-w-0">
                <h2 className="break-words text-sm font-bold text-navy">
                  What to prepare
                </h2>
                <p className="mt-1 break-words text-xs text-muted-foreground">
                  A short application context lets IOO respond with a useful engineering review.
                </p>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5">
              {PREP_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex min-w-0 items-start gap-2 text-xs text-foreground/90"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy" />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded border border-border bg-card p-4 text-xs text-muted-foreground">
            <div className="font-semibold text-navy">Review-only boundary</div>
            <p className="mt-1 break-words">
              This form does not commit IOO to inventory, price, lead time, dispatch, warranty,
              sample loan, or guaranteed support. All commitments are confirmed manually after
              engineering review.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
