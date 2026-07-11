import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { WorkflowForm } from "@/components/site/WorkflowForm";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "IOO Partner Plan" },
      {
        name: "description",
        content:
          "Private partner and referral plan for qualified system integrators, machine vision consultants, automation engineers, and trusted industry contacts.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PartnersPage,
});

const AUDIENCE = [
  "Referral partners",
  "System integrators",
  "Machine vision consultants",
  "Automation engineers",
  "Trusted industry contacts",
  "Dealers and distributors, where applicable",
];

const BOUNDARIES = [
  "No self-referrals.",
  "Purchases by IOO owners, staff, affiliates, related accounts, or entities under common control are not eligible for referral commission.",
  "Internal discounts may be issued separately at IOO's discretion and are not partner commissions.",
  "Partners may not promise final price, inventory, lead time, warranty, logistics timing, or compatibility on IOO's behalf.",
  "Commission applies only to approved, paid, and non-refunded net product orders.",
  "Attribution, project margin, payment status, and refund status are reviewed by IOO before commission is confirmed.",
];

function PartnersPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Private"
        title="IOO Partner Plan"
        description="A professional referral and partner program for qualified industry contacts. Each relationship is reviewed manually — there is no automatic approval and no public promotion of terms."
      />

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 lg:grid-cols-3 lg:px-6">
        <aside className="space-y-4 lg:col-span-1">
          <div className="rounded border border-border bg-card p-4">
            <h3 className="text-sm font-bold text-navy">Audience</h3>
            <ul className="mt-2 space-y-1 text-sm text-foreground/85">
              {AUDIENCE.map((a) => (
                <li key={a}>• {a}</li>
              ))}
            </ul>
          </div>
          <div className="rounded border border-border bg-surface p-4 text-xs text-muted-foreground">
            Submitting this form does not create a partner agreement. IOO reviews every inquiry
            manually and follows up only with qualified contacts.
          </div>
        </aside>

        <div className="space-y-6 lg:col-span-2">
          <section className="rounded border border-border bg-card p-5">
            <h2 className="text-base font-bold text-navy">Referral commission</h2>
            <p className="mt-2 text-sm text-foreground/90">
              Qualified partners may earn referral commission of up to{" "}
              <span className="font-semibold text-navy">20%</span> of the approved net product
              order amount, subject to IOO review, project margin, attribution, payment status,
              refund status, and written confirmation.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Commission percentage is reviewed per project. It is not a fixed public rate, a
              recurring payout, or a passive income model.
            </p>
          </section>

          <section className="rounded border border-border bg-card p-5">
            <h2 className="text-base font-bold text-navy">Boundaries</h2>
            <ul className="mt-2 space-y-2 text-sm text-foreground/90">
              {BOUNDARIES.map((b) => (
                <li key={b} className="pl-4 -indent-4">
                  • {b}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded border border-border bg-card p-5">
            <h2 className="text-base font-bold text-navy">Apply for review</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Share who you are and how you would introduce IOO to your customers or projects.
            </p>
            <div className="mt-4">
              <WorkflowForm
                kind="dealer-inquiries"
                submitLabel="Submit for review"
                fields={[
                  { name: "company", label: "Company or independent name", required: true },
                  { name: "website", label: "Website or profile" },
                  { name: "name", label: "Contact name", required: true },
                  { name: "email", label: "Work email", type: "email", required: true },
                  { name: "phone", label: "Phone", type: "tel" },
                  {
                    name: "type",
                    label: "Role",
                    type: "select",
                    required: true,
                    options: [
                      "Referral partner",
                      "System integrator",
                      "Consultant",
                      "Automation engineer",
                      "Dealer / distributor",
                      "Other",
                    ],
                  },
                  { name: "region", label: "Primary region" },
                  {
                    name: "capability",
                    label: "Relevant experience and typical projects",
                    type: "textarea",
                    required: true,
                    placeholder:
                      "Industries served, deployed installations, machine vision expertise, and how you would introduce IOO.",
                  },
                ]}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
