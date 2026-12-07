/**
 * ORGANISM: HeritageExplorer
 * Search box + category filter buttons + the matching cards.
 *
 * How it works:
 *   1. `query` and `category` are kept in React state (useState).
 *   2. Every time either changes, React re-renders and we recompute
 *      `visibleSites` = the sites that match BOTH the text and the category.
 *   3. HeritageGrid shows `visibleSites` (or "No heritage sites found").
 *
 * It all happens in the browser — no server needed — which is why this
 * works on a static host like GitHub Pages. The full list is already in
 * the static HTML, so the page still shows every site even before
 * JavaScript loads (good for slow 3G connections and for SEO).
 */
"use client";

import { useState } from "react";
import SearchForm from "@/components/molecules/SearchForm";
import HeritageGrid from "@/components/organisms/HeritageGrid";

const ALL = "All";

export default function HeritageExplorer({ sites, categories }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);

  // Lowercase both sides so "manaoag" matches "Manaoag".
  const search = query.trim().toLowerCase();

  const visibleSites = sites.filter((site) => {
    const matchesCategory = category === ALL || site.category === category;
    // Search by name, town, region or category.
    const searchableText =
      `${site.title} ${site.location} ${site.region} ${site.category}`.toLowerCase();
    const matchesQuery = search === "" || searchableText.includes(search);
    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <div className="mb-8 flex flex-col gap-4">
        <div className="max-w-md">
          <SearchForm
            onSearch={(text) => setQuery(text ?? "")}
            placeholder="Search by name, town or category..."
          />
        </div>

        {/* Category filter. A <fieldset> + <legend> groups the buttons
            under one label for screen readers. */}
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Filter by category</legend>
          <div className="flex flex-wrap gap-2">
            {[ALL, ...categories].map((name) => {
              const isSelected = category === name;
              return (
                <button
                  key={name}
                  type="button"
                  // aria-pressed tells screen readers which filter is on.
                  aria-pressed={isSelected}
                  onClick={() => setCategory(name)}
                  className={[
                    // min-h-11 ≈ 44px: a comfortable touch target on phones.
                    "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                    isSelected
                      ? "border-primary bg-primary text-on-primary"
                      : "border-border bg-background text-foreground hover:bg-secondary",
                  ].join(" ")}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* aria-live: screen readers announce the new count after each search. */}
      <p aria-live="polite" className="mb-4 text-sm text-text-muted">
        Showing {visibleSites.length} of {sites.length} sites
      </p>

      <HeritageGrid
        title="Heritage Sites"
        headingId="explorer-heading"
        sites={visibleSites}
        emptyMessage="No heritage sites match your search. Try another word or category."
      />
    </>
  );
}
