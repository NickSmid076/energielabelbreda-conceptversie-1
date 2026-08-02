"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, Trash2, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useCart } from "@/components/webshop/cart-context";

export function CartDrawer() {
  const { items, removeItem, subtotal, isOpen, closeCart } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeCart();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Sluit winkelwagen"
        onClick={closeCart}
        className="absolute inset-0 cursor-pointer bg-foreground/40"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Winkelwagen"
        className="relative flex h-full w-full max-w-md flex-col bg-surface shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <p className="flex items-center gap-2 font-semibold text-foreground">
            <ShoppingCart aria-hidden="true" className="h-5 w-5" />
            Winkelwagen
          </p>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Sluit winkelwagen"
            className="cursor-pointer text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="text-sm text-muted-foreground">Uw winkelwagen is nog leeg.</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 border-b border-border pb-4 last:border-0"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.serviceName}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.housingTypeName}
                      {item.spoed ? " · Spoed" : ""}
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">€{item.price}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Verwijder ${item.serviceName} uit winkelwagen`}
                    className="cursor-pointer text-muted-foreground hover:text-danger"
                  >
                    <Trash2 aria-hidden="true" className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border px-5 py-4">
            <div className="mb-4 flex items-center justify-between text-sm font-semibold text-foreground">
              <span>Subtotaal</span>
              <span>€{subtotal}</span>
            </div>
            <Link
              href="/webshop/afrekenen"
              onClick={closeCart}
              className={buttonVariants({ variant: "accent", className: "w-full" })}
            >
              Afrekenen
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
