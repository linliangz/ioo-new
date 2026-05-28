import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-4 lg:px-6">
        <div>
          <div className="inline-block rounded-md bg-navy px-2 py-0.5 text-base font-bold text-amber">IOO</div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            Industrial Optics Online
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Machine vision lighting catalog and engineering selection for North American
            inspection, measurement, and automation projects.
          </p>
        </div>
        <FooterCol
          title="Catalog"
          items={[
            { to: "/lighting", label: "Lighting Families" },
            { to: "/products", label: "All Products" },
            { to: "/selector", label: "Lighting Selector" },
          ]}
        />
        <FooterCol
          title="Engineering"
          items={[
            { to: "/applications", label: "Application Notes" },
            { to: "/lighting-guide", label: "Lighting Guide" },
            { to: "/resources", label: "Resources" },
          ]}
        />
        <FooterCol
          title="Company"
          items={[
            { to: "/about", label: "About IOO" },
            { to: "/partners", label: "SI / Dealer Partners" },
            { to: "/contact", label: "Contact" },
            { to: "/quote", label: "Request Quote" },
          ]}
        />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <div>© {new Date().getFullYear()} Ronisens Inc. Operator of IOO — Industrial Optics Online.</div>
          <div>
            All product recommendations are subject to manual engineering review. Specifications
            are provided for evaluation only.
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
