import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { WorkflowForm } from "@/components/site/WorkflowForm";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "SI / Dealer Partners | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Apply to the IOO partner program for North American system integrators and technical distributors of machine vision lighting.",
      },
    ],
  }),
  component: PartnersPage,
});

const WHY = [
  {
    title: "Private Pricing Review",
    body: "Reviewed pricing structures for qualified, active partners — applied per project, not as a blanket discount.",
  },
  {
    title: "Margin & Credits",
    body: "Project-based margin opportunity, repeat-buyer credits, and referral-led growth incentives for active accounts.",
  },
  {
    title: "Engineering Support",
    body: "Application review, geometry checks, and configuration help during the sales cycle — before quote, not after delivery.",
  },
];

function PartnersPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Partner Program"
        title="System Integrators, Distributors & Referral Partners"
        description="IOO works with qualified integrators, distributors, repeat buyers, and referral partners. Each application is reviewed manually — there is no automatic approval."
      />

      <section className="mx-auto max-w-7xl px-4 pt-8 lg:px-6">
        <h2 className="text-base font-bold text-navy">Why partner with IOO</h2>
        <p className="text-sm text-muted-foreground">
          Practical, technical channel collaboration — no marketing-only promises.
        </p>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className="rounded-lg border border-border bg-card p-4">
              <h3 className="text-sm font-bold text-navy">{w.title}</h3>
              <p className="mt-1 text-sm text-foreground/90">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 lg:grid-cols-3 lg:px-6">
        <aside className="space-y-3 lg:col-span-1">
          <div className="rounded border border-border bg-card p-4">
            <h3 className="text-sm font-bold text-navy">What we look for</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground/90">
              <li>In-house application engineering capability</li>
              <li>Active machine vision deployments</li>
              <li>North American service footprint</li>
              <li>Track record with industrial customers</li>
            </ul>
          </div>
          <div className="rounded border border-border bg-surface p-4 text-xs text-muted-foreground">
            Submitting this form does not create a partner agreement. IOO reviews every inquiry
            manually and follows up only with qualified organizations.
          </div>
        </aside>
        <div className="lg:col-span-2">
          <WorkflowForm
            kind="dealer-inquiries"
            submitLabel="Apply as Channel Partner"

            fields={[
              { name: "company", label: "Company", required: true },
              { name: "website", label: "Website" },
              { name: "name", label: "Contact Name", required: true },
              { name: "email", label: "Work Email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel" },
              {
                name: "type",
                label: "Organization Type",
                type: "select",
                required: true,
                options: ["System Integrator", "Distributor / Reseller", "OEM", "Other"],
              },
              {
                name: "region",
                label: "Primary Region Served",
                defaultValue: "United States",
              },
              {
                name: "industries",
                label: "Industries Served",
                placeholder: "Electronics, packaging, automotive…",
              },
              {
                name: "capability",
                label: "Application Engineering Capability",
                type: "textarea",
                required: true,
                placeholder: "Headcount, in-house lab, deployed installations, lighting expertise.",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
