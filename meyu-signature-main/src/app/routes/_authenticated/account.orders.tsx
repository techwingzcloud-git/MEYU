import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/lib/marketplace";
import { Package } from "lucide-react";

export const Route = createFileRoute("/_authenticated/account/orders")({
  head: () => ({
    meta: [
      { title: "My Orders — MEYU Signature" },
      { name: "description", content: "Your orders." },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const { user } = useAuth();
  const { data: orders = [] } = useQuery({
    queryKey: ["my-orders", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .order("placed_at", { ascending: false });
      return data || [];
    },
  });
  return (
    <div className="container-luxe py-16">
      <div className="text-xs tracking-luxe text-gold">Account</div>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">My Orders</h1>
      <div className="mt-10 space-y-4">
        {orders.length === 0 ? (
          <div className="border border-border/60 p-10 text-center text-muted-foreground">
            <Package className="h-8 w-8 mx-auto mb-3 text-gold" /> No orders yet.
            <div className="mt-4">
              <Link to="/shop" className="text-gold underline-offset-4 hover:underline">
                Discover couture
              </Link>
            </div>
          </div>
        ) : (
          orders.map((o: any) => (
            <div key={o.id} className="border border-border/60 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-[10px] tracking-luxe text-gold">{o.order_number}</div>
                  <div className="text-sm mt-1">
                    Placed {new Date(o.placed_at).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs uppercase tracking-luxe border border-gold/40 px-2.5 py-1 text-gold">
                    {o.status}
                  </span>
                  <span className="font-display text-lg">{formatPrice(Number(o.total))}</span>
                </div>
              </div>
              <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                {(o.order_items || []).map((i: any) => (
                  <div key={i.id} className="flex gap-3">
                    {i.product_image && (
                      <img src={i.product_image} alt="" className="h-12 w-10 object-cover" />
                    )}
                    <div>
                      <div>{i.product_name}</div>
                      <div className="text-xs">Qty {i.quantity}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
