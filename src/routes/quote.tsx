import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageHeader } from "@/components/site/PageHeader";
import { WorkflowForm } from "@/components/site/WorkflowForm";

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
      { title: "Request a Quote | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Request a quote, sample, or documentation for IOO machine vision lighting. All requests are reviewed manually by IOO application engineering.",
      },
    ],
  }),
  component: QuotePage,
});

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


  return (
    <div>
      <PageHeader
        eyebrow="Workflow"
        title={`Request a ${label}`}
        description="Submit a manual-review request to IOO application engineering. We do not commit to pricing, lead time, or shipping through this interface."
      />
      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-6">
        <WorkflowForm
          kind={kind}
          submitLabel={`Submit ${label} Request`}
          intro={
            ref
              ? `Reference series: ${ref}`
              : "Provide your contact details and a short description of the application. We will follow up by email."
          }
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
                "OEM engineering",
                "Technical sourcing",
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
              name: "application",
              label: "Application Description",
              type: "textarea",
              required: true,
              placeholder:
                "Part / material, surface, inspection goal, FOV, working distance, speed, environment.",
            },
          ]}
        />
      </div>
    </div>
  );
}
