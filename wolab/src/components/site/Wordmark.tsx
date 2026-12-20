import { cx } from "@/lib/cx";

export function Wordmark({ className, label }: { className?: string; label?: string }) {
  return (
    <img src="/logo.svg" alt={label ?? ""} width={1890} height={324} className={cx("w-auto", className)} />
  );
}
