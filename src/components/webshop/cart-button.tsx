"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/components/webshop/cart-context";

export function CartButton() {
  const { itemCount, toggleCart } = useCart();

  return (
    <button
      type="button"
      onClick={toggleCart}
      aria-label={`Winkelwagen${itemCount > 0 ? `, ${itemCount} item(s)` : ", leeg"}`}
      className="relative cursor-pointer text-foreground transition-colors duration-200 hover:text-primary"
    >
      <ShoppingCart aria-hidden="true" className="h-5 w-5" />
      {itemCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground"
        >
          {itemCount}
        </span>
      )}
    </button>
  );
}
