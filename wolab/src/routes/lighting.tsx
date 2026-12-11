import { Link, createFileRoute } from "@tanstack/react-router";
import {
  TMS_ACCESSORIES,
  TMS_ILLUMINATORS,
  TMS_KIT,
  VISIONLUX_KIT,
  lightingQuoteOption,
} from "@/data/lighting";
import { pageMeta } from "@/lib/meta";
import { primaryClass } from "@/components/site/buttonStyles";
import { CommercialTerms } from "@/components/site/CommercialTerms";
import { PhotoSlot } from "@/components/site/PhotoSlot";
import { QuoteForm } from "@/components/site/QuoteForm";

export const Route = createFileRoute("/lighting")({
  head: () =>
    pageMeta({
      title: "Lighting demo kits | WOLAB",
      description:
        "VisionLux and TMS-Lite lighting demo kits, quoted through WOLAB. Inquiry only.",
      path: "/lighting",
    }),
  component: LightingPage,
});

function LightingPage() {
  const visionlux = lightingQuoteOption(VISIONLUX_KIT.partner, VISIONLUX_KIT.code, VISIONLUX_KIT.name);

  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">LIGHTING</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Lighting demo kits
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Two partner kits for trying illuminators in the lab. VisionLux and TMS-Lite are named as
        the kit makers. WOLAB quotes them. There is no list price.
      </p>
      <div className="mt-4">
        <CommercialTerms />
      </div>

      <section className="mt-14 grid items-start gap-10 border-t border-line pt-12 lg:grid-cols-2">
        <PhotoSlot label="VisionLux VL-LIGHTING-V1" />
        <div>
          <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">VISIONLUX</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">{VISIONLUX_KIT.name}</h2>
          <p className="mt-2 font-mono text-sm text-navy">{VISIONLUX_KIT.code}</p>
          <p className="mt-4 text-base leading-relaxed text-muted">{VISIONLUX_KIT.summary}</p>
          <Link to="/quote" search={{ model: visionlux }} className={`${primaryClass} mt-6`}>
            Request a quote
          </Link>
        </div>
      </section>

      <section className="mt-16 border-t border-line pt-12">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <PhotoSlot label="TMS-Lite DK-AD-LIGHTING-V3-PT" />
          <div>
            <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">TMS-LITE</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">{TMS_KIT.name}</h2>
            <p className="mt-2 font-mono text-sm text-navy">{TMS_KIT.code}</p>
            <p className="mt-4 text-base leading-relaxed text-muted">{TMS_KIT.summary}</p>
          </div>
        </div>
        <h3 className="mt-10 text-xl font-semibold">Illuminators in the kit</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="px-3 py-2 font-medium">Model</th>
                <th className="px-3 py-2 font-medium">Voltage / power</th>
                <th className="px-3 py-2 font-medium">Current</th>
                <th className="px-3 py-2 font-medium">Weight</th>
                <th className="px-3 py-2 font-medium">Qty</th>
              </tr>
            </thead>
            <tbody>
              {TMS_ILLUMINATORS.map((item, index) => (
                <tr key={item.model} className={index % 2 === 0 ? "bg-wash" : "bg-white"}>
                  <td className="px-3 py-2 font-mono text-[13px]">{item.model}</td>
                  <td className="px-3 py-2">{item.voltageWatt}</td>
                  <td className="px-3 py-2">{item.current}</td>
                  <td className="px-3 py-2">{item.weight}</td>
                  <td className="px-3 py-2">{item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="mt-8 text-xl font-semibold">Also in the case</h3>
        <ul className="mt-3 max-w-xl space-y-2 text-sm">
          {TMS_ACCESSORIES.map((item) => (
            <li key={item.item} className="flex justify-between gap-4 border-b border-line py-2">
              <span>{item.item}</span>
              <span className="font-mono text-muted">{item.quantity}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Ask about a kit</h2>
        <p className="mt-3 max-w-xl text-muted">
          Choose VisionLux or TMS-Lite in the model list. Pricing is confirmed on the quote.
        </p>
        <div className="mt-8">
          <QuoteForm initialModel={visionlux} />
        </div>
      </section>
    </article>
  );
}
