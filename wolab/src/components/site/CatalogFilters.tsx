import type { CatalogProduct, CatalogTagGroup } from "@/data/catalog-types";
import {
  FACET_GROUPS,
  type FilterSelection,
  facetCounts,
} from "@/data/catalog-filter";

export function CatalogFilters({
  products,
  selection,
  onToggle,
  idPrefix,
}: {
  products: CatalogProduct[];
  selection: FilterSelection;
  onToggle: (key: CatalogTagGroup, value: string) => void;
  idPrefix: string;
}) {
  return (
    <div className="space-y-8">
      {FACET_GROUPS.map((group) => {
        const counts = facetCounts(products, selection, group.key);
        return (
          <fieldset key={group.key}>
            <legend className="text-xs font-semibold tracking-[0.16em] text-muted">{group.label}</legend>
            <ul className="mt-3 space-y-2">
              {group.values.map((value) => {
                const count = counts.get(value) ?? 0;
                const checked = selection[group.key].includes(value);
                const disabled = count === 0 && !checked;
                const id = `${idPrefix}-${group.key}-${value}`;
                return (
                  <li key={value}>
                    <label
                      htmlFor={id}
                      className={disabled ? "flex items-start gap-2 text-sm text-muted/50" : "flex items-start gap-2 text-sm text-ink"}
                    >
                      <input
                        id={id}
                        type="checkbox"
                        className="mt-1"
                        checked={checked}
                        disabled={disabled}
                        onChange={() => onToggle(group.key, value)}
                      />
                      <span className="flex-1">
                        {value}
                        <span className="ml-2 font-mono text-xs text-muted">{count}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        );
      })}
    </div>
  );
}
