import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-6xl font-bold text-navy">404</h1>
        <h2 className="mt-4 text-lg font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
        >
          Return to IOO home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page failed to load. This is usually a backend connectivity issue.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center rounded border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-secondary"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "IOO — Industrial Optics Online | Machine Vision Lighting" },
      {
        name: "description",
        content:
          "IOO — Industrial Optics Online. Machine vision lighting catalog, application notes, and engineering selection for inspection and automation projects in North America. Operated by Ronisens Inc.",
      },
      { name: "author", content: "Ronisens Inc." },
      { property: "og:title", content: "IOO — Industrial Optics Online | Machine Vision Lighting" },
      {
        property: "og:description",
        content:
          "Machine vision lighting catalog and engineering selection platform for inspection, measurement, and automation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "IOO — Industrial Optics Online | Machine Vision Lighting" },
      { name: "description", content: "IOO Industrial Optics Online is a technical catalog and AI-assisted lighting selector for machine vision engineers." },
      { property: "og:description", content: "IOO Industrial Optics Online is a technical catalog and AI-assisted lighting selector for machine vision engineers." },
      { name: "twitter:description", content: "IOO Industrial Optics Online is a technical catalog and AI-assisted lighting selector for machine vision engineers." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b39d46bf-2398-4b24-8429-ec29655dd49b/id-preview-2ad49ac8--aabc6f6a-9009-4345-a10f-ab93e1742aa9.lovable.app-1779951710048.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b39d46bf-2398-4b24-8429-ec29655dd49b/id-preview-2ad49ac8--aabc6f6a-9009-4345-a10f-ab93e1742aa9.lovable.app-1779951710048.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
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
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden">
        <Header />
        <main className="w-full max-w-full flex-1 overflow-x-hidden">
          <Outlet />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
