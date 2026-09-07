const ICONS = {
  "map-pin":
    "M12 21s-7-7.58-7-12a7 7 0 1 1 14 0c0 4.42-7 12-7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  search: "M21 21l-4.35-4.35M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z",
  menu: "M4 6h16M4 12h16M4 18h16",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z",
  "chevron-right": "M9 18l6-6-6-6",
  close: "M18 6 6 18M6 6l12 12",
};

const SIZE_CLASSES = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

export default function Icon({ name, size = "md", className = "", title }) {
  const path = ICONS[name];
  if (!path) return null;

  const isDecorative = !title;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={[SIZE_CLASSES[size], className].join(" ")}
      aria-hidden={isDecorative ? "true" : undefined}
      role={isDecorative ? undefined : "img"}
    >
      {title && <title>{title}</title>}
      <path d={path} />
    </svg>
  );
}
