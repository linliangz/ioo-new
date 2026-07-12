import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ClipboardList, UserCircle2, ChevronDown } from "lucide-react";
import { totalQty, useCart } from "@/lib/cart";

const PRODUCTS_MENU = [
  { to: "/lighting", label: "Lighting" },
  { to: "/cameras", label: "Cameras" },
  { to: "/lenses", label: "Lenses" },
  { to: "/mounting", label: "Mounting" },
  { to: "/smart-camera-lighting", label: "Smart Camera Lighting" },
  { to: "/optical-accessories", label: "Optical Accessories" },
  { to: "/data-services", label: "Data Services" },
] as const;

const PRIMARY_NAV = [
  { to: "/selector", label: "AI Selector" },
  { to: "/resources", label: "Knowledge" },
  { to: "/contact", label: "Contact" },
  { to: "/account", label: "Account" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement | null>(null);
  const { items } = useCart();
  const qty = totalQty(items);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!productsRef.current) return;
      if (!productsRef.current.contains(e.target as Node)) setProductsOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="IOO PRO — Industrial Optics Online">
          <span className="flex items-baseline gap-1 rounded-md bg-navy px-2.5 py-1 leading-none">
            <span className="text-xl font-black tracking-tight text-navy-foreground">IOO</span>
            <span className="text-xl font-black tracking-tight text-amber">PRO</span>
          </span>
          <span className="hidden text-[11px] font-medium uppercase leading-tight tracking-[0.14em] text-muted-foreground xl:block">
            Industrial
            <br />
            Optics Online
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <div ref={productsRef} className="relative">
            <button
              type="button"
              onClick={() => setProductsOpen((v) => !v)}
              className="inline-flex items-center gap-1 whitespace-nowrap rounded px-2.5 py-1.5 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-navy"
              aria-haspopup="menu"
              aria-expanded={productsOpen}
            >
              Products
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {productsOpen ? (
              <div
                role="menu"
                className="absolute left-0 top-full z-50 mt-1 w-48 overflow-hidden rounded-md border border-border bg-background shadow-lg"
              >
                {PRODUCTS_MENU.map((p) => (
                  <Link
                    key={p.to}
                    to={p.to}
                    onClick={() => setProductsOpen(false)}
                    className="block whitespace-nowrap px-3 py-2 text-sm text-foreground/80 hover:bg-secondary hover:text-navy"
                    activeProps={{ className: "bg-secondary text-navy" }}
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          {PRIMARY_NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="whitespace-nowrap rounded px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-navy"
              activeProps={{ className: "bg-secondary text-navy" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-1.5 whitespace-nowrap rounded bg-amber px-3 py-1.5 text-sm font-semibold text-amber-foreground hover:bg-amber/90"
            aria-label="Review and quote"
          >
            <ClipboardList className="h-4 w-4" />
            <span>Review &amp; Quote</span>
            {qty > 0 ? (
              <span className="ml-1 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-navy px-1.5 text-[10px] font-bold text-navy-foreground">
                {qty}
              </span>
            ) : null}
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
            <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Products
            </div>
            {PRODUCTS_MENU.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-navy"
              >
                {p.label}
              </Link>
            ))}
            <div className="mt-1 border-t border-border" />
            {PRIMARY_NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-navy"
              >
                {n.label === "Account" ? (
                  <span className="inline-flex items-center gap-1.5">
                    <UserCircle2 className="h-4 w-4" />
                    Account
                  </span>
                ) : (
                  n.label
                )}
              </Link>
            ))}
            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="mt-1 rounded bg-amber px-3 py-2 text-sm font-semibold text-amber-foreground"
            >
              Review &amp; Quote{qty > 0 ? ` (${qty})` : ""}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
