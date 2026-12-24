import { cx } from "@/lib/cx";

export function Wordmark({ className, label }: { className?: string; label?: string }) {
  return (
    <img src="/logo.svg?v=wordmark" alt={label ?? ""} width={1458} height={216} className={cx("w-auto", className)} />
  );
}
