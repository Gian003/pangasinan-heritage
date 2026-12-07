/**
 * ATOM: Image
 * A responsive picture that always keeps the same shape (aspect ratio)
 * while it loads, so the page doesn't "jump" when the photo appears.
 * (Lighthouse calls that jump "Cumulative Layout Shift".)
 *
 * Usage:
 *   <Image src="/images/hundred-islands.webp" alt="..." aspect="video" />
 *   <Image ... priority />   ← only for the big photo at the top of a page
 */
import NextImage from "next/image";

/** Tailwind classes for each supported shape. */
const ASPECT_CLASSES = {
  square: "aspect-square", // 1:1
  video: "aspect-video", // 16:9
  portrait: "aspect-[3/4]", // 3:4
};

/*
 * Which file is actually downloaded (320 / 640 / 1280 px wide) and the
 * GitHub Pages sub-folder prefix are both handled by the custom loader
 * in src/lib/imageLoader.js, so this component just passes `src` along.
 */
export default function Image({
  src,
  alt,
  aspect = "video",
  // `priority` = load this image immediately instead of lazily.
  // Use it only for the main photo visible without scrolling: it improves
  // Lighthouse's "Largest Contentful Paint" (LCP) score.
  priority = false,
  // `sizes` tells the browser how wide the image will be on screen
  // (full width on phones, half on tablets, a third on desktops).
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "",
}) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-md bg-surface",
        ASPECT_CLASSES[aspect],
        className,
      ].join(" ")}
    >
      <NextImage
        src={src}
        alt={alt}
        fill // stretch to fill the box above (the box decides the size)
        sizes={sizes}
        // Next.js 16 calls this option `preload` (older versions: `priority`).
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        className="object-cover" // crop instead of squashing the photo
      />
    </div>
  );
}
