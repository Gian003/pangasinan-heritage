/**
 * PAGE: /destinations/<slug>/   (one page per heritage site)
 * -------------------------------------------------------------
 * HOW THIS FILE BECOMES MANY PAGES (Static Site Generation, SSG):
 *
 * 1. The folder name `[slug]` (with square brackets) is a "dynamic segment":
 *    it matches any value in that part of the URL, e.g.
 *       /destinations/hundred-islands/  →  slug = "hundred-islands"
 *
 * 2. GitHub Pages has no server, so every page must exist as a ready-made
 *    HTML file. `generateStaticParams()` tells Next.js, at BUILD time,
 *    exactly which slugs exist. `npm run build` then renders this page once
 *    per slug and saves each as out/destinations/<slug>/index.html.
 *
 * 3. Add a site to src/data/heritageSites.js → rebuild → a new page appears.
 *    No change to this file is needed.
 */
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "@/components/atoms/Image";
import Icon from "@/components/atoms/Icon";
import Typography from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";
import { HERITAGE_SITES, getSiteBySlug } from "@/data/heritageSites";

/**
 * Step 1 – the list of pages to generate.
 * `.map()` turns each site object into { slug: "..." }, giving e.g.
 *   [{ slug: "hundred-islands" }, { slug: "manaoag-basilica" }, ...]
 */
export function generateStaticParams() {
  return HERITAGE_SITES.map((site) => ({ slug: site.slug }));
}

/**
 * Any slug NOT in the list above shows the 404 page instead of trying
 * to build a page on demand (impossible on a static host anyway).
 */
export const dynamicParams = false;

/**
 * Step 2 – a unique <title> and <meta description> for every page (SEO).
 * The title is combined with the template in layout.js, producing e.g.
 * "Urduja House | Pangasinan Heritage".
 *
 * Note (Next.js 15+): `params` is a Promise, so we `await` it first.
 */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const site = getSiteBySlug(slug);
  if (!site) return {};

  return {
    title: site.title,
    description: `${site.description} ${site.category} heritage site in ${site.location}, ${site.region}.`,
  };
}

/** Step 3 – the page itself. */
export default async function SitePage({ params }) {
  const { slug } = await params;
  const site = getSiteBySlug(slug);

  // Safety net: unknown slug → show src/app/not-found.js
  if (!site) notFound();

  return (
    // id="main-content" is the target of the "Skip to main content" link
    // in layout.js (lets keyboard users jump past the header).
    <main
      id="main-content"
      className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-12"
    >
      {/* Back link: on phones this is easier than the browser's back button. */}
      <Link
        href="/destinations/"
        prefetch={false}
        className="mb-6 inline-flex items-center gap-1 rounded-md text-sm font-medium text-primary
        hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
        focus-visible:ring-offset-2"
      >
        <span aria-hidden="true">←</span> All destinations
      </Link>

      {/* <article> = a self-contained piece of content (good for SEO). */}
      <article>
        {/* The page's main photo: visible immediately, so load it first.
            sizes: full width on phones, max ~768px (max-w-3xl) on larger screens. */}
        <Image
          src={site.image.src}
          alt={site.image.alt}
          aspect="video"
          priority
          sizes="(min-width: 768px) 768px, 100vw"
          className="mb-6"
        />

        {/* Exactly ONE h1 per page — screen readers and Google treat it as
            the page's main title. */}
        <Typography variant="h1" className="mb-3">
          {site.title}
        </Typography>

        {/* Quick facts as a description list (<dl>): label → value pairs. */}
        <dl className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <div className="flex items-center gap-1">
            <Icon name="map-pin" size="sm" className="text-primary" />
            <dt className="sr-only">Location</dt>
            <dd>
              {site.location}, {site.region}
            </dd>
          </div>
          <div className="flex items-center gap-1">
            <dt className="font-semibold">Category:</dt>
            <dd>{site.category}</dd>
          </div>
        </dl>

        <Typography variant="body" className="mb-8">
          {site.details}
        </Typography>

        <Button href="/destinations/" variant="outline">
          Explore more heritage sites
        </Button>
      </article>
    </main>
  );
}
