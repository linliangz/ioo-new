import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="border-b border-border bg-surface">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6 lg:py-10">
        {eyebrow ? (
          <div className="text-xs font-semibold uppercase tracking-wider text-amber">
            {eyebrow}
          </div>
        ) : null}
        <div className="mt-1 flex min-w-0 max-w-full flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 max-w-full">
            <h1 className="max-w-full break-words text-2xl font-bold text-navy lg:text-3xl">{title}</h1>
            {description ? (
              <p className="mt-2 max-w-2xl break-words text-sm text-muted-foreground">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="flex max-w-full flex-wrap gap-2">{actions}</div> : null}
        </div>
      </div>
    </div>
  );
}
