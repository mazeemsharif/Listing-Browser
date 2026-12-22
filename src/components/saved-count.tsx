"use client";

import { formatPrice } from "@/lib/mock-data";
import { useSavedItems } from "@/components/saved-items-provider";

export function SavedCount() {
  const { items, clear } = useSavedItems();
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="saved-summary" aria-live="polite">
      <span>♥ {items.length} saved · {formatPrice(total)}</span>
      {items.length > 0 && (
        <button type="button" className="text-button" onClick={clear}>
          Clear all
        </button>
      )}
    </div>
  );
}
