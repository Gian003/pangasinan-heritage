/**
 * CUSTOM IMAGE LOADER (responsive images without a server)
 * --------------------------------------------------------
 * Normally Next.js resizes images on its server. GitHub Pages has no
 * server, so we created the sizes ourselves, ahead of time, in
 * public/images/:
 *     hundred-islands-320.webp    (small phones)
 *     hundred-islands-640.webp    (phones / card thumbnails)
 *     hundred-islands-1280.webp   (tablets, desktops, detail pages)
 *
 * Next.js calls this function once per width it lists in the image's
 * `srcset`. The browser then downloads ONLY the size that fits the screen,
 * so a phone on mobile data never downloads the big 1280px version for a
 * small card. (Lighthouse audit: "Properly size images".)
 *
 * Registered in next.config.mjs → images.loaderFile.
 *
 * To add a new photo: save it as three files named <name>-320.webp,
 * <name>-640.webp and <name>-1280.webp in public/images/, then use
 * src: "/images/<name>.webp" in src/data/heritageSites.js.
 */

/** The widths that exist on disk (must match the files above). */
const AVAILABLE_WIDTHS = [320, 640, 1280];

/** "/pangasinan-heritage" on GitHub Pages — see next.config.mjs. */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function imageLoader({ src, width }) {
  // Full URLs (https://...) can't be resized by us — use them as-is.
  if (/^https?:\/\//.test(src)) return src;

  // Pick the smallest saved size that is at least as wide as requested
  // (or the largest one if the request is wider than all of them).
  const best =
    AVAILABLE_WIDTHS.find((w) => w >= width) ??
    AVAILABLE_WIDTHS[AVAILABLE_WIDTHS.length - 1];

  // "/images/urduja-house.webp" → "/pangasinan-heritage/images/urduja-house-640.webp"
  return `${BASE_PATH}${src.replace(/\.webp$/, `-${best}.webp`)}`;
}
