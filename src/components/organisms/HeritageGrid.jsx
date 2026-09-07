import HeritageCard from "@/components/molecules/HeritageCard";
import Typography from "@/components/atoms/Typography";

export default function HeritageGrid({
  sites,
  title = "Heritage Sites",
  emptyMessage = "No heritage sites found.",
}) {
  return (
    <section aria-labelledby="heritage-grid-heading" className="mb-10">
      <Typography variant="h2" id="heritage-grid-heading" className="mb-4">
        {title}
      </Typography>

      {sites.length === 0 ? (
        <Typography variant="body-sm">{emptyMessage}</Typography>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sites.map((site) => (
            <HeritageCard key={site.href} {...site} />
          ))}
        </div>
      )}
    </section>
  );
}
