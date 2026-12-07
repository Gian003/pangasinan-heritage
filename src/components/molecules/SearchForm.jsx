/**
 * MOLECULE: SearchForm
 * A labelled search box + button. It doesn't search by itself — it tells
 * its parent what was typed through the `onSearch(query)` callback, so it
 * can be reused anywhere (the parent decides what "searching" means).
 *
 * "use client" is needed because it reacts to typing/submitting in the
 * browser. Only interactive components need it; pages stay static.
 */
"use client";

import Button from "@/components/atoms/Button";
import Icon from "@/components/atoms/Icon";

export default function SearchForm({
  onSearch,
  placeholder = "Search heritage sites...",
  label = "Search heritage sites",
}) {
  // Pressing Enter / the button: stop the browser from reloading the page
  // (the default form behavior) and pass the text to the parent instead.
  function handleSubmit(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("query");
    onSearch?.(query);
  }

  return (
    // role="search" marks this as a search landmark for screen readers.
    <form role="search" onSubmit={handleSubmit} className="flex items-center gap-2">
      {/* Every input needs a label (WCAG). "sr-only" hides it visually
          but screen readers still read it. */}
      <label htmlFor="heritage-search" className="sr-only">
        {label}
      </label>
      <div className="relative flex-1">
        <Icon
          name="search"
          size="sm"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
        />
        <input
          id="heritage-search"
          name="query"
          type="search"
          placeholder={placeholder}
          autoComplete="off"
          // Also search while typing, so results update instantly.
          onChange={(event) => onSearch?.(event.target.value)}
          className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-base text-foreground
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        />
      </div>
      <Button type="submit">Search</Button>
    </form>
  );
}
