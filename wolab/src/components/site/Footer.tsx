import { Link } from "@tanstack/react-router";
import { EMPTY_FILTERS, filtersToSearch } from "@/data/catalog-filter";
import { LEAD_TIME, WARRANTY } from "@/data/commercial";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Wordmark label="WOLAB" className="h-8 md:h-9" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Application-based test platforms for machine vision. One station works with any brand's camera or 3D laser head.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.16em] text-muted">PLATFORMS</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link
                to="/platforms"
                search={filtersToSearch({ ...EMPTY_FILTERS, platform: ["2D Area-Scan Platform"] })}
                className="text-ink hover:text-navy"
              >
                2D area-scan
              </Link>
            </li>
            <li>
              <Link
                to="/platforms"
                search={filtersToSearch({ ...EMPTY_FILTERS, platform: ["2D Line-Scan Platform"] })}
                className="text-ink hover:text-navy"
              >
                Line-scan
              </Link>
            </li>
            <li>
              <Link
                to="/platforms"
                search={filtersToSearch({
                  ...EMPTY_FILTERS,
                  platform: ["3D Point Laser", "3D Line Laser Platform"],
                })}
                className="text-ink hover:text-navy"
              >
                3D laser profiling
              </Link>
            </li>
            <li>
              <Link to="/platforms" hash="mounts" className="text-ink hover:text-navy">
                Mounts & test stands
              </Link>
            </li>
            <li>
              <Link to="/platforms" className="text-ink hover:text-navy">
                All platforms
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
