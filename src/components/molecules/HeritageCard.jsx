import Link from "next/link";
import Image from "@/components/atoms/Image";
import Typography from "@/components/atoms/Typography";
import Icon from "@/components/atoms/Icon";

export default function HeritageCard({
  title,
  description,
  region,
  image,
  href,
}) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-lg border border-border bg-surface 
      transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 
      focus-visible:ring-offset-2"
    >
      <Image src={image.src} alt={image.alt} aspect="video" />

      <div className="p-4">
        {region && (
          <div className="mb-1 flex items-center gap-1">
            <Icon name="map-pin" size="sm" className="text-primary" />
            <Typography variant="caption">{region}</Typography>
          </div>
        )}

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
