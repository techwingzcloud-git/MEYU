import { createFileRoute, Link } from "@tanstack/react-router";
import { useWishlist } from "@/hooks/useWishlist";
import { useAuth } from "@/hooks/useAuth";
import { Heart, X } from "lucide-react";
import { formatPrice } from "@/lib/marketplace";
import { useCart } from "@/hooks/useCart";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — MEYU Signature" },
      { name: "description", content: "Your saved couture and artisans." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { user } = useAuth();
  const wishlist = useWishlist();
  const cart = useCart();

  if (!user)
    return (
      <div className="container-luxe py-32 text-center">
        <h1 className="font-display text-4xl">Sign in to view your wishlist</h1>
        <Link
          to="/auth"
          className="mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink"
        >
          Sign in
        </Link>
      </div>
    );

  const items = wishlist.items;
  if (items.length === 0)
    return (
      <div className="container-luxe py-32 text-center">
        <Heart className="h-10 w-10 mx-auto text-gold mb-6" />
        <h1 className="font-display text-4xl">Your wishlist is empty</h1>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink"
        >
          Discover Pieces
        </Link>
      </div>
    );

  return (
    <section className="container-luxe py-12 md:py-16">
      <div className="text-xs tracking-luxe text-gold">Saved</div>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">{items.length} pieces</h1>
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it: any) => (
          <div
            key={it.id}
            className="group relative border border-border/60 hover:border-gold/40 transition"
          >
            {it.item_image && it.item_type === "product" ? (
              <Link
                to="/products/$id"
                params={{ id: it.item_id }}
                className="block aspect-[4/5] overflow-hidden bg-muted"
              >
                <img
                  src={it.item_image}
                  alt={it.item_name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </Link>
            ) : it.item_image ? (
              <div className="block aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={it.item_image}
                  alt={it.item_name}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
            <button
              onClick={() =>
                wishlist.toggle.mutate({ item_type: it.item_type, item_id: it.item_id })
              }
              className="absolute top-2 right-2 h-8 w-8 grid place-items-center bg-background/80 text-foreground/70 hover:text-gold"
              aria-label="Remove"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="p-4">
              <div className="font-display text-base">{it.item_name}</div>
              {it.item_price && (
                <div className="text-sm text-gold mt-1">{formatPrice(Number(it.item_price))}</div>
              )}
              {it.item_type === "product" && (
                <button
                  onClick={() => cart.add.mutate({ product_id: it.item_id })}
                  className="mt-3 w-full bg-gold-gradient py-2.5 text-[10px] tracking-luxe text-ink"
                >
                  Add to Bag
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
