/**
 * ORGANISM: HeaderNavigation
 * The sticky header shown on every page (it's placed in layout.js).
 *   - Phones (below md / 768px): a ☰ button that opens a menu.
 *   - Tablets & desktops: the links are shown in a row.
 *
 * "use client" because it uses state (menu open/closed) and needs the
 * current URL (usePathname) to highlight the active link.
 */
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import NavigationItem from "@/components/molecules/NavigationItem";
import Icon from "@/components/atoms/Icon";
import Typography from "@/components/atoms/Typography";

// Edit this list to add or remove menu links.
// The trailing "/" matches `trailingSlash: true` in next.config.mjs.
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations/" },
  { label: "About", href: "/about/" },
];

/**
 * Is `href` the page we're on?
 * Home only matches exactly "/". Other links also match their sub-pages,
 * so "Destinations" stays highlighted on /destinations/urduja-house/.
 */
function isActiveLink(pathname, href) {
  if (href === "/") return pathname === "/";
  const section = href.replace(/\/$/, ""); // "/destinations/" → "/destinations"
  return pathname === section || pathname.startsWith(`${section}/`);
}

export default function HeaderNavigation() {
  const pathname = usePathname(); // current URL path, without the basePath
  const [isOpen, setIsOpen] = useState(false);

  // Renders the links; used for both the desktop and the mobile menu.
  const renderLinks = () =>
    NAV_LINKS.map((link) => (
      <NavigationItem
        key={link.href}
        label={link.label}
        href={link.href}
        isActive={isActiveLink(pathname, link.href)}
        onClick={() => setIsOpen(false)} // close the mobile menu after a tap
      />
    ));

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Site name, links back to the home page. */}
        <Link
          href="/"
          prefetch={false}
          className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Typography variant="h4" as="span">
            Pangasinan Heritage
          </Typography>
        </Link>

        {/* Desktop menu: hidden on phones, shown from md (768px) up. */}
        <nav aria-label="Primary" className="hidden gap-1 md:flex">
          {renderLinks()}
        </nav>

        {/* Mobile menu button: only on phones (md:hidden).
            aria-expanded tells screen readers if the menu is open;
            aria-controls points to the menu it opens. */}
        <button
          type="button"
          className="rounded-md p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
          focus-visible:ring-offset-2 md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {/* No title: the button's aria-label already names it. */}
          <Icon name={isOpen ? "close" : "menu"} />
        </button>
      </div>

      {/* Mobile menu: only rendered while open. */}
      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden"
        >
          {renderLinks()}
        </nav>
      )}
    </header>
  );
}
