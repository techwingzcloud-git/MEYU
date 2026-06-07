import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/admin/orders")({
  component: AdminOrders,
});

const STATUSES = [
  "pending",
  "accepted",
  "processing",
  "packed",
  "shipped",
  "out_for_delivery",
  "delivered",
  "cancelled",
  "returned",
] as const;
type StatusValue = (typeof STATUSES)[number];

function AdminOrders() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<string>("all");

  const { data: rows = [] } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("id,order_number,status,total,placed_at,user_id,vendor_id,seller_name")
        .order("placed_at", { ascending: false })
        .limit(500);
      return data ?? [];
    },
  });

  async function setStatus(id: string, status: StatusValue) {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["admin-orders"] });
  }

  const filtered = rows.filter((r) => filter === "all" || r.status === filter);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Orders</h1>
      <div className="flex flex-wrap gap-2 text-xs tracking-luxe">
        {["all", ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`}
          >
            {s.replace(/_/g, " ")}
          </button>
        ))}
      </div>
      <div className="border border-border/60 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[10px] tracking-luxe text-muted-foreground">
            <tr className="border-b border-border/60">
              <th className="text-left px-4 py-3">Order</th>
              <th className="text-left px-4 py-3">Vendor</th>
              <th className="text-left px-4 py-3">Date</th>
              <th className="text-right px-4 py-3">Total</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id} className="border-b border-border/30">
                <td className="px-4 py-3 font-mono text-xs">{o.order_number}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{o.seller_name ?? "—"}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">
                  {new Date(o.placed_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">₹{Number(o.total).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <select
                    value={o.status}
                    onChange={(e) => setStatus(o.id, e.target.value as StatusValue)}
                    className="bg-background border border-border/60 px-2 py-1 text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-right text-xs">
                  {o.status !== "cancelled" && (
                    <button
                      onClick={() => setStatus(o.id, "cancelled")}
                      className="text-destructive"
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground text-sm">
                  No orders.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
