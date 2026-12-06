import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { PageHeader } from "@/components/site/PageHeader";
import { SpecDownload } from "@/components/site/SpecDownload";
import { WorkflowForm } from "@/components/site/WorkflowForm";
import {
  VISION_MODEL_OPTIONS,
  VISION_MODELS,
  VISION_SPEC_NEEDED,
  visionOptionFor,
} from "@/lib/visionPlatform";

const search = z.object({
  model: z.string().optional(),
});

export const Route = createFileRoute("/vision-test-platform")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "3D Motorized Vision Test Platforms | IOO.PRO" },
      {
        name: "description",
        content:
          "IOO.PRO motorized 3D vision test platforms for lab and demo setups. Linear-motor and ball-screw travel, repeatability, PLC/HMI controls, and a quote form. No published prices.",
      },
      { property: "og:title", content: "3D Motorized Vision Test Platforms | IOO.PRO" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: VisionPlatformPage,
});

function VisionPlatformPage() {
  const { model } = Route.useSearch();
  const selected = visionOptionFor(model);

  return (
    <div>
      <PageHeader
        eyebrow="IOO.PRO equipment"
        title="3D motorized vision test platforms"
        description="Portable cases, desktop frames, and floor stations for trying cameras, lights, and 3D sensors before a line is built. Pricing, lead time, and the final mechanical fit are confirmed only after an engineering quote."
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 lg:px-6">
        <section className="grid gap-4 md:grid-cols-3">
          <Fact
            title="Motion"
            body="Linear-motor stages for micron repeatability, or ball-screw stages when load matters more than a few microns."
          />
          <Fact
            title="Controls"
            body="PLC and a touchscreen HMI. Typical I/O is 24 V, encoder A±/B±, a trigger, and two spare signals."
          />
          <Fact
            title="US power"
            body="Catalog electrical rating is AC 220 V ±10%, 50 Hz, about 200 W on the portable family. IOO supplies these for 208/240 V input. 110 V options are available on request and confirmed on the quote."
          />
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy">Lineup</h2>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            Working temperature is about −20 °C to 48 °C. Keep the stage away from an external
            vibration source. Loads marked “confirm on quote” are not published for that frame yet.
          </p>
          <div className="mt-5 overflow-x-auto rounded border border-border">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wider text-navy">
                <tr>
                  <th className="px-3 py-2 font-semibold">Model</th>
                  <th className="px-3 py-2 font-semibold">Drive</th>
                  <th className="px-3 py-2 font-semibold">Travel</th>
                  <th className="px-3 py-2 font-semibold">Repeatability</th>
                  <th className="px-3 py-2 font-semibold">Load</th>
                </tr>
              </thead>
              <tbody>
                {VISION_MODELS.map((item) => (
                  <tr key={item.id} className="border-t border-border">
                    <td className="px-3 py-3">
                      <div className="font-semibold text-navy">{item.id}</div>
                      <div className="text-muted-foreground">{item.name}</div>
                    </td>
                    <td className="px-3 py-3">{item.drive}</td>
                    <td className="px-3 py-3">{item.travel}</td>
                    <td className="px-3 py-3">{item.repeatability}</td>
                    <td className="px-3 py-3">{item.load}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {VISION_MODELS.map((item) => (
              <article key={item.id} className="rounded border border-border bg-card p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber">
                  {item.id}
                </div>
                <h3 className="mt-1 font-semibold text-navy">{item.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.notes}</p>
                <p className="mt-2 text-xs text-muted-foreground">Envelope: {item.envelope}</p>
                <Link
                  to="/vision-test-platform"
                  search={{ model: item.id }}
                  hash="quote"
                  className="mt-3 inline-flex text-sm font-semibold text-navy hover:text-amber"
                >
                  Quote this model
                </Link>
              </article>
            ))}
          </div>
        </section>

        <SpecDownload
          href="/docs/ioo-vision-test-platform-spec-placeholder.pdf"
          title="One IOO.PRO sheet should cover travel, repeatability, envelope, I/O, and the US power options."
          needed={VISION_SPEC_NEEDED}
        />

        <section id="quote" className="scroll-mt-24 rounded border border-border bg-surface p-5">
          <h2 className="text-xl font-bold text-navy">Request a quote</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The model below is preselected. Change it if you want a different frame. This form does
            not show a price.
          </p>
          <div className="mt-4">
            <WorkflowForm
              key={selected}
              kind="quote-requests"
              submitLabel="Submit platform quote"
              minSummaryLength={20}
              extraPayload={{
                source_page: "/vision-test-platform",
                product_category: "Vision test platform",
              }}
              successTitle="Platform quote request received."
              successMessage="IOO will follow up by email with fit, power, and a quotation. No price is implied by this form."
              fields={[
                { name: "name", label: "Full Name", required: true },
                { name: "email", label: "Work Email", type: "email", required: true },
                { name: "company", label: "Company", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "country", label: "Country / Region", defaultValue: "United States" },
                {
                  name: "model",
                  label: "Platform",
                  type: "select",
                  required: true,
                  options: VISION_MODEL_OPTIONS,
                  defaultValue: selected,
                },
                { name: "quantity", label: "Quantity", placeholder: "1 lab unit, or a cell count" },
                {
                  name: "application",
                  label: "What are you imaging?",
                  type: "textarea",
                  required: true,
                  placeholder:
                    "Part, camera or 3D sensor, working distance, and whether you need 208/240 V or 110 V.",
                },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function Fact({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded border border-border bg-card p-4">
      <div className="text-[11px] font-bold uppercase tracking-wider text-amber">{title}</div>
      <p className="mt-2 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
