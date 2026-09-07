"use client";

import Button from "@/components/atoms/Button";
import Icon from "@/components/atoms/Icon";

export default function SearchForm({
  onSearch,
  placeholder = "Search heritage sites...",
}) {
  function handleSubmit(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("query");
    onSearch?.(query);
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex items-center gap-2"
    >
      <label htmlFor="heritage-search" className="sr-only">
        Search Heritage sites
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
          className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-sm text-foreground 
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        />
      </div>
      <Button type="submit">Search</Button>
    </form>
  );
}
