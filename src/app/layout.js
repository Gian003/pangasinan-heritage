/**
 * ROOT LAYOUT – the frame around EVERY page.
 * Next.js renders each page.js inside this component as `{children}`.
 * Anything shared by all pages (the <html> tag, global CSS, header,
 * footer, default SEO tags) belongs here, written only once.
 *
 * Must stay a Server Component (no "use client"): `metadata` only works
 * on the server, where it's written into each page's static <head>.
 */
import "./globals.css";
import HeaderNavigation from "@/components/organisms/HeaderNavigation";

export const metadata = {
  title: {
    // Used when a page doesn't set its own title (the home page).
    default: "Pangasinan Heritage Showcase",
    // Pages that set a title get this suffix: "%s" is replaced by it,
    // e.g. "Urduja House | Pangasinan Heritage".
    template: "%s | Pangasinan Heritage",
  },
  description:
    "Explore Pangasinan's heritage: the Hundred Islands of Alaminos, the Manaoag Basilica, Urduja House, the Pistay Dayat Festival and more.",
  keywords: [
    "pangasinan",
    "heritage",
    "philippines",
    "tourism",
    "travel",
    "destinations",
  ],
  authors: [{ name: "Gian Rodriguez", url: "https://github.com/Gian003" }],
  creator: "Gian Rodriguez",
  publisher: "Pangasinan Heritage Showcase",
};

/**
 * Mobile settings. Next.js already adds width=device-width; we only add
 * the browser bar color, matching the light and dark themes in globals.css.
 */
export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }) {
  return (
    // lang="en" lets screen readers pronounce the text correctly
    // (also checked by Lighthouse's Accessibility audit).
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        {/* "Skip link" (WCAG 2.4.1): invisible until a keyboard user presses
            Tab, then lets them jump straight past the header to the content.
            Each page's <main> has id="main-content". */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]
          focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
        >
          Skip to main content
        </a>

        <HeaderNavigation />

        {/* flex-1 makes the content fill the screen, so the footer
            stays at the bottom even on short pages. */}
        <div className="flex-1">{children}</div>

        <footer className="border-t border-border">
          <p className="mx-auto max-w-5xl px-4 py-6 text-sm text-text-muted sm:px-6">
            © 2026 Pangasinan Heritage Showcase · Gian Rodriguez · Elective 4,
            Urdaneta City University
          </p>
        </footer>
      </body>
    </html>
  );
}
