import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useRouter,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { primaryClass } from "@/components/site/buttonStyles";
import { cx } from "@/lib/cx";

// Apollo's website-visitor snippet. Inline, in the root head, so the tracker
// starts on the first parse and the router's head scripts do not inject it again
// on client navigations.
const apolloWebsiteTracker =
  'function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,o.onload=function(){window.trackingFunctions.onLoad({appId:"6a111da9548020001db61603"})},document.head.appendChild(o)}initApollo();';

function NotFoundComponent() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <p className="font-mono text-sm text-navy">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-muted">That address is not on the WOLAB site.</p>
      <Link to="/" className={cx(primaryClass, "mt-8")}>
        Back to home
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">This page didn't load</h1>
      <p className="mt-4 text-lg text-muted">Try again, or go back to the home page.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          className={primaryClass}
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Try again
        </button>
        <a href="/" className="inline-flex min-h-11 items-center px-2 text-[15px] font-medium text-navy">
          WOLAB home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#012878" },
      { name: "robots", content: "index, follow" },
      { title: "WOLAB — Test platforms for every machine-vision brand" },
      { property: "og:site_name", content: "WOLAB" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico?v=w", sizes: "48x48" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=w" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png?v=w" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=w" },
      { rel: "manifest", href: "/site.webmanifest?v=w" },
    ],
    scripts: [{ children: apolloWebsiteTracker }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-white font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
