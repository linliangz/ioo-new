import { Link } from "@tanstack/react-router";
import { FAMILIES } from "@/data/catalog";
import { LEAD_TIME, WARRANTY } from "@/data/commercial";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Wordmark label="WOLAB" className="h-9" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Ready-to-use lab hardware for optics and machine-vision engineers.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.16em] text-muted">PLATFORMS</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {FAMILIES.map((family) => (
              <li key={family.id}>
                <Link
                  to="/platforms"
                  search={{ family: family.id }}
                  className="text-ink hover:text-navy"
                >
                  {family.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/platforms" className="text-ink hover:text-navy">
                All platforms
              </Link>
            </li>
            <li>
              <Link to="/lenses" className="text-ink hover:text-navy">
                Lenses
              </Link>
            </li>
            <li>
              <Link to="/targets" className="text-ink hover:text-navy">
                Calibration targets
              </Link>
            </li>
            <li>
              <Link to="/lighting" className="text-ink hover:text-navy">
                Lighting demo kits
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.16em] text-muted">COMPANY</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/about" className="text-ink hover:text-navy">
                About WOLAB
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-ink hover:text-navy">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/custom" className="text-ink hover:text-navy">
                Custom builds
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.16em] text-muted">QUOTE</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/quote" className="text-ink hover:text-navy">
                Request a quote
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>© 2026 WOLAB. All rights reserved.</span>
            <Link to="/rewards" className="text-muted underline-offset-2 hover:text-navy hover:underline">
              Rewards terms
            </Link>
          </p>
          <p>
            Pricing, delivered to your door in the US, is confirmed on the quote. Lead time: {LEAD_TIME}.{" "}
            {WARRANTY}.
          </p>
        </div>
      </div>
    </footer>
  );
}
