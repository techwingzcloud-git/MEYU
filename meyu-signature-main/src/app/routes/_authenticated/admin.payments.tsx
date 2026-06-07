import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin/payments")({
  component: AdminPayments,
});

function AdminPayments() {
  const { data: rows = [] } = useQuery({
    queryKey: ["admin-payments"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("id,order_number,total,status,placed_at,seller_name,user_id")
        .order("placed_at", { ascending: false })
        .limit(500);
      return data ?? [];
    },
  });

  const totals = rows.reduce(
    (a, r) => {
      a.gross += Number(r.total);
      if (r.status === "delivered") a.captured += Number(r.total);
      if (r.status === "returned" || r.status === "cancelled") a.refunded += Number(r.total);
      return a;
    },
    { gross: 0, captured: 0, refunded: 0 },
  );

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Payments</h1>
      <div className="grid sm:grid-cols-3 gap-4">
        <Stat label="Gross volume" value={totals.gross} />
        <Stat label="Captured" value={totals.captured} />
        <Stat label="Refunded / cancelled" value={totals.refunded} />
      </div>
      <div className="border border-border/60 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[10px] tracking-luxe text-muted-foreground">
            <tr className="border-b border-border/60">
              <th className="text-left px-4 py-3">Order</th>
              <th className="text-left px-4 py-3">Vendor</th>
              <th className="text-left px-4 py-3">Date</th>
              <th className="text-right px-4 py-3">Amount</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Method</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-border/30">
                <td className="px-4 py-3 font-mono text-xs">{r.order_number}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{r.seller_name ?? "—"}</td>
                <td className="px-4 py-3 text-xs">{new Date(r.placed_at).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-right">₹{Number(r.total).toLocaleString()}</td>
                <td className="px-4 py-3 text-[10px] tracking-luxe uppercase text-gold">
                  {r.status}
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">Razorpay</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground text-sm">
                  No payments.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-border/60 p-5">
      <div className="text-[10px] tracking-luxe text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-2xl text-gold-gradient">
        ₹{Math.round(value).toLocaleString()}
      </div>
    </div>
  );
}
