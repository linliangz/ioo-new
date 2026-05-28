import { backendEnabled, supabaseEnabled } from "@/lib/ioo-api";
import { Badge } from "./Badges";

export function EnvStatus() {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded border border-border bg-surface px-3 py-2 text-xs text-muted-foreground">
      <span className="font-semibold uppercase tracking-wider text-navy">Environment</span>
      <Badge tone={supabaseEnabled ? "navy" : "muted"}>
        Catalog: {supabaseEnabled ? "Supabase connected" : "Placeholder data"}
      </Badge>
      <Badge tone={backendEnabled ? "navy" : "muted"}>
        Backend proxy: {backendEnabled ? "configured" : "not connected"}
      </Badge>
      <span>
        Workflow actions remain manual-review only. No pricing, inventory, shipping, or warranty
        commitments are made by this interface.
      </span>
    </div>
  );
}
