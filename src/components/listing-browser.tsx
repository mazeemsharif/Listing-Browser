"use client";

import { useMemo, useState } from "react";
import { listings, formatPrice } from "@/lib/mock-data";
import { useDebounce } from "@/hooks/use-debounce";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { SaveButton } from "@/components/save-button";
import { SavedCount } from "@/components/saved-count";

export function ListingBrowser() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [category, setCategory] = useLocalStorage<string>("campusmart:category", "All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(listings.map((item) => item.category)))],
    [],
  );

  const filteredListings = useMemo(() => {
    const normalizedQuery = debouncedQuery.trim().toLowerCase();
    return listings.filter((item) => {
      const matchesQuery =
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.location.toLowerCase().includes(normalizedQuery);
      const matchesCategory = category === "All" || item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [debouncedQuery, category]);

  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CAMPUSMART MARKETPLACE</p>
          <h1>Find what you need</h1>
          <p className="muted">Browse campus listings and save your favourites.</p>
        </div>
        <SavedCount />
      </div>

      <div className="filters">
        <label className="field-label" htmlFor="listing-search">Search listings</label>
        <input
          id="listing-search"
          className="text-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by title, description or location..."
        />
        <label className="field-label" htmlFor="category-filter">Category</label>
        <select
          id="category-filter"
          className="text-input category-select"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      {query !== debouncedQuery && <p className="searching" role="status">Searching…</p>}

      {filteredListings.length === 0 ? (
        <p className="empty-state">No listings found. Try another search or category.</p>
      ) : (
        <div className="listing-grid">
          {filteredListings.map((listing) => (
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
                  <SaveButton listing={listing} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
