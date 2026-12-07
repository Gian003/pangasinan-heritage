/**
 * MOLECULE: HeritageCard
 * A clickable card for one heritage site: photo + region + name + summary.
 * Built from atoms (Image, Icon, Typography) — that's the Atomic Design idea:
 * small pieces combined into bigger, reusable pieces.
 *
 * The whole card is one link, so it is a big, easy tap target on phones.
 */
import Link from "next/link";
import Image from "@/components/atoms/Image";
import Typography from "@/components/atoms/Typography";
import Icon from "@/components/atoms/Icon";

export default function HeritageCard({
  title,
  description,
  region,
  category,
  image,
  href,
  priority = false, // true only for the first card (see HeritageGrid)
}) {
  return (
    <Link
      href={href}
      // Don't download the linked page in the background just because the
      // card is on screen — saves mobile data. (See also NavigationItem.)
      prefetch={false}
      // `focus-visible:ring-*` draws a clear outline when a keyboard user
      // tabs onto the card (required for WCAG 2.1 AA keyboard accessibility).
      className="group block h-full overflow-hidden rounded-lg border border-border bg-surface
      transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2
      focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <Image src={image.src} alt={image.alt} aspect="video" priority={priority} />

      <div className="p-4">
        {/* Region and category, e.g. "📍 Western Pangasinan · Natural" */}
        {region && (
          <div className="mb-1 flex items-center gap-1">
            {/* The icon has no title, so screen readers skip it (decorative). */}
            <Icon name="map-pin" size="sm" className="text-primary" />
            <Typography variant="caption">
              {region}
              {category && ` · ${category}`}
            </Typography>
          </div>
        )}

        {/* Looks like an h4, but is an <h3> in the HTML so the heading order
            stays correct: h1 (page) → h2 (grid title) → h3 (each card). */}
        <Typography
          variant="h4"
          as="h3"
          className="mb-1 group-hover:text-primary"
        >
          {title}
        </Typography>

        <Typography variant="body-sm">{description}</Typography>
      </div>
    </Link>
  );
}
