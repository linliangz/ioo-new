/**
 * IOO Cart — TEST MVP
 * Client-side cart store backed by localStorage.
 * SSR-safe: only touches localStorage inside browser-guarded paths.
 * All purchasable products use a fixed MVP unit price of $1,000 USD (100000 cents).
 */
import { useSyncExternalStore } from "react";

export const MVP_UNIT_PRICE_CENTS = 100000;
export const MVP_CURRENCY = "USD";
export const STORAGE_KEY = "ioo.cart.v1";

export interface CartItem {
  product_id: string;          // internal stable id (slug or public_series_code)
  display_name: string;        // customer-facing label
  qty: number;
  unit_price_cents: number;    // fixed for MVP
}

interface CartState {
  items: CartItem[];
}

const isBrowser = typeof window !== "undefined";

function load(): CartState {
  if (!isBrowser) return { items: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw) as CartState;
    if (!parsed || !Array.isArray(parsed.items)) return { items: [] };
    return {
      items: parsed.items
        .filter((i) => i && typeof i.product_id === "string")
        .map((i) => ({
          product_id: i.product_id,
          display_name: String(i.display_name ?? i.product_id),
          qty: clampQty(Number(i.qty) || 1),
          unit_price_cents: MVP_UNIT_PRICE_CENTS,
        })),
    };
  } catch {
    return { items: [] };
  }
}

let state: CartState = { items: [] };
let hydrated = false;
const listeners = new Set<() => void>();

function ensureHydrated() {
  if (hydrated || !isBrowser) return;
  state = load();
  hydrated = true;
}

function persist() {
  if (!isBrowser) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* quota or disabled */
  }
}

function emit() {
  listeners.forEach((l) => l());
}

function setState(next: CartState) {
  state = next;
  persist();
  emit();
}

export function clampQty(q: number): number {
  if (!Number.isFinite(q)) return 1;
  return Math.max(1, Math.min(99, Math.floor(q)));
}

export const cart = {
  get(): CartState {
    ensureHydrated();
    return state;
  },
  add(item: Omit<CartItem, "qty" | "unit_price_cents"> & { qty?: number }) {
    ensureHydrated();
    const qty = clampQty(item.qty ?? 1);
    const existing = state.items.find((i) => i.product_id === item.product_id);
    const items = existing
      ? state.items.map((i) =>
          i.product_id === item.product_id
            ? { ...i, qty: clampQty(i.qty + qty) }
            : i,
        )
      : [
          ...state.items,
          {
            product_id: item.product_id,
            display_name: item.display_name,
            qty,
            unit_price_cents: MVP_UNIT_PRICE_CENTS,
          },
        ];
    setState({ items });
  },
  setQty(product_id: string, qty: number) {
    ensureHydrated();
    setState({
      items: state.items.map((i) =>
        i.product_id === product_id ? { ...i, qty: clampQty(qty) } : i,
      ),
    });
  },
  remove(product_id: string) {
    ensureHydrated();
    setState({ items: state.items.filter((i) => i.product_id !== product_id) });
  },
  clear() {
    setState({ items: [] });
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export function lineTotalCents(item: CartItem): number {
  return item.qty * item.unit_price_cents;
}

export function subtotalCents(items: CartItem[]): number {
  return items.reduce((acc, i) => acc + lineTotalCents(i), 0);
}

export function totalQty(items: CartItem[]): number {
  return items.reduce((acc, i) => acc + i.qty, 0);
}

export function formatUsd(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

// SSR-safe React hook
const EMPTY: CartState = { items: [] };
export function useCart(): CartState {
  return useSyncExternalStore(
    cart.subscribe,
    () => cart.get(),
    () => EMPTY,
  );
}
