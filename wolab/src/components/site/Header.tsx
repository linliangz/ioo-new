import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { cx } from "@/lib/cx";
import { secondaryLook } from "./buttonStyles";
import { Wordmark } from "./Wordmark";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/platforms", label: "Platforms" },
  { to: "/lenses", label: "Lenses" },
  { to: "/targets", label: "Targets" },
  { to: "/lighting", label: "Lighting" },
  { to: "/rewards", label: "Rewards" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function isCurrent(pathname: string, to: string): boolean {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-3 lg:grid lg:min-h-[4.25rem] lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:py-2">
        <Link to="/" aria-label="WOLAB home" className="justify-self-start">
          <Wordmark className="h-7" />
        </Link>
        <nav aria-label="Primary" className="hidden flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cx(
                "text-[15px] font-medium",
                isCurrent(pathname, item.to) ? "text-navy" : "text-ink hover:text-navy",
              )}
              aria-current={isCurrent(pathname, item.to) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="justify-self-end">
          <Link to="/quote" className={cx(secondaryLook, "hidden px-4 py-2 lg:inline-flex")}>
            Request a Quote
          </Link>
          <button
            type="button"
            className="text-[15px] font-medium text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="site-menu" aria-label="Mobile" className="border-t border-line lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-6 py-2">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="border-b border-line py-4 text-lg font-medium text-ink"
                aria-current={isCurrent(pathname, item.to) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/quote" className={cx(secondaryLook, "my-4 inline-flex")}>
              Request a Quote
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
