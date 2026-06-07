import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/lib/marketplace";
import { ProductCard } from "@/components/site/ProductCard";
import { SlidersHorizontal } from "lucide-react";

const categoryOptions = [
  "All",
  "Sarees",
  "Kurtis",
  "Lehengas",
  "Bridal",
  "Jewelry",
  "Accessories",
  "Beauty",
];

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Couture & Beauty — MEYU Signature" },
      {
        name: "description",
        content: "Discover curated luxury Indian couture, jewelry, and beauty essentials.",
      },
      { property: "og:title", content: "Shop — MEYU Signature" },
      { property: "og:description", content: "Premium Indian couture marketplace." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState<"latest" | "low" | "high">("latest");
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["shop", cat],
    queryFn: () => fetchProducts({ category: cat === "All" ? undefined : cat, limit: 120 }),
  });
  const sorted = [...products].sort((a, b) =>
    sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0,
  );

  return (
    <>
      <section className="border-b border-border/60">
        <div className="container-luxe py-16 text-center">
          <div className="text-xs tracking-luxe text-gold">The Edit</div>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">
            <span className="text-gold-gradient">Shop</span> all pieces
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-muted-foreground">
            Every garment, jewel, and beauty essential — vetted, curated, ready to ship.
          </p>
        </div>
      </section>
      <section className="container-luxe py-10">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            {categoryOptions.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={
                  "px-4 py-2 text-xs tracking-luxe border transition " +
                  (cat === c
                    ? "border-gold text-ink bg-gold-gradient"
                    : "border-border text-foreground/70 hover:border-gold/60 hover:text-gold")
                }
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs tracking-luxe">
            <SlidersHorizontal className="h-3.5 w-3.5 text-gold" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="bg-transparent border border-border px-3 py-2 focus:outline-none focus:border-gold"
            >
              <option value="latest">Latest</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
          {isLoading ? null : sorted.length === 0 ? (
            <div className="col-span-2 lg:col-span-4 text-center text-muted-foreground py-16 border border-border/60">
              No pieces published in this category yet.
            </div>
          ) : (
            sorted.map((p) => <ProductCard key={p.id} product={p} />)
          )}
        </div>
      </section>
    </>
  );
}
