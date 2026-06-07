import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/admin/customers")({
  component: AdminCustomers,
});

function AdminCustomers() {
  const qc = useQueryClient();
  const [q, setQ] = useState("");

  const { data: rows = [] } = useQuery({
    queryKey: ["admin-customers"],
    queryFn: async () => {
      const [{ data: profiles }, { data: roles }, { data: orders }, { data: bookings }] =
        await Promise.all([
          supabase.from("profiles").select("id,full_name,email,phone,created_at,status"),
          supabase.from("user_roles").select("user_id,role"),
          supabase.from("orders").select("user_id,total"),
          supabase.from("bookings").select("user_id"),
        ]);
      const customerIds = new Set(
        (roles ?? []).filter((r) => r.role === "customer").map((r) => r.user_id),
      );
      const orderMap = new Map<string, { count: number; total: number }>();
      (orders ?? []).forEach((o) => {
        const cur = orderMap.get(o.user_id) ?? { count: 0, total: 0 };
        cur.count++;
        cur.total += Number(o.total);
        orderMap.set(o.user_id, cur);
      });
      const bookingMap = new Map<string, number>();
      (bookings ?? []).forEach((b) =>
        bookingMap.set(b.user_id, (bookingMap.get(b.user_id) ?? 0) + 1),
      );
      return (profiles ?? [])
        .filter((p) => customerIds.has(p.id))
        .map((p) => ({
          ...p,
          orders: orderMap.get(p.id)?.count ?? 0,
          spend: orderMap.get(p.id)?.total ?? 0,
          bookings: bookingMap.get(p.id) ?? 0,
        }));
    },
  });

  async function setStatus(id: string, status: string) {
    const { error } = await supabase.from("profiles").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Customer ${status}.`);
    qc.invalidateQueries({ queryKey: ["admin-customers"] });
  }

  const filtered = rows.filter(
    (r) =>
      !q ||
      (r.full_name ?? "").toLowerCase().includes(q.toLowerCase()) ||
      (r.email ?? "").toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Customers</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by name or email"
        className="w-full max-w-md bg-background border border-border/60 px-3 py-2 text-sm"
      />
      <div className="border border-border/60 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[10px] tracking-luxe text-muted-foreground">
            <tr className="border-b border-border/60">
              <th className="text-left px-4 py-3">Customer</th>
              <th className="text-left px-4 py-3">Joined</th>
              <th className="text-right px-4 py-3">Orders</th>
              <th className="text-right px-4 py-3">Bookings</th>
              <th className="text-right px-4 py-3">Spend</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="border-b border-border/30">
                <td className="px-4 py-3">
                  <div>{r.full_name || "—"}</div>
                  <div className="text-[10px] text-muted-foreground">{r.email}</div>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">
                  {new Date(r.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">{r.orders}</td>
                <td className="px-4 py-3 text-right">{r.bookings}</td>
                <td className="px-4 py-3 text-right">₹{r.spend.toLocaleString()}</td>
                <td className="px-4 py-3 text-[10px] tracking-luxe">{r.status ?? "active"}</td>
                <td className="px-4 py-3 text-right space-x-2 text-xs">
                  {r.status === "suspended" ? (
                    <button onClick={() => setStatus(r.id, "active")} className="text-gold">
                      Reactivate
                    </button>
                  ) : (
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
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground text-sm">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
