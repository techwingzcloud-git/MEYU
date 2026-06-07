import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/boutique/orders")({
  component: OrdersPage,
});

const STATUSES = [
  "pending",
  "accepted",
  "processing",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

function OrdersPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [filter, setFilter] = useState("all");

  const { data: orders = [] } = useQuery({
    queryKey: ["boutique-orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .eq("vendor_id", user!.id)
        .order("placed_at", { ascending: false });
      return data ?? [];
    },
  });

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase
      .from("orders")
      .update({ status: status as any })
      .eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Order ${status}.`);
    qc.invalidateQueries({ queryKey: ["boutique-orders"] });
  }

  function invoice(order: any) {
    const win = window.open("", "_blank", "width=800,height=900");
    if (!win) return;
    const items = (order.order_items ?? [])
      .map(
        (i: any) =>
          `<tr><td>${i.product_name}</td><td>${i.quantity}</td><td>₹${Number(i.price).toLocaleString()}</td><td>₹${(i.quantity * Number(i.price)).toLocaleString()}</td></tr>`,
      )
      .join("");
    win.document.write(`<!doctype html><html><head><title>Invoice ${order.order_number}</title>
      <style>body{font-family:Georgia,serif;padding:40px;color:#111}h1{letter-spacing:.2em}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left}.tot{margin-top:20px;text-align:right;font-size:18px}</style>
      </head><body>
      <h1>MEYU SIGNATURE</h1>
      <div>Invoice ${order.order_number}</div>
      <div>${new Date(order.placed_at).toLocaleString()}</div>
      <table><thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead><tbody>${items}</tbody></table>
      <div class="tot">Subtotal: ₹${Number(order.subtotal).toLocaleString()}<br>Shipping: ₹${Number(order.shipping).toLocaleString()}<br><strong>Total: ₹${Number(order.total).toLocaleString()}</strong></div>
      <script>window.print()</script></body></html>`);
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs tracking-luxe text-gold">Boutique</div>
        <h1 className="mt-2 font-display text-3xl text-gold-gradient">Orders</h1>
      </div>

      <div className="flex gap-2 flex-wrap text-xs tracking-luxe">
        {["all", ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-border/60 p-12 text-center text-sm text-muted-foreground">
          No orders yet.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((o: any) => (
            <div key={o.id} className="border border-border/60 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-display text-base">{o.order_number}</div>
                  <div className="text-[10px] tracking-luxe text-muted-foreground mt-1">
                    {new Date(o.placed_at).toLocaleString()}
                  </div>
                  <div className="text-xs mt-2">
                    {(o.order_items ?? []).length} item(s) · ₹{Number(o.total).toLocaleString()}
                  </div>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o.id, e.target.value)}
                    className="bg-transparent border border-border/60 px-3 py-1.5 text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s} className="bg-background">
                        {s}
                      </option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    {o.status === "pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(o.id, "accepted")}
                          className="text-[10px] tracking-luxe text-emerald-400 border border-emerald-400/40 px-2 py-1"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateStatus(o.id, "cancelled")}
                          className="text-[10px] tracking-luxe text-destructive border border-destructive/40 px-2 py-1"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => invoice(o)}
                      className="text-[10px] tracking-luxe text-gold border border-gold/40 px-2 py-1"
                    >
                      Invoice
                    </button>
                    <button
                      onClick={() => invoice(o)}
                      className="text-[10px] tracking-luxe text-muted-foreground border border-border/60 px-2 py-1"
                    >
                      Packing slip
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-3 grid sm:grid-cols-2 gap-2 text-xs">
                {(o.order_items ?? []).map((i: any) => (
                  <div key={i.id} className="flex items-center gap-3 border border-border/40 p-2">
                    {i.product_image && (
                      <img src={i.product_image} className="w-10 h-10 object-cover" alt="" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="truncate">{i.product_name}</div>
                      <div className="text-[10px] text-muted-foreground">
                        Qty {i.quantity} · ₹{Number(i.price).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
