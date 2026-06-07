import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import { formatPrice, type MarketProduct } from "@/lib/marketplace";
import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: MarketProduct }) {
  const off =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;
  const wishlist = useWishlist();
  const cart = useCart();
  const active = wishlist.has("product", product.id);
  return (
    <Link to="/products/$id" params={{ id: product.id }} className="group block">
      <div className="relative overflow-hidden bg-muted aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-luxe bg-background/85 border border-gold/40 text-gold">
            {product.badge}
          </span>
        )}
        <button
          aria-label="Wishlist"
          className={cn(
            "absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-background/85 transition hover:text-gold",
            active
              ? "text-gold opacity-100"
              : "text-foreground/70 opacity-0 group-hover:opacity-100",
          )}
          onClick={(e) => {
            e.preventDefault();
            wishlist.toggle.mutate({
              item_type: "product",
              item_id: product.id,
              item_name: product.name,
              item_image: product.image,
              item_price: product.price,
            });
          }}
        >
          <Heart className={cn("h-4 w-4", active && "fill-current")} />
        </button>
        <button
          className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-background/90 backdrop-blur border-t border-gold/30 px-4 py-3 text-center text-xs tracking-luxe text-gold hover:bg-gold/10 inline-flex items-center justify-center gap-2 w-full"
          onClick={(e) => {
            e.preventDefault();
            cart.add.mutate({ product_id: product.id });
          }}
        >
          <ShoppingBag className="h-3 w-3" /> Add to Bag
        </button>
      </div>
      <div className="pt-4">
        <div className="text-[10px] tracking-luxe text-muted-foreground">{product.vendor_name}</div>
        <h3 className="mt-1.5 font-display text-lg leading-snug text-foreground/95 group-hover:text-gold transition-colors">
          {product.name}
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-foreground">{formatPrice(product.price)}</span>
          {off > 0 && (
            <>
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.mrp)}
              </span>
              <span className="text-xs text-gold">−{off}%</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
