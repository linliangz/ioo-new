import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { cart } from "@/lib/cart";

interface Props {
  productId: string;
  displayName: string;
  className?: string;
  compact?: boolean;
}

export function AddToCartButton({ productId, displayName, className, compact }: Props) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    cart.add({ product_id: productId, display_name: displayName, qty: 1 });
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.info("[ioo] cart_add", { productId, displayName });
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  if (added) {
    return (
      <Link
        to="/cart"
        className={
          className ??
          "w-full max-w-full rounded bg-amber px-3 py-1.5 text-center text-xs font-semibold text-amber-foreground hover:bg-amber/90"
        }
      >
        ✓ Added — View Review List
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={
        className ??
        "w-full max-w-full rounded bg-navy px-3 py-1.5 text-center text-xs font-semibold text-navy-foreground hover:bg-navy/90"
      }
    >
      {compact ? "Add to Review List" : "Add to Review List"}
    </button>
  );
}
