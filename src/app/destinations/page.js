/**
 * PAGE: /destinations/
 * Lists every heritage site with search and category filters.
 *
 * This page is a Server Component (no "use client"), so its HTML is
 * generated at build time. The interactive part (HeritageExplorer) is a
 * small Client Component "island" inside it.
 */
import Typography from "@/components/atoms/Typography";
import HeritageExplorer from "@/components/organisms/HeritageExplorer";
import { HERITAGE_SITES, CATEGORIES } from "@/data/heritageSites";

// Page-specific <title> and <meta description> (SEO).
export const metadata = {
  title: "Destinations",
  description:
    "Search and filter Pangasinan's natural, religious, historical and cultural heritage sites.",
};

export default function DestinationsPage() {
  return (
    <main
      id="main-content"
      className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-12"
    >
      <section className="mb-8">
        <Typography variant="h1" className="mb-2">
          Destinations
        </Typography>
        <Typography variant="body">
          Find heritage sites across Pangasinan by name, town or category.
        </Typography>
      </section>

      {/* The data is passed in as props, so the explorer component doesn't
          need to know where the data comes from (easier to change later). */}
      <HeritageExplorer sites={HERITAGE_SITES} categories={CATEGORIES} />
    </main>
  );
}
