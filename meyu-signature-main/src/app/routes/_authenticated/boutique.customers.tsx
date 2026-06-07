import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Crown } from "lucide-react";

export const Route = createFileRoute("/_authenticated/boutique/customers")({
  component: CustomersPage,
});

function CustomersPage() {
  const { user } = useAuth();

  const { data: rows = [] } = useQuery({
    queryKey: ["boutique-customers", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data: orders = [] } = await supabase
        .from("orders")
        .select("user_id,total,placed_at,status")
        .eq("vendor_id", user!.id);
      const byUser = new Map<string, { orders: number; spend: number; last: string }>();
      for (const o of orders ?? []) {
        const cur = byUser.get(o.user_id) ?? { orders: 0, spend: 0, last: o.placed_at };
        cur.orders += 1;
        if (o.status === "delivered") cur.spend += Number(o.total);
        if (new Date(o.placed_at) > new Date(cur.last)) cur.last = o.placed_at;
        byUser.set(o.user_id, cur);
      }
      const ids = [...byUser.keys()];
      if (!ids.length) return [];
      const { data: profiles = [] } = await supabase
        .from("profiles")
        .select("id,full_name,email")
        .in("id", ids);
      return ids
        .map((id) => {
          const p = (profiles ?? []).find((x) => x.id === id);
          const stats = byUser.get(id)!;
          return {
            id,
            name: p?.full_name ?? p?.email ?? "Customer",
            email: p?.email ?? "",
            ...stats,
          };
        })
        .sort((a, b) => b.spend - a.spend);
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs tracking-luxe text-gold">Boutique</div>
        <h1 className="mt-2 font-display text-3xl text-gold-gradient">Customers</h1>
      </div>

      {rows.length === 0 ? (
        <div className="border border-border/60 p-12 text-center text-sm text-muted-foreground">
          No customers yet.
        </div>
      ) : (
        <div className="border border-border/60">
          <div className="grid grid-cols-[1fr_100px_120px_140px_60px] gap-3 p-3 text-[10px] tracking-luxe text-muted-foreground border-b border-border/60">
            <div>Customer</div>
            <div>Orders</div>
            <div>Total spend</div>
            <div>Last order</div>
            <div>VIP</div>
          </div>
          {rows.map((r) => {
            const vip = r.spend > 50000 || r.orders >= 5;
            const repeat = r.orders > 1;
            return (
              <div
                key={r.id}
                className="grid grid-cols-[1fr_100px_120px_140px_60px] gap-3 p-3 text-sm border-b border-border/40 last:border-0 items-center"
              >
                <div>
                  <div>{r.name}</div>
                  <div className="text-[10px] text-muted-foreground">{r.email}</div>
                  {repeat && !vip && (
                    <div className="text-[10px] text-gold mt-0.5">Repeat customer</div>
                  )}
                </div>
                <div>{r.orders}</div>
                <div>₹{r.spend.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">
                  {new Date(r.last).toLocaleDateString()}
                </div>
                <div>{vip && <Crown className="h-4 w-4 text-gold" />}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
