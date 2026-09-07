"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import NavigationItem from "@/components/molecules/NavigationItem";
import Icon from "@/components/atoms/Icon";
import Typography from "@/components/atoms/Typography";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "About", href: "/about" },
];

export default function HeaderNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Typography variant="h4" as="span">
            Pangasinan Heritage
          </Typography>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex gap-1">
          {NAV_LINKS.map((link) => (
            <NavigationItem
              key={link.href}
              label={link.label}
              href={link.href}
              isActive={pathname === link.href}
            />
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden p-2 rounded-md focus-visible:outline-none focus-visible:ring-2 
          focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <Icon
            name={isOpen ? "close" : "menu"}
            title={isOpen ? "Close menu" : "Open menu"}
          />
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-border px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <NavigationItem
              key={link.href}
              label={link.label}
              href={link.href}
              isActive={pathname === link.href}
            />
          ))}
        </nav>
      )}
    </header>
  );
}
