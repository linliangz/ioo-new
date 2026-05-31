import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import { totalQty, useCart } from "@/lib/cart";

const NAV = [
  { to: "/lighting", label: "Lighting" },
  { to: "/applications", label: "Applications" },
  { to: "/selector", label: "Selection Assistant" },
  { to: "/partners", label: "Partners" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { items } = useCart();
  const qty = totalQty(items);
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
            to="/cart"
            className="relative ml-2 inline-flex items-center gap-1 rounded border border-border px-3 py-1.5 text-sm font-medium text-navy hover:bg-secondary"
            aria-label="Review list"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Review List</span>
            {qty > 0 ? (
              <span className="ml-1 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-amber px-1.5 text-[10px] font-bold text-amber-foreground">
                {qty}
              </span>
            ) : null}
          </Link>
          <Link
            to="/contact"
            className="ml-2 rounded bg-amber px-3 py-1.5 text-sm font-semibold text-amber-foreground transition-colors hover:bg-amber/90"
          >
            Talk to an Engineer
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
              to="/cart"
              onClick={() => setOpen(false)}
              className="rounded px-3 py-2 text-sm font-medium text-navy hover:bg-secondary"
            >
              Review List{qty > 0 ? ` (${qty})` : ""}
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded bg-amber px-3 py-2 text-sm font-semibold text-amber-foreground"
            >
              Talk to an Engineer
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
