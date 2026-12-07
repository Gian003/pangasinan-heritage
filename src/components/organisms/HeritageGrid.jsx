/**
 * ORGANISM: HeritageGrid
 * A titled, responsive grid of HeritageCards.
 *
 * Mobile-first layout (Tailwind classes without a prefix apply to phones;
 * `sm:` / `lg:` add rules for wider screens):
 *   phones   → 1 column
 *   tablets  → 2 columns  (sm: ≥ 640px)
 *   desktops → 3 columns  (lg: ≥ 1024px)
 *
 * Props:
 *   sites        – array of site objects (from src/data/heritageSites.js)
 *   title        – heading shown above the grid
 *   headingId    – unique id for the heading (needed if a page has 2 grids)
 *   emptyMessage – shown when `sites` is empty (e.g. no search results)
 */
import HeritageCard from "@/components/molecules/HeritageCard";
import Typography from "@/components/atoms/Typography";
import { getSiteHref } from "@/data/heritageSites";

export default function HeritageGrid({
  sites,
  title = "Heritage Sites",
  headingId = "heritage-grid-heading",
  emptyMessage = "No heritage sites found.",
}) {
  return (
    // aria-labelledby links this section to its heading, so screen readers
    // announce it as e.g. "Featured Heritage Sites, region".
    <section aria-labelledby={headingId} className="mb-10">
      <Typography variant="h2" id={headingId} className="mb-4">
        {title}
      </Typography>

      {sites.length === 0 ? (
        // role="status" makes screen readers read this out when it appears.
        <p role="status" className="text-sm text-text-muted">
          {emptyMessage}
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* A list (<ul>/<li>) lets screen readers say "list, 5 items". */}
          {sites.map((site, index) => (
            <li key={site.slug}>
              <HeritageCard
                {...site}
                href={getSiteHref(site.slug)}
                // Only the first card's photo is usually visible without
                // scrolling, so only it is loaded with high priority.
                priority={index === 0}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
