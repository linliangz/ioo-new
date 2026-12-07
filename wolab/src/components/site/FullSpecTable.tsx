import { Fragment } from "react";
import type { ModelSpec } from "@/data/specs";

const rowClass = "px-3 py-3 align-top";

function Groups({
  spec,
  valueIndexes,
}: {
  spec: ModelSpec;
  valueIndexes: number[];
}) {
  return (
    <>
      {spec.groups.map((group) => (
        <Fragment key={group.title}>
          <tr>
            <th
              scope="colgroup"
              colSpan={valueIndexes.length + 1}
              className="bg-white px-3 pb-2 pt-6 text-left text-[13px] font-semibold tracking-[0.14em] text-navy"
            >
              {group.title}
            </th>
          </tr>
          {group.rows.map((row, index) => (
            <tr key={`${group.title}-${row.label}`} className={index % 2 === 0 ? "bg-wash" : "bg-white"}>
              <th scope="row" className={`${rowClass} text-left font-medium text-ink`}>
                {row.label}
              </th>
              {valueIndexes.map((valueIndex) => (
                <td
                  key={`${row.label}-${valueIndex}`}
                  className={`${rowClass} font-mono text-[13px] leading-relaxed text-ink`}
                >
                  {row.values[valueIndex]}
                </td>
              ))}
            </tr>
          ))}
        </Fragment>
      ))}
    </>
  );
}

export function FullSpecTable({ spec, caption }: { spec: ModelSpec; caption: string }) {
  const columns = spec.columns;
  if (columns.length <= 1) {
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm" data-testid="spec-table">
          <caption className="sr-only">{caption}</caption>
          <tbody>
            <Groups spec={spec} valueIndexes={[0]} />
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div data-testid="spec-table">
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="px-3 py-3 font-medium text-muted">
                Parameter
              </th>
              {columns.map((column) => (
                <th key={column} scope="col" className="px-3 py-3 font-semibold text-ink">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <Groups spec={spec} valueIndexes={columns.map((_, index) => index)} />
          </tbody>
        </table>
      </div>
      <div className="space-y-10 md:hidden">
        {columns.map((column, columnIndex) => (
          <table key={column} className="w-full border-collapse text-left text-sm">
            <caption className="mb-2 text-left text-base font-semibold text-ink">{column}</caption>
            <tbody>
              <Groups spec={spec} valueIndexes={[columnIndex]} />
            </tbody>
          </table>
        ))}
      </div>
    </div>
  );
}
