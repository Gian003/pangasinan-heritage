import NextImage from "next/image";

const ASPECT_CLASSES = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

function resolveSrc(src) {
  if (/^https?:\/\//.test(src)) return src;
  return `${BASE_PATH}${src}`;
}

export default function Image({
  src,
  alt,
  aspect = "video",
  priority = false,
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
        src={resolveSrc(src)}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
