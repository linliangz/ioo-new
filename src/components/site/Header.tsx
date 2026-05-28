import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { to: "/lighting", label: "Lighting" },
  { to: "/products", label: "Catalog" },
  { to: "/selector", label: "Selector" },
  { to: "/applications", label: "Applications" },
  { to: "/lighting-guide", label: "Guide" },
  { to: "/partners", label: "Partners" },
  { to: "/resources", label: "Resources" },
  { to: "/about", label: "About" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="rounded-md bg-navy px-2 py-0.5 text-lg font-bold tracking-tight text-amber">IOO</span>
          <span className="hidden text-xs uppercase tracking-wider text-muted-foreground sm:inline">
            Industrial Optics Online
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-navy"
              activeProps={{ className: "bg-secondary text-navy" }}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/quote"
            className="ml-2 rounded bg-navy px-3 py-1.5 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy/90"
          >
            Request Quote
          </Link>
        </nav>
        <button
          type="button"
          aria-label="Toggle navigation"
          className="rounded p-2 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-navy"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/quote"
              onClick={() => setOpen(false)}
              className="mt-1 rounded bg-navy px-3 py-2 text-sm font-semibold text-navy-foreground"
            >
              Request Quote
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
