"use client";

import type { Listing } from "@/lib/mock-data";
import { useSavedItems } from "@/components/saved-items-provider";

export function SaveButton({ listing }: { listing: Listing }) {
  const { isSaved, toggle } = useSavedItems();
  const saved = isSaved(listing.id);

  return (
    <button
      type="button"
      className={`button ${saved ? "button-saved" : "button-secondary"}`}
      aria-pressed={saved}
      onClick={() => toggle(listing)}
    >
      {saved ? "♥ Saved" : "♡ Save item"}
    </button>
  );
}
