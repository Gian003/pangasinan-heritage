/**
 * MOLECULE: NavigationItem
 * One link in the header menu. The link for the current page is
 * highlighted and marked with aria-current="page", so screen readers
 * announce "current page" when they reach it.
 */
import Link from "next/link";

export default function NavigationItem({
  label,
  href,
  isActive = false,
  onClick, // optional: e.g. closes the mobile menu after a tap
}) {
  return (
    <Link
      href={href}
      // By default Next.js downloads every visible link's page in the
      // background ("prefetch"). That's fast on Wi-Fi but wastes 3G/4G data
      // on pages the visitor may never open, so we turn it off. Pages still
      // load quickly because they are small static files.
      prefetch={false}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={[
        "rounded-md px-3 py-2 text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        isActive
          ? "font-semibold text-primary"
          : "text-text-muted hover:text-foreground",
      ].join(" ")}
    >
      {label}
    </Link>
  );
}
