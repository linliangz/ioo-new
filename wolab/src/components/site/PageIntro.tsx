export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="max-w-2xl">
      {eyebrow ? (
        <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">{eyebrow}</p>
      ) : null}
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{lede}</p>
    </header>
  );
}
