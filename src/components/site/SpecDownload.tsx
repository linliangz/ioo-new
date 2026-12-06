interface Props {
  href: string;
  title: string;
  needed: string[];
}

export function SpecDownload({ href, title, needed }: Props) {
  return (
    <section className="rounded border border-border bg-card p-5">
      <h2 className="text-lg font-bold text-navy">Specification sheet</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {title} The file linked here is a placeholder. Storage does not yet have the engineering
        PDF.
      </p>
      <a
        href={href}
        download
        className="mt-4 inline-flex rounded border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
      >
        Download placeholder PDF
      </a>
      <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-navy">
        Still needed from IOO
      </h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {needed.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
