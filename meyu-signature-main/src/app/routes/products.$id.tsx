import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { fetchProductById, fetchProducts, formatPrice } from "@/lib/marketplace";
import { Heart, Share2, ShieldCheck, Truck, Sparkles, Star, ShoppingBag } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useState } from "react";

export const Route = createFileRoute("/products/$id")({
  loader: async ({ params }) => {
    const product = await fetchProductById(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — ${loaderData.product.vendor_name}` },
          {
            name: "description",
            content: `${loaderData.product.name} by ${loaderData.product.vendor_name}. Luxury couture on MEYU Signature.`,
          },
          { property: "og:title", content: loaderData.product.name },
          {
            property: "og:description",
            content: `Curated luxury from ${loaderData.product.vendor_name}.`,
          },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-4xl">Piece not found</h1>
      <Link to="/shop" className="mt-6 inline-block text-gold tracking-luxe text-xs">
        Back to shop
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-luxe py-32 text-center">
      <p className="text-muted-foreground">Couldn't load this piece: {error.message}</p>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const off =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;
  const { data: related = [] } = useQuery({
    queryKey: ["related", product.id],
    queryFn: () => fetchProducts({ category: product.category, limit: 5 }),
    select: (rows) => rows.filter((r) => r.id !== product.id).slice(0, 4),
  });
  const cart = useCart();
  const wishlist = useWishlist();
  const [size, setSize] = useState<string>("");
  const wished = wishlist.has("product", product.id);
  const imgs = product.images && product.images.length ? product.images : [product.image];
  const [activeImg, setActiveImg] = useState(imgs[0]);

  return (
    <>
      <section className="container-luxe pt-10 pb-20 grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="grid grid-cols-5 gap-3">
          <div className="hidden md:flex col-span-1 flex-col gap-3">
            {imgs.map((src: string, i: number) => (
              <button
                key={i}
                onClick={() => setActiveImg(src)}
                className={
                  "aspect-[4/5] overflow-hidden border transition cursor-pointer " +
                  (activeImg === src ? "border-gold" : "border-border hover:border-gold/60")
                }
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="col-span-5 md:col-span-4 aspect-[4/5] overflow-hidden bg-muted relative">
            <img src={activeImg} alt={product.name} className="h-full w-full object-cover" />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1.5 text-[10px] tracking-luxe bg-background/85 border border-gold/40 text-gold">
                {product.badge}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <Link
            to={product.vendor_role === "seller" ? "/stores/$id" : "/boutiques/$id"}
            params={{ id: product.vendor_id }}
            className="text-[10px] tracking-luxe text-gold hover:text-gold-soft"
          >
            {product.vendor_name}
          </Link>
          <h1 className="mt-3 font-display text-4xl md:text-5xl leading-tight">{product.name}</h1>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <div className="flex text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="text-muted-foreground">4.9 · 217 reviews</span>
          </div>

          <div className="mt-7 flex items-baseline gap-3">
            <span className="font-display text-3xl text-foreground">
              {formatPrice(product.price)}
            </span>
            {off > 0 && (
              <>
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.mrp)}
                </span>
                <span className="text-sm text-gold">Save {off}%</span>
              </>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-2">Inclusive of all taxes</p>

          <div className="hairline mt-8" />

          <div className="mt-8">
            <div className="text-xs tracking-luxe text-foreground/80 mb-3">Size</div>
            <div className="flex flex-wrap gap-2">
              {(product.sizes && product.sizes.length
                ? product.sizes
                : ["XS", "S", "M", "L", "XL", "Custom"]
              ).map((s: string) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={
                    "min-w-12 px-4 py-2.5 text-xs tracking-luxe border transition " +
                    (size === s
                      ? "border-gold text-gold"
                      : "border-border hover:border-gold hover:text-gold")
                  }
                >
                  {s}
                </button>
              ))}
            </div>
            <button className="mt-3 text-xs text-gold underline-offset-4 hover:underline">
              Request bespoke measurements
            </button>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <button
              disabled={cart.add.isPending}
              onClick={() => cart.add.mutate({ product_id: product.id, size: size || null })}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gold-gradient py-4 text-xs tracking-luxe text-ink hover:opacity-90 transition disabled:opacity-60"
            >
              <ShoppingBag className="h-3.5 w-3.5" /> Add to Bag
            </button>
            <button
              onClick={() =>
                wishlist.toggle.mutate({
                  item_type: "product",
                  item_id: product.id,
                  item_name: product.name,
                  item_image: product.image,
                  item_price: product.price,
                })
              }
              className={
                "sm:w-14 grid place-items-center border " +
                (wished
                  ? "border-gold text-gold bg-gold/10"
                  : "border-gold/40 text-gold hover:bg-gold/10")
              }
              aria-label="Wishlist"
            >
              <Heart className={"h-4 w-4 " + (wished ? "fill-current" : "")} />
            </button>
            <button
              className="sm:w-14 grid place-items-center border border-border hover:border-gold/40 text-foreground/70 hover:text-gold"
              aria-label="Share"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 text-xs">
            {[
              [Truck, "Free shipping", "Worldwide"],
              [ShieldCheck, "Authentic", "Atelier verified"],
              [Sparkles, "Concierge", "Styling on call"],
            ].map(([I, a, b], i) => {
              const Icon = I as typeof Truck;
              return (
                <div
                  key={i}
                  className="border border-border/60 p-3 flex flex-col items-center text-center gap-1.5"
                >
                  <Icon className="h-4 w-4 text-gold" />
                  <div className="text-foreground">{a as string}</div>
                  <div className="text-[10px] text-muted-foreground tracking-luxe">
                    {b as string}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 border-t border-border/60 pt-6 text-sm text-muted-foreground leading-relaxed">
            <p>
              {product.description ||
                `A signature piece from ${product.vendor_name}. Each garment is finished by master artisans and dispatched in MEYU's signature presentation box.`}
            </p>
          </div>
        </div>
      </section>

      <section className="container-luxe pb-24">
        <h2 className="font-display text-3xl border-b border-border/60 pb-5">You may also love</h2>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
          {related.map((p) => (
            <Link key={p.id} to="/products/$id" params={{ id: p.id }} className="group">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
              </div>
              <div className="mt-3 text-[10px] tracking-luxe text-muted-foreground">
                {p.vendor_name}
              </div>
              <div className="font-display text-lg mt-1 group-hover:text-gold transition">
                {p.name}
              </div>
              <div className="text-sm mt-1">{formatPrice(p.price)}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
