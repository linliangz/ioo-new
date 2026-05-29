import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { WorkflowForm } from "@/components/site/WorkflowForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Contact IOO application engineering. All inquiries are reviewed manually by Ronisens Inc.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact IOO"
        description="Engineering, partner, and general inquiries are reviewed manually."
      />
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 lg:grid-cols-3 lg:px-6">
        <aside className="space-y-3 lg:col-span-1">
          <div className="rounded border border-border bg-card p-4 text-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-navy">Operator</div>
            <div className="mt-1 font-semibold">Ronisens Inc.</div>
            <div className="text-muted-foreground">North America</div>
          </div>
          <div className="rounded border border-border bg-surface p-4 text-xs text-muted-foreground">
            Submitting this form captures your message for manual review. No automated response,
            quote, document, or order commitment is produced by this interface.
          </div>
        </aside>
        <div className="lg:col-span-2">
        <div className="lg:col-span-2">
          <p className="mb-3 rounded border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
            Recommendations are reviewed by IOO engineering before final confirmation.
          </p>
          <WorkflowForm
            kind="dealer-inquiries"
            submitLabel="Send Message"
            summaryField="message"
            minSummaryLength={20}
            extraPayload={{ source_page: "contact" }}
            successTitle="Your inquiry has been received for manual engineering review."
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "email", label: "Work Email", type: "email", required: true },
              { name: "company", label: "Company" },
              { name: "phone", label: "Phone", type: "tel" },
              {
                name: "topic",
                label: "Topic",
                type: "select",
                required: true,
                options: [
                  "Application engineering",
                  "Quote / sample / documents",
                  "Partner / dealer program",
                  "General",
                ],
              },
              {
                name: "message",
                label: "Message",
                type: "textarea",
                required: true,
                placeholder: "Describe your inspection challenge, part, surface, and goal (min 20 chars).",
              },
            ]}
          />
        </div>

