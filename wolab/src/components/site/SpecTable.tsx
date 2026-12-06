import type { Platform } from "@/data/catalog";
import { specRows } from "@/data/catalog";
import { cx } from "@/lib/cx";

export function SpecTable({ platform }: { platform: Platform }) {
  const rows = specRows(platform);
  return (
    <div className="overflow-hidden rounded-[6px] border border-line">
      <table className="w-full border-collapse font-mono text-sm">
        <caption className="sr-only">Specifications for {platform.code}</caption>
        <tbody>
          {rows.map((row, index) => {
            const confirm = row.value === "Confirm on quote";
            const long = row.value.length > 48;
            return (
              <tr key={row.label} className={index % 2 === 0 ? "bg-wash" : "bg-white"}>
                <th
                  scope="row"
                  className="whitespace-nowrap px-4 py-3 text-left align-top font-medium text-ink"
                >
                  {row.label}
                </th>
                <td
                  className={cx(
                    "px-4 py-3 align-top leading-relaxed text-ink",
                    long ? "text-left" : "text-left sm:text-right",
                    confirm && "font-medium text-navy",
                  )}
                >
                  {row.value}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
