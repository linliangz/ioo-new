import type { ReactNode } from "react";

export function Badge({
  tone = "default",
  children,
}: {
  tone?: "default" | "amber" | "navy" | "muted" | "warning";
  children: ReactNode;
}) {
  const tones: Record<string, string> = {
    default: "bg-secondary text-navy border-border",
    amber: "bg-amber/15 text-navy border-amber/40",
    navy: "bg-navy text-navy-foreground border-navy",
    muted: "bg-muted text-muted-foreground border-border",
    warning: "bg-warning/15 text-navy border-warning/50",
  };
  return (
    <span
      className={`inline-flex max-w-full items-center rounded border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide leading-snug break-words ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function ManualReviewBadge() {
  return <Badge tone="warning">Manual Review Required</Badge>;
}
