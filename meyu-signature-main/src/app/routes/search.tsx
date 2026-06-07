import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts, fetchVendors, fetchArtists } from "@/lib/marketplace";
import { ProductCard } from "@/components/site/ProductCard";
import { ArtistCard } from "@/components/site/ArtistCard";
import { z } from "zod";

const searchSchema = z.object({ q: z.string().optional().default("") });

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Search — MEYU Signature" },
      { name: "description", content: "Search products, boutiques, artists, and stores." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const { data: products = [] } = useQuery({
    queryKey: ["search-prod", q],
    queryFn: () => fetchProducts({ search: q, limit: 24 }),
    enabled: !!q,
  });
  const { data: boutiques = [] } = useQuery({
    queryKey: ["search-bou", q],
    queryFn: () =>
      fetchVendors("boutique").then((d) =>
        d.filter((b) => b.business_name.toLowerCase().includes(q.toLowerCase())),
      ),
    enabled: !!q,
  });
  const { data: stores = [] } = useQuery({
    queryKey: ["search-store", q],
    queryFn: () =>
      fetchVendors("seller").then((d) =>
        d.filter((b) => b.business_name.toLowerCase().includes(q.toLowerCase())),
      ),
    enabled: !!q,
  });
  const { data: artists = [] } = useQuery({
    queryKey: ["search-art", q],
    queryFn: () =>
      fetchArtists().then((d) =>
        d.filter((a) => a.display_name.toLowerCase().includes(q.toLowerCase())),
      ),
    enabled: !!q,
  });

  return (
    <section className="container-luxe py-12">
      <div className="text-xs tracking-luxe text-gold">Search results</div>
      <h1 className="mt-3 font-display text-4xl">{q ? `"${q}"` : "Start typing in the header"}</h1>
      {products.length > 0 && (
        <div className="mt-12">
          <h2 className="font-display text-2xl border-b border-border/60 pb-3">Products</h2>
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
      {artists.length > 0 && (
        <div className="mt-12">
          <h2 className="font-display text-2xl border-b border-border/60 pb-3">Artists</h2>
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {artists.map((a) => (
              <ArtistCard key={a.user_id} artist={a} />
            ))}
          </div>
        </div>
      )}
      {boutiques.length + stores.length > 0 && (
        <div className="mt-12">
          <h2 className="font-display text-2xl border-b border-border/60 pb-3">
            Boutiques & Stores
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {boutiques.map((b) => (
              <Link
                key={"b" + b.user_id}
                to="/boutiques/$id"
                params={{ id: b.user_id }}
                className="border border-border/60 hover:border-gold/40 p-5 block"
              >
                <div className="font-display text-lg">{b.business_name}</div>
                {b.city && <div className="text-xs text-muted-foreground mt-1">{b.city}</div>}
              </Link>
            ))}
            {stores.map((s) => (
              <Link
                key={"s" + s.user_id}
                to="/stores/$id"
                params={{ id: s.user_id }}
                className="border border-border/60 hover:border-gold/40 p-5 block"
              >
                <div className="font-display text-lg">{s.business_name}</div>
                {s.city && <div className="text-xs text-muted-foreground mt-1">{s.city}</div>}
              </Link>
            ))}
          </div>
        </div>
      )}
      {q && products.length + artists.length + boutiques.length + stores.length === 0 && (
        <div className="mt-16 text-center text-muted-foreground py-16 border border-border/60">
          No matches for "{q}".
        </div>
      )}
    </section>
  );
}
