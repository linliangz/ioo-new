import { createFileRoute } from "@tanstack/react-router";
import { EnvStatus } from "@/components/site/EnvStatus";

export const Route = createFileRoute("/admin/status")({
  head: () => ({
    meta: [
      { title: "Admin Status | IOO" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminStatusPage,
});

function AdminStatusPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 lg:px-6">
      <h1 className="text-xl font-bold text-navy">Internal: environment status</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Not customer-facing. Used to confirm catalog and proxy wiring during development.
      </p>
      <div className="mt-6">
        <EnvStatus />
      </div>
    </div>
  );
}
