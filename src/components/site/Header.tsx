import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ClipboardList, UserCircle2 } from "lucide-react";
import { totalQty, useCart } from "@/lib/cart";

const PRIMARY_NAV = [
  { to: "/lighting", label: "Lighting" },
  { to: "/cameras", label: "Cameras" },
  { to: "/lenses", label: "Lenses" },
  { to: "/data-services", label: "Data Services" },
  { to: "/selector", label: "AI Selector" },
  { to: "/resources", label: "Knowledge" },
  { to: "/contact", label: "Contact" },
] as const;


export function Header() {
  const [open, setOpen] = useState(false);
  const { items } = useCart();
  const qty = totalQty(items);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 lg:px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="IOO PRO — Industrial Optics Online">
          <span className="flex items-baseline gap-1 rounded-md bg-navy px-2.5 py-1 leading-none">
            <span className="text-xl font-black tracking-tight text-navy-foreground">IOO</span>
            <span className="text-xl font-black tracking-tight text-amber">PRO</span>
          </span>
          <span className="hidden text-[11px] font-medium uppercase leading-tight tracking-[0.14em] text-muted-foreground sm:block">
            Industrial
            <br />
            Optics Online
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {PRIMARY_NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-navy"
              activeProps={{ className: "bg-secondary text-navy" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-sm font-medium text-navy hover:bg-secondary"
            aria-label="Review list"
          >
            <ClipboardList className="h-4 w-4" />
            <span>Review List</span>
            {qty > 0 ? (
              <span className="ml-1 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-amber px-1.5 text-[10px] font-bold text-amber-foreground">
                {qty}
              </span>
            ) : null}
          </Link>
          <Link
            to="/account"
            className="inline-flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-sm font-medium text-navy hover:bg-secondary"
            aria-label="Account"
          >
            <UserCircle2 className="h-4 w-4" />
            <span>Account</span>
          </Link>
          <Link
            to="/quote"
            className="rounded bg-amber px-3 py-1.5 text-sm font-semibold text-amber-foreground transition-colors hover:bg-amber/90"
          >
            Request Quote
          </Link>
        </div>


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
            {PRIMARY_NAV.map((n) => (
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
              to="/account"
              onClick={() => setOpen(false)}
              className="rounded px-3 py-2 text-sm font-medium text-navy hover:bg-secondary"
            >
              Account
            </Link>

            <Link
              to="/quote"
              onClick={() => setOpen(false)}
              className="mt-1 rounded bg-amber px-3 py-2 text-sm font-semibold text-amber-foreground"
            >
              Request Quote
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
