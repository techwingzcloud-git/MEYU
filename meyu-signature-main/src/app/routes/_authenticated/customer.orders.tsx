import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Package, Download, Eye, X, RotateCcw } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/customer/orders")({
  component: OrdersPage,
});

const STATUS_COLOR: Record<string, string> = {
  pending: "text-muted-foreground border-border/60",
  confirmed: "text-gold border-gold/40",
  packed: "text-gold border-gold/40",
  shipped: "text-sky-400 border-sky-400/40",
  out_for_delivery: "text-sky-400 border-sky-400/40",
  delivered: "text-emerald-400 border-emerald-400/40",
  cancelled: "text-destructive border-destructive/40",
  returned: "text-destructive border-destructive/40",
};

function OrdersPage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .eq("user_id", user!.id)
        .order("placed_at", { ascending: false });
      return data ?? [];
    },
  });

  const cancel = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("orders").update({ status: "cancelled" }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Order cancelled");
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">My Orders</h1>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : orders.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-4">
          {orders.map((o) => {
            const items =
              (
                o as {
                  order_items?: Array<{
                    id: string;
                    product_name: string;
                    product_image: string | null;
                    quantity: number;
                  }>;
                }
              ).order_items ?? [];
            return (
              <div key={o.id} className="border border-border/60 p-5">
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div>
                    <div className="text-[10px] tracking-luxe text-muted-foreground">
                      {o.order_number}
                    </div>
                    <div className="font-display text-xl mt-1">
                      ₹{Number(o.total).toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {new Date(o.placed_at).toLocaleDateString()} · {o.seller_name ?? "MEYU"}
                    </div>
                  </div>
                  <span
                    className={`text-[10px] tracking-luxe border px-2 py-1 ${STATUS_COLOR[o.status]}`}
                  >
                    {o.status.replace(/_/g, " ")}
                  </span>
                </div>

                {items.length > 0 && (
                  <div className="mt-4 flex gap-3 flex-wrap">
                    {items.slice(0, 4).map((it) => (
                      <div
                        key={it.id}
                        className="flex items-center gap-3 border border-border/40 p-2"
                      >
                        <div className="h-12 w-12 bg-muted">
                          {it.product_image && (
                            <img
                              src={it.product_image}
                              className="h-full w-full object-cover"
                              alt=""
                            />
                          )}
                        </div>
                        <div>
                          <div className="text-xs">{it.product_name}</div>
                          <div className="text-[10px] text-muted-foreground">Qty {it.quantity}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2 text-[10px] tracking-luxe">
                  <Link
                    to="/customer/tracking"
                    search={{ id: o.id }}
                    className="border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1"
                  >
                    <Eye className="h-3 w-3" /> View / track
                  </Link>
                  <button className="border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1">
                    <Download className="h-3 w-3" /> Invoice
                  </button>
                  {["pending", "confirmed"].includes(o.status) && (
                    <button
                      onClick={() => confirm("Cancel this order?") && cancel.mutate(o.id)}
                      className="border border-destructive/40 text-destructive px-3 py-1.5 hover:bg-destructive/10 inline-flex items-center gap-1"
                    >
                      <X className="h-3 w-3" /> Cancel
                    </button>
                  )}
                  {o.status === "delivered" && (
                    <button className="border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1">
                      <RotateCcw className="h-3 w-3" /> Reorder
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="border border-border/60 p-10 text-center">
      <Package className="h-8 w-8 text-gold mx-auto" />
      <p className="mt-3 text-sm text-muted-foreground">No orders yet.</p>
      <Link
        to="/"
        className="mt-4 inline-block bg-gold-gradient px-6 py-2.5 text-xs tracking-luxe text-ink"
      >
        Start shopping
      </Link>
    </div>
  );
}
