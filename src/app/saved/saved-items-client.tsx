"use client";

import { useEffect, useRef, useState } from "react";
import { formatPrice, type Listing } from "@/lib/mock-data";
import { useSavedItems } from "@/components/saved-items-provider";
import { SaveButton } from "@/components/save-button";

type UndoNotice = { listing: Listing } | null;

export function SavedItemsClient() {
  const { items, remove, restore } = useSavedItems();
  const [undoNotice, setUndoNotice] = useState<UndoNotice>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  function handleRemove(listing: Listing) {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    remove(listing.id);
    setUndoNotice({ listing });
    timerRef.current = setTimeout(() => {
      setUndoNotice(null);
      timerRef.current = null;
    }, 5000);
  }

  function handleUndo() {
    if (!undoNotice) return;
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    restore(undoNotice.listing);
    setUndoNotice(null);
    timerRef.current = null;
  }

  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR COLLECTION</p>
          <h1>Saved items</h1>
          <p className="muted">Items saved from the marketplace appear here.</p>
        </div>
        <span className="saved-total">{items.length} item(s)</span>
      </div>

      {items.length === 0 ? (
        <p className="empty-state">Nothing saved yet. Go to the home page and save an item.</p>
      ) : (
        <div className="listing-grid">
          {items.map((listing) => (
            <article className="listing-card" key={listing.id}>
              <div className="listing-placeholder" aria-hidden="true">{listing.category}</div>
              <div className="listing-card-content">
                <div className="listing-meta">
                  <span className="category-tag">{listing.category}</span>
                  <span className="muted">{listing.location}</span>
                </div>
                <h2>{listing.title}</h2>
                <p className="muted listing-description">{listing.description}</p>
                <div className="listing-card-footer">
                  <strong className="price">{formatPrice(listing.price)}</strong>
                  <div className="saved-actions">
                    <SaveButton listing={listing} />
                    <button type="button" className="button button-danger" onClick={() => handleRemove(listing)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {undoNotice && (
        <div className="undo-toast" role="status">
          <span>Removed “{undoNotice.listing.title}”.</span>
          <button type="button" className="toast-undo" onClick={handleUndo}>Undo</button>
        </div>
      )}
    </section>
  );
}
