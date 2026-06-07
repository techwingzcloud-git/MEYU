import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/lib/marketplace";
import { ProductCard } from "@/components/site/ProductCard";
import { Tag } from "lucide-react";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "Offers — MEYU Signature" },
      { name: "description", content: "Limited-time edits and flash drops." },
    ],
  }),
  component: OffersPage,
});

function OffersPage() {
  const { data: products = [] } = useQuery({
    queryKey: ["offers"],
    queryFn: () => fetchProducts({ featured: true, limit: 24 }),
  });
  return (
    <>
      <section className="border-b border-border/60">
        <div className="container-luxe py-16 text-center">
          <Tag className="h-6 w-6 text-gold mx-auto" />
          <h1 className="mt-4 font-display text-5xl md:text-6xl">
            Flash <span className="text-gold-gradient">edits</span>
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-muted-foreground">
            A rotating selection of seasonal drops, featured ateliers, and patron favorites.
          </p>
        </div>
      </section>
      <section className="container-luxe py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
          {products.length === 0 ? (
            <div className="col-span-2 lg:col-span-4 text-center text-muted-foreground py-16 border border-border/60">
              No offers running right now.
            </div>
          ) : (
            products.map((p) => <ProductCard key={p.id} product={p} />)
          )}
        </div>
      </section>
    </>
  );
}
