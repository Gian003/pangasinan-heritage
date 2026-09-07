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
  ...rest
}) {
  const Tag = as || TAG_DEFAULTS[variant];
  const classes = [VARIANT_CLASSES[variant], className].join(" ");

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
