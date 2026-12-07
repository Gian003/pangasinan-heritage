/**
 * HERITAGE SITE DATA (the "content" layer of the site)
 * ---------------------------------------------------
 * Every page reads its heritage sites from this one file:
 *   - Home page          → shows them as cards
 *   - Destinations page  → lets visitors search/filter them
 *   - Detail pages       → one static page is generated per site
 *
 * Because the content lives here (and not inside components), adding,
 * removing or editing a site only means editing this file. On the next
 * `npm run build`, every page — including a brand-new detail page —
 * updates automatically. This is what "decoupled / maintainable" means
 * in the activity requirements.
 *
 * Fields of each site:
 *   slug        – unique, URL-safe id. Becomes the page URL:
 *                 /destinations/<slug>/  (lowercase, words joined by "-")
 *   title       – the site's name
 *   location    – town or city
 *   region      – part of the province (used on the cards)
 *   category    – one of CATEGORIES below (used by the filter buttons)
 *   description – one short sentence, shown on cards
 *   details     – longer paragraph, shown on the site's own page
 *   image.src   – "/images/<name>.webp"; the real files are <name>-320/-640/-1280.webp
 *                 in public/images/ (see src/lib/imageLoader.js)
 *   image.alt   – describes the photo for screen-reader users (accessibility)
 */

/** The categories visitors can filter by on the Destinations page. */
export const CATEGORIES = ["Natural", "Religious", "Historical", "Cultural"];

export const HERITAGE_SITES = [
  {
    slug: "hundred-islands",
    title: "Hundred Islands",
    location: "Alaminos City",
    region: "Western Pangasinan",
    category: "Natural",
    description: "A group of islands off the coast of Alaminos, Pangasinan.",
    details:
      "The Hundred Islands National Park is a protected area of 124 islands and islets off the coast of Alaminos. It offers stunning landscapes, diverse marine life, and activities such as island hopping, snorkeling, and kayaking.",
    image: {
      src: "/images/hundred-islands.webp",
      alt: "Aerial view of the green, rocky Hundred Islands surrounded by blue sea in Alaminos, Pangasinan.",
    },
  },

  {
    slug: "manaoag-basilica",
    title: "Minor Basilica of Our Lady of the Rosary of Manaoag",
    location: "Manaoag",
    region: "Central Pangasinan",
    category: "Religious",
    description: "A Roman Catholic church in Manaoag, Pangasinan.",
    details:
      "The Minor Basilica of Our Lady of the Rosary of Manaoag is a major religious site and pilgrimage destination, known for its revered image of the Virgin Mary and its rich history dating back to the Spanish colonial period.",
    image: {
      src: "/images/manaoag-basilica.webp",
      alt: "Front façade of the Minor Basilica of Our Lady of the Rosary in Manaoag, Pangasinan.",
    },
  },

  {
    slug: "saint-peter-and-paul",
    title: "Saint Peter and Paul Parish Church",
    location: "Calasiao",
    region: "Central Pangasinan",
    category: "Religious",
    description: "A Roman Catholic church in Calasiao, Pangasinan.",
    details:
      "The Saint Peter and Paul Parish Church in Calasiao is a historic religious site that reflects the rich cultural and spiritual heritage of the community.",
    image: {
      src: "/images/calasiao-church.webp",
      alt: "Saint Peter and Paul Parish Church in Calasiao, Pangasinan.",
    },
  },

  {
    slug: "urduja-house",
    title: "Urduja House",
    location: "Lingayen",
    region: "Central Pangasinan",
    category: "Historical",
    description: "A historical house in Lingayen, Pangasinan.",
    details:
      "The Urduja House in Lingayen is a heritage site that showcases the architectural style and cultural significance of the region, offering visitors a glimpse into the past.",
    image: {
      src: "/images/urduja-house.webp",
      alt: "The Urduja House in Lingayen, Pangasinan.",
    },
  },

  {
    slug: "pistay-dayat",
    title: "Pistay Dayat Festival",
    location: "Dagupan City",
    region: "Central Pangasinan",
    category: "Cultural",
    description: "A traditional festival in Dagupan City, Pangasinan.",
    details:
      "The Pistay Dayat Festival is a vibrant celebration of local culture, traditions, and the seafood industry, featuring colorful parades, street dancing, and various cultural activities.",
    image: {
      src: "/images/pistay-dayat.webp",
      alt: "Performers in colorful costumes during the Pistay Dayat Festival in Pangasinan.",
    },
  },
];

/**
 * Finds one site by its slug, e.g. getSiteBySlug("urduja-house").
 * Returns `undefined` when no site matches (the page then shows a 404).
 */
export function getSiteBySlug(slug) {
  return HERITAGE_SITES.find((site) => site.slug === slug);
}

/** Builds the URL of a site's detail page from its slug. */
export function getSiteHref(slug) {
  return `/destinations/${slug}/`;
}
