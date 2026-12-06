import type { ImageSlot } from "@/data/catalog";
import { cx } from "@/lib/cx";
import { Illustration } from "./Illustrations";

export function ProductArt({ slot, className }: { slot: ImageSlot; className?: string }) {
  if (slot.src) {
    return <img src={slot.src} alt={slot.alt} className={cx("h-full w-full object-contain", className)} />;
  }

  return (
    <figure className={cx("relative h-full w-full", className)}>
      <Illustration id={slot.illustration} />
      <figcaption className="sr-only">{slot.alt}</figcaption>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted"
      >
        Placeholder
      </span>
    </figure>
  );
}
