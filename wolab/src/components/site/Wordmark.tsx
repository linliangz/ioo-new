import { cx } from "@/lib/cx";

export function Wordmark({ className, label }: { className?: string; label?: string }) {
  return (
    <img src="/logo.svg" alt={label ?? ""} width={1422} height={220} className={cx("w-auto", className)} />
  );
}
