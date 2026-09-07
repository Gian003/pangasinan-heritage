"use client";

import Typography from "@/components/atoms/Typography";
import HeritageCard from "@/components/molecules/HeritageCard";
import HeaderNavigation from "@/components/organisms/HeaderNavigation";
import SearchForm from "@/components/molecules/SearchForm";
import HeritageGrid from "@/components/organisms/HeritageGrid";
import Icon from "@/components/atoms/Icon";
import Image from "next/image";
import NavigationItem from "@/components/molecules/NavigationItem";

const SITES = [
  {
    title: "Hundred Islands",
    description: "A group of islands off the coast of Alaminos, Pangasinan.",
    region: "Western Pangasinan",
    image: {
      src: "/hundred-islands-aerial.jpg",
      alt: "Hundred Islands aerial view, alaminos, pangasinan, philippines.",
    },
    href: "/destinations/west/hundred-islands",
  },

  {
    title: "Minor Basilica of Our Lady of the Rosary of Manaoag ",
    description: "A Roman Catholic church in Manaoag, Pangasinan.",
    region: "Central Pangasinan",
    image: {
      src: "/Minor-Basilica-of-Our-Lady-of-the-Rosary-of-Manaoag.jpg",
      alt: "Minor Basilica of Our Lady of the Rosary of Manaoag, Pangasinan, Philippines.",
    },
    href: "/destinations/central/manaoag-basilica",
  },
];

export default function Home() {
  return (
    <>
      <HeaderNavigation />
      <main className="min-h-screen p-8 sm:p-12">
        <section className="mb-10 flex items-center gap-4">
          <Icon name="map-pin" className="text-primary" />
          <Icon name="start" size="lg" className="text-primary" />
          <Icon name="search" title="search" />
        </section>

        <section className="mb-10 max-w-sm">
          <Image
            src="/hundred-islands-aerial.jpg"
            alt="Hundred Islands, Alaminos, Pangasinan"
            width={800}
            height={600}
            aspect="video"
          />
        </section>

        <section>
          <HeritageCard
            title="Hundred Islands"
            description="A national park of over a hundred isalnds off the coast of Alaminos, Pangasinan."
            region="Western Pangasinan"
            image={{
              src: "/hundred-islands-aerial.jpg",
              alt: "Hundred Islands aerial view, alaminos, pangasinan, philippines.",
            }}
            href="/destinations/west/hundred-islands"
          />
        </section>

        <nav className="m-10 flex gap-2">
          <NavigationItem label="Home" href="/" isActive />
          <NavigationItem label="Destinations" href="/destinations" />
          <NavigationItem label="About" href="/about" />
        </nav>

        <section className="m-10">
          <Typography variant="h1">Pangasinan Heritage Showcase</Typography>
          <Typography variant="body">
            Discover the Hundred Islands, Bolinao LightHouse, and Balungao Hot
            Spring.
          </Typography>
          <Typography variant="caption">Updated August 2026</Typography>
        </section>

        <section className="mb-10 max-w-md">
          <SearchForm onSearch={(query) => alert(`Searching for: ${query}`)} />
        </section>

        <HeritageGrid title="Featured Heritage Sites" sites={SITES} />
      </main>
    </>
  );
}
