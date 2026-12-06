import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-5 lg:px-6">
        <div className="lg:col-span-2">
          <div className="flex items-baseline gap-1">
            <span className="rounded-md bg-navy px-2 py-0.5 text-base font-black text-navy-foreground">
              IOO
            </span>
            <span className="rounded-md bg-navy px-2 py-0.5 text-base font-black text-amber">
              PRO
            </span>
          </div>
          <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
            Industrial Optics Online
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Machine vision lighting, cameras, lenses, controllers, and image data services —
            engineering-reviewed selection for inspection, measurement, OCR, and automation
            projects.
          </p>
        </div>
        <FooterCol
          title="Catalog"
          items={[
            { to: "/lighting", label: "Lighting" },
            { to: "/vision-test-platform", label: "Vision Test Platforms" },
            { to: "/mounting", label: "Flexible Camera Mounts" },
            { to: "/cameras", label: "Cameras (Reference)" },
            { to: "/lenses", label: "Lenses (Reference)" },
            { to: "/smart-camera-lighting", label: "Smart Camera Lighting" },
            { to: "/optical-accessories", label: "Optical Accessories" },
            { to: "/data-services", label: "Data Services" },
          ]}
        />
        <FooterCol
          title="Engineering"
          items={[
            { to: "/selector", label: "AI Selector" },
            { to: "/applications", label: "Application Notes" },
            { to: "/lighting-guide", label: "Lighting Guide" },
            { to: "/resources", label: "Knowledge Base" },
          ]}
        />
        <FooterCol
          title="Company"
          items={[
            { to: "/about", label: "About IOO" },
            { to: "/contact", label: "Contact" },
            { to: "/quote", label: "Request Quote" },
            { to: "/partners", label: "Partner Plan" },
          ]}
        />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <div>© {new Date().getFullYear()} IOO — Industrial Optics Online.</div>
          <div>
            Availability, pricing, warranty, and delivery are confirmed after IOO engineering
            review. Specifications are provided for evaluation.
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: Array<{ to: string; label: string }>;
}) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wider text-navy">{title}</div>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="text-sm text-foreground/80 hover:text-navy">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
