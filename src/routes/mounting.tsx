import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { PageHeader } from "@/components/site/PageHeader";
import { SpecDownload } from "@/components/site/SpecDownload";
import { WorkflowForm } from "@/components/site/WorkflowForm";
import {
  FLEXIBLE_MOUNT_OPTIONS,
  FLEXIBLE_MOUNTS,
  MOUNT_SPEC_NEEDED,
  mountOptionFor,
} from "@/lib/flexibleMounts";

const search = z.object({
  model: z.string().optional(),
});

export const Route = createFileRoute("/mounting")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Flexible Camera Mounts | IOO.PRO" },
      {
        name: "description",
        content:
          "IOO.PRO flexible mounting for cameras, lenses, and lights: magnetic arm, dual C-clamp arm, support-base arm, and vertical rail. Quote only, no published prices.",
      },
      { property: "og:title", content: "Flexible Camera Mounts | IOO.PRO" },
    ],
  }),
  component: MountingPage,
});

function MountingPage() {
  const { model } = Route.useSearch();
  const selected = mountOptionFor(model);

  return (
    <div>
      <PageHeader
        eyebrow="IOO.PRO mounting"
        title="Flexible mounting for cameras and lights"
        description="Modular arms and a vertical rail for stable, adjustable positioning of cameras, lenses, and lighting. Rigid construction, a lock you can reset quickly, and a choice of magnetic, clamp, or base mounting."
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 lg:px-6">
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FLEXIBLE_MOUNTS.map((mount) => (
            <article
              key={mount.id}
              className="flex flex-col rounded border border-border bg-card p-4"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber">
                {mount.id}
              </div>
              <h2 className="mt-1 text-base font-bold text-navy">{mount.name}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{mount.summary}</p>
              <p className="mt-3 text-xs text-muted-foreground">{mount.setup}</p>
              <Link
                to="/mounting"
                search={{ model: mount.id }}
                hash="quote"
                className="mt-4 text-sm font-semibold text-navy hover:text-amber"
              >
                Quote this module
              </Link>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <List
            title="Features"
            items={[
              "Rigid mechanical construction",
              "Magnetic, clamp, or base mounting",
              "Quick adjustment and a positive lock",
              "Modular accessories for cameras, lenses, and lights",
            ]}
          />
          <List
            title="On the bench"
            items={[
              "Magnetic arm on a breadboard when the surface is steel",
              "Dual C-clamp arm on a frame or table edge",
              "Support-base arm standing next to the part",
              "Vertical rail on a breadboard, with or without an arm on the carriage",
            ]}
          />
          <List
            title="Why it is used"
            items={[
              "Holds position so inspection stays repeatable",
              "Moves between workstations without a new fixture",
              "Cuts install and changeover time",
              "One family covers lab breadboards and machine frames",
            ]}
          />
        </section>

        <p className="text-sm text-muted-foreground">
          Arm length, clamp opening, magnet size, rail height, and load at full extension are not on
          this page. They will be on the specification sheet once IOO has an unbranded drawing.
          Nothing here is a price.
        </p>

        <SpecDownload
          href="/docs/ioo-flexible-mounts-spec-placeholder.pdf"
          title="The public download should be an IOO.PRO sheet for these four modules."
          needed={MOUNT_SPEC_NEEDED}
        />

        <section id="quote" className="scroll-mt-24 rounded border border-border bg-surface p-5">
          <h2 className="text-xl font-bold text-navy">Request a quote</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Pick a module. Tell us the camera or light and how you need to mount it.
          </p>
          <div className="mt-4">
            <WorkflowForm
              key={selected}
              kind="quote-requests"
              submitLabel="Submit mount quote"
              minSummaryLength={20}
              extraPayload={{
                source_page: "/mounting",
                product_category: "Flexible camera mounts",
              }}
              successTitle="Mount quote request received."
              successMessage="IOO will follow up by email. No price, stock, or lead time is implied by this form."
              fields={[
                { name: "name", label: "Full Name", required: true },
                { name: "email", label: "Work Email", type: "email", required: true },
                { name: "company", label: "Company", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "country", label: "Country / Region", defaultValue: "United States" },
                {
                  name: "model",
                  label: "Module",
                  type: "select",
                  required: true,
                  options: FLEXIBLE_MOUNT_OPTIONS,
                  defaultValue: selected,
                },
                { name: "quantity", label: "Quantity", placeholder: "How many stations" },
                {
                  name: "application",
                  label: "Mounting situation",
                  type: "textarea",
                  required: true,
                  placeholder:
                    "Camera or light, breadboard or machine frame, and how much travel you need.",
                },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded border border-border bg-card p-5">
      <h2 className="text-sm font-bold uppercase tracking-wider text-navy">{title}</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
