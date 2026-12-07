/**
 * ATOM: Typography
 * All text on the site goes through this component, so font sizes and
 * colors stay consistent and can be changed in one place.
 *
 *   variant – how it LOOKS (h1, h2, body, caption, ...)
 *   as      – which HTML tag it IS (optional)
 * Separating the two keeps the heading order correct for screen readers:
 *   <Typography variant="h4" as="h3">  → looks like an h4, is an <h3>
 *
 * Sizes are mobile-first: e.g. h1 is text-3xl on phones, sm:text-4xl on
 * tablets and md:text-5xl on desktops.
 */

/** The HTML tag used for each variant when `as` isn't given. */
const TAG_DEFAULTS = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  body: "p",
  "body-sm": "p",
  caption: "span",
  overline: "span",
};

/** Tailwind classes for each variant. */
const VARIANT_CLASSES = {
  h1: "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground",
  h2: "text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground",
  h3: "text-xl sm:text-2xl font-semibold text-foreground",
  h4: "text-lg sm:text-xl font-semibold text-foreground",
  body: "text-base leading-relaxed text-foreground",
  "body-sm": "text-sm leading-relaxed text-text-muted",
  caption: "text-xs text-text-muted",
  overline: "text-xs uppercase tracking-wide font-medium text-text-muted",
};

export default function Typography({
  children,
  variant = "body",
  as,
  className = "",
  ...rest // any other prop (e.g. id) is passed straight to the HTML tag
}) {
  const Tag = as || TAG_DEFAULTS[variant];
  const classes = [VARIANT_CLASSES[variant], className].join(" ");

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
