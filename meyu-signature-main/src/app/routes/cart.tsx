import { createFileRoute, Link } from "@tanstack/react-router";
import { formatPrice } from "@/lib/marketplace";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { Minus, Plus, X, Lock } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Bag — MEYU Signature" },
      {
        name: "description",
        content: "Review your selected couture pieces and proceed to checkout.",
      },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { user } = useAuth();
  const cart = useCart();
  const items = cart.items;
  const subtotal = items.reduce((s, i) => {
    const p = i.product?.discount_price ?? i.product?.price ?? 0;
    return s + Number(p) * i.quantity;
  }, 0);
  const shipping = subtotal > 25000 ? 0 : 800;
  const total = subtotal + shipping;

  if (!user) {
    return (
      <div className="container-luxe py-32 text-center">
        <h1 className="font-display text-4xl">Sign in to view your bag</h1>
        <Link
          to="/auth"
          className="mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink"
        >
          Sign in
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-luxe py-32 text-center">
        <h1 className="font-display text-4xl">Your bag is empty</h1>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink"
        >
          Discover Couture
        </Link>
      </div>
    );
  }

  return (
    <section className="container-luxe py-12 md:py-16">
      <div className="text-xs tracking-luxe text-gold">Your bag</div>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">{items.length} pieces</h1>

      <div className="mt-12 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 divide-y divide-border/60">
          {items.map((it) => {
            const img = it.product?.images?.[0];
            const price = Number(it.product?.discount_price ?? it.product?.price ?? 0);
            return (
              <div key={it.id} className="py-6 flex gap-5">
                <div className="w-24 sm:w-32 aspect-[4/5] overflow-hidden bg-muted shrink-0">
                  {img && (
                    <img src={img} alt={it.product?.name} className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl">{it.product?.name}</h3>
                      {it.size && (
                        <div className="mt-1 text-xs text-muted-foreground">Size {it.size}</div>
                      )}
                    </div>
                    <button
                      aria-label="Remove"
                      onClick={() => cart.remove.mutate(it.id)}
                      className="text-muted-foreground hover:text-gold"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div className="inline-flex items-center border border-border">
                      <button
                        className="p-2 hover:text-gold"
                        onClick={() =>
                          cart.updateQty.mutate({
                            id: it.id,
                            quantity: Math.max(1, it.quantity - 1),
                          })
                        }
                        aria-label="Decrease"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-4 text-sm">{it.quantity}</span>
                      <button
                        className="p-2 hover:text-gold"
                        onClick={() =>
                          cart.updateQty.mutate({ id: it.id, quantity: it.quantity + 1 })
                        }
                        aria-label="Increase"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="font-display text-lg">{formatPrice(price * it.quantity)}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="lg:col-span-1">
          <div className="border border-border/60 p-6 sticky top-28">
            <h2 className="font-display text-2xl">Order summary</h2>
            <div className="hairline my-5" />
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className={shipping === 0 ? "text-gold" : ""}>
                  {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                </span>
              </div>
              <div className="border-t border-border/60 pt-3 flex justify-between text-base">
                <span>Total</span>
                <span className="font-display text-xl">{formatPrice(total)}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-gold-gradient py-4 text-xs tracking-luxe text-ink hover:opacity-90 transition"
            >
              <Lock className="h-3.5 w-3.5" /> Secure Checkout
            </Link>
            <p className="mt-3 text-xs text-muted-foreground text-center">
              Concierge support · Authentic guarantee
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
