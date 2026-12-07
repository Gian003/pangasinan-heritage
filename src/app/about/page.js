/**
 * PAGE: /about/
 * Explains the project's purpose and how it was built.
 * Plain static content — no JavaScript is needed in the browser.
 */
import Typography from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";

export const metadata = {
  title: "About",
  description:
    "About the Pangasinan Heritage Digital Showcase: its purpose and how this fast, accessible static website was built.",
};

export default function AboutPage() {
  return (
    <main
      id="main-content"
      className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-12"
    >
      <Typography variant="h1" className="mb-4">
        About this project
      </Typography>

      <Typography variant="body" className="mb-8">
        The Pangasinan Heritage Digital Showcase promotes cultural awareness
        and tourism for the province&apos;s heritage sites, from the Hundred
        Islands of Alaminos to the churches and festivals of Central
        Pangasinan. It is designed for tourists and locals who browse on
        their phones, often over mobile data.
      </Typography>

      {/* h2 sections keep a proper heading order under the single h1. */}
      <section aria-labelledby="how-heading" className="mb-8">
        <Typography variant="h2" id="how-heading" className="mb-3">
          How it was built
        </Typography>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed">
          <li>
            <strong>Next.js with Static Site Generation (SSG):</strong> every
            page is turned into plain HTML at build time, so it loads fast
            and needs no server.
          </li>
          <li>
            <strong>Atomic Design:</strong> the interface is built from atoms
            (buttons, icons, text), molecules (cards, search form) and
            organisms (header, grids).
          </li>
          <li>
            <strong>Mobile-first:</strong> layouts are designed for small
            screens first, then expanded for tablets and desktops.
          </li>
          <li>
            <strong>Accessible:</strong> built to follow WCAG 2.1 AA, with
            keyboard navigation, alt text, labels and sufficient color
            contrast.
          </li>
          <li>
            <strong>JAMstack deployment:</strong> hosted on GitHub Pages and
            rebuilt automatically by GitHub Actions on every push.
          </li>
        </ul>
      </section>

      <Button href="/destinations/">Browse destinations</Button>
    </main>
  );
}
