import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchVendors } from "@/lib/marketplace";
import { Store } from "lucide-react";

export const Route = createFileRoute("/boutiques")({
  head: () => ({
    meta: [
      { title: "Boutiques — MEYU Signature" },
      {
        name: "description",
        content: "Discover handpicked luxury Indian couture from MEYU's vetted boutique partners.",
      },
      { property: "og:title", content: "Boutiques — MEYU Signature" },
      { property: "og:description", content: "Luxury couture from India's finest boutiques." },
    ],
  }),
  component: BoutiquesPage,
});

function BoutiquesPage() {
  const [q, setQ] = useState("");
  const { data: boutiques = [] } = useQuery({
    queryKey: ["boutiques"],
    queryFn: () => fetchVendors("boutique"),
  });
  const list = boutiques.filter(
    (b) => !q || b.business_name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <>
      <section className="border-b border-border/60">
        <div className="container-luxe py-16 md:py-20 text-center">
          <div className="text-xs tracking-luxe text-gold">The Atelier</div>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">
            <span className="text-gold-gradient">Boutiques</span>, curated.
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-muted-foreground">
            Every piece below is handpicked from India's most discerning ateliers — vetted for
            craft, character, and couture finish.
          </p>
        </div>
      </section>

      <section className="container-luxe py-10">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search boutiques"
          className="w-full md:max-w-sm bg-background border border-border px-4 py-2.5 text-sm focus:outline-none focus:border-gold"
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.length === 0 ? (
            <div className="col-span-3 text-center text-muted-foreground py-16 border border-border/60">
              Boutiques are joining the atelier. Check back soon.
            </div>
          ) : (
            list.map((b) => (
              <Link
                key={b.user_id}
                to="/boutiques/$id"
                params={{ id: b.user_id }}
                className="group border border-border/60 hover:border-gold/40 transition p-6 block"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 bg-gold-gradient grid place-items-center text-ink">
                    <Store className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl group-hover:text-gold transition">
                      {b.business_name}
                    </h3>
                    {b.city && <div className="text-xs text-muted-foreground">{b.city}</div>}
                  </div>
                </div>
                {b.description && (
                  <p className="mt-4 text-sm text-muted-foreground line-clamp-2">{b.description}</p>
                )}
                <div className="mt-5 text-[10px] tracking-luxe text-gold">Visit Boutique →</div>
              </Link>
            ))
          )}
        </div>
      </section>
    </>
  );
}
