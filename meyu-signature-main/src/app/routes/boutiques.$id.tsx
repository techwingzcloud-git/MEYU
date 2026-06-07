import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { fetchVendorById, fetchProducts } from "@/lib/marketplace";
import { ProductCard } from "@/components/site/ProductCard";
import { useQuery } from "@tanstack/react-query";
import { Sparkles, MapPin } from "lucide-react";

export const Route = createFileRoute("/boutiques/$id")({
  loader: async ({ params }) => {
    const vendor = await fetchVendorById(params.id);
    if (!vendor) throw notFound();
    return { vendor };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.vendor.business_name} — MEYU Signature` },
          {
            name: "description",
            content:
              loaderData.vendor.description ||
              `Discover couture from ${loaderData.vendor.business_name}.`,
          },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-4xl">Boutique not found</h1>
      <Link to="/boutiques" className="mt-6 inline-block text-gold tracking-luxe text-xs">
        Back to boutiques
      </Link>
    </div>
  ),
  component: BoutiquePage,
});

function BoutiquePage() {
  const { vendor } = Route.useLoaderData();
  const { data: products = [] } = useQuery({
    queryKey: ["boutique-products", vendor.user_id],
    queryFn: () => fetchProducts({ vendorId: vendor.user_id, limit: 60 }),
  });
  return (
    <>
      <section className="border-b border-border/60">
        <div className="container-luxe py-16">
          <div className="flex items-start gap-5">
            <div className="h-20 w-20 bg-gold-gradient grid place-items-center text-ink shrink-0">
              <Sparkles className="h-8 w-8" />
            </div>
            <div>
              <div className="text-xs tracking-luxe text-gold">Atelier</div>
              <h1 className="mt-2 font-display text-4xl md:text-5xl">{vendor.business_name}</h1>
              {vendor.city && (
                <div className="mt-2 text-sm text-muted-foreground flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> {vendor.city}
                </div>
              )}
              {vendor.description && (
                <p className="mt-4 max-w-2xl text-muted-foreground">{vendor.description}</p>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="container-luxe py-12">
        <h2 className="font-display text-2xl border-b border-border/60 pb-4">Collection</h2>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
          {products.length === 0 ? (
            <div className="col-span-2 lg:col-span-4 text-center text-muted-foreground py-16 border border-border/60">
              No pieces published yet.
            </div>
          ) : (
            products.map((p) => <ProductCard key={p.id} product={p} />)
          )}
        </div>
      </section>
    </>
  );
}
