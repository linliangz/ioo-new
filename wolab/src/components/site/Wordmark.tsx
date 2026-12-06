import { cx } from "@/lib/cx";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx("inline-block font-extrabold leading-none tracking-[-0.05em] text-navy", className)}>
      WOLAB
    </span>
  );
}
