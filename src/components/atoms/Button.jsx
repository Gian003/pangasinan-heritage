/**
 * ATOM: Button
 * One component for every button-looking element on the site.
 *   - With `href`   → renders a link (<a>) that looks like a button,
 *                     for going to another page.
 *   - Without href  → renders a real <button>, for actions (submit, etc.).
 * Using the correct element matters for accessibility: screen readers
 * announce "link" vs "button", and each responds to different keys.
 *
 * Usage:
 *   <Button href="/destinations/">Explore</Button>
 *   <Button type="submit" variant="outline">Search</Button>
 */
import Link from "next/link";

/** Color styles. Colors come from CSS variables in globals.css. */
const VARIANT_CLASSES = {
  primary: "bg-primary text-on-primary hover:bg-primary-dark",
  secondary: "bg-secondary text-foreground hover:bg-secondary-hover",
  outline: "bg-transparent text-primary border border-primary hover:bg-secondary",
};

/** Padding and text size. */
const SIZE_CLASSES = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-base",
  lg: "px-6 py-3 text-lg",
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  disabled = false,
  type = "button",
  onClick,
  className = "",
}) {
  // Join all class groups into one string: shared styles + variant + size.
  // `focus-visible:ring-*` shows a visible outline for keyboard users.
  const classes = [
    "inline-flex items-center justify-center rounded-md font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:pointer-events-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(" ");

  if (href) {
    return (
      // prefetch={false}: don't preload the page in the background (saves
      // mobile data; see NavigationItem.jsx for details).
      <Link href={href} prefetch={false} className={classes} aria-disabled={disabled}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
