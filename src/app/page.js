/**
 * PAGE: /  (Home)
 * A short introduction (hero) followed by all heritage sites as cards.
 *
 * No "use client" here: this is a Server Component, so at build time it is
 * turned into plain HTML and sends no extra JavaScript for itself — the
 * main reason the site loads quickly on 3G/4G.
 */
import Typography from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";
import HeritageGrid from "@/components/organisms/HeritageGrid";
import { HERITAGE_SITES } from "@/data/heritageSites";

export default function Home() {
  return (
    // mx-auto + max-w-5xl: centered content that lines up with the header.
    // px-4 on phones, more padding (sm:) on larger screens = mobile-first.
    <main
      id="main-content"
      className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-12"
    >
      {/* Hero: the one and only h1 on this page. */}
      <section className="mb-10">
        <Typography variant="h1" className="mb-3">
          Pangasinan Heritage Showcase
        </Typography>
        <Typography variant="body" className="mb-6 max-w-2xl">
          Discover the Hundred Islands, the Minor Basilica of Our Lady of the
          Rosary of Manaoag, and other natural, religious, historical and
          cultural heritage sites of Pangasinan, Philippines.
        </Typography>
        <Button href="/destinations/">Explore destinations</Button>
      </section>

      <HeritageGrid title="Featured Heritage Sites" sites={HERITAGE_SITES} />
    </main>
  );
}
