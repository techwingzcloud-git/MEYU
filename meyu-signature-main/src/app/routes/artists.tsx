import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchArtists } from "@/lib/marketplace";
import { ArtistCard } from "@/components/site/ArtistCard";

export const Route = createFileRoute("/artists")({
  head: () => ({
    meta: [
      { title: "Makeup Artists — MEYU Signature" },
      {
        name: "description",
        content:
          "Book India's most sought-after makeup artists for bridal, editorial, and special occasions.",
      },
      { property: "og:title", content: "Master Makeup Artists" },
      {
        property: "og:description",
        content: "India's top MUAs, vetted and bookable on MEYU Signature.",
      },
    ],
  }),
  component: ArtistsPage,
});

function ArtistsPage() {
  const [city, setCity] = useState("All cities");
  const [q, setQ] = useState("");
  const { data: artists = [], isLoading } = useQuery({
    queryKey: ["artists"],
    queryFn: fetchArtists,
  });
  const cities = [
    "All cities",
    ...Array.from(new Set(artists.map((a) => a.city).filter(Boolean) as string[])),
  ];
  const list = artists
    .filter((a) => city === "All cities" || a.city === city)
    .filter((a) => !q || a.display_name.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <section className="border-b border-border/60">
        <div className="container-luxe py-16 md:py-20 text-center">
          <div className="text-xs tracking-luxe text-gold">The Beauty House</div>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">
            Master <span className="text-gold-gradient">makeup artists</span>.
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-muted-foreground">
            Book trials, weddings, and editorial sessions with India's most coveted talent —
            verified, vetted, and ranked by patrons.
          </p>
        </div>
      </section>

      <section className="container-luxe py-10">
        <div className="flex gap-2 flex-wrap">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className={
                "px-4 py-2 text-xs tracking-luxe border transition " +
                (city === c
                  ? "border-gold text-ink bg-gold-gradient"
                  : "border-border text-foreground/70 hover:border-gold/60 hover:text-gold")
              }
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-6">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search artists"
            className="w-full md:max-w-sm bg-background border border-border px-4 py-2.5 text-sm focus:outline-none focus:border-gold"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {isLoading ? null : list.length === 0 ? (
            <div className="col-span-3 text-center text-muted-foreground py-16 border border-border/60">
              No artists found.
            </div>
          ) : (
            list.map((a) => <ArtistCard key={a.user_id} artist={a} />)
          )}
        </div>
      </section>
    </>
  );
}
