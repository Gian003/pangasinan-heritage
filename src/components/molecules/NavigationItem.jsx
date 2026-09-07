import Link from "next/link";

export default function NavigationItem({ label, href, isActive = false }) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={[
        "px-3 py-2 text-sm font-medium rounded-md transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        isActive
          ? "text-primary font-semibold"
          : "text-text-muted hover:text-foreground",
      ].join(" ")}
    >
      {label}
    </Link>
  );
}
