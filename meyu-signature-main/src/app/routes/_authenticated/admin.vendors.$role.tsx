import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/vendors/$role")({
  component: AdminVendors,
});

const LABELS: Record<string, string> = {
  boutique: "Boutiques",
  artist: "Makeup Artists",
  seller: "Store Sellers",
};

function AdminVendors() {
  const { role } = Route.useParams();
  const qc = useQueryClient();

  const { data: rows = [] } = useQuery({
    queryKey: ["admin-vendors", role],
    queryFn: async () => {
      const [{ data: apps }, { data: products }, { data: orders }] = await Promise.all([
        supabase
          .from("vendor_applications")
          .select("*")
          .eq("role", role as "boutique" | "artist" | "seller")
          .order("submitted_at", { ascending: false }),
        supabase.from("products").select("vendor_id"),
        supabase.from("orders").select("vendor_id,total,status"),
      ]);
      const pCount = new Map<string, number>();
      (products ?? []).forEach(
        (p) => p.vendor_id && pCount.set(p.vendor_id, (pCount.get(p.vendor_id) ?? 0) + 1),
      );
      const rev = new Map<string, { orders: number; revenue: number }>();
      (orders ?? []).forEach((o) => {
        if (!o.vendor_id) return;
        const cur = rev.get(o.vendor_id) ?? { orders: 0, revenue: 0 };
        cur.orders++;
        if (o.status === "delivered") cur.revenue += Number(o.total);
        rev.set(o.vendor_id, cur);
      });
      return (apps ?? []).map((a) => ({
        ...a,
        products: pCount.get(a.user_id) ?? 0,
        orders: rev.get(a.user_id)?.orders ?? 0,
        revenue: rev.get(a.user_id)?.revenue ?? 0,
      }));
    },
  });

  async function setStatus(id: string, status: "approved" | "suspended" | "rejected") {
    const { error } = await supabase.from("vendor_applications").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Vendor ${status}.`);
    qc.invalidateQueries({ queryKey: ["admin-vendors", role] });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">{LABELS[role] ?? "Vendors"}</h1>
      <div className="border border-border/60 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[10px] tracking-luxe text-muted-foreground">
            <tr className="border-b border-border/60">
              <th className="text-left px-4 py-3">Business</th>
              <th className="text-left px-4 py-3">City</th>
              <th className="text-right px-4 py-3">Products</th>
              <th className="text-right px-4 py-3">Orders</th>
              <th className="text-right px-4 py-3">Revenue</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-border/30">
                <td className="px-4 py-3">
                  <div>{r.business_name || "—"}</div>
                  <div className="text-[10px] text-muted-foreground">{r.email}</div>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{r.city ?? "—"}</td>
                <td className="px-4 py-3 text-right">{r.products}</td>
                <td className="px-4 py-3 text-right">{r.orders}</td>
                <td className="px-4 py-3 text-right">₹{r.revenue.toLocaleString()}</td>
                <td className="px-4 py-3 text-[10px] tracking-luxe capitalize">
                  {r.status.replace(/_/g, " ")}
                </td>
                <td className="px-4 py-3 text-right space-x-3 text-xs">
                  <Link to="/admin/applications/$id" params={{ id: r.id }} className="text-gold">
                    View
                  </Link>
                  {r.status !== "approved" && (
                    <button onClick={() => setStatus(r.id, "approved")} className="text-gold">
                      Approve
                    </button>
                  )}
                  {r.status !== "suspended" && (
                    <button
                      onClick={() => setStatus(r.id, "suspended")}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      Suspend
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground text-sm">
                  No vendors yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
