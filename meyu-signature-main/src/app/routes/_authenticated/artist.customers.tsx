import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Crown } from "lucide-react";

export const Route = createFileRoute("/_authenticated/artist/customers")({
  component: Customers,
});

function Customers() {
  const { user } = useAuth();
  const { data: rows = [] } = useQuery({
    queryKey: ["artist-customers", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data: bookings = [] } = await supabase
        .from("bookings")
        .select("user_id,amount_paid,booking_date,status")
        .eq("vendor_artist_id", user!.id);
      const map = new Map<
        string,
        { user_id: string; total: number; count: number; last: string }
      >();
      for (const b of bookings ?? []) {
        const cur = map.get(b.user_id) ?? {
          user_id: b.user_id,
          total: 0,
          count: 0,
          last: b.booking_date,
        };
        cur.count += 1;
        if (b.status === "completed") cur.total += Number(b.amount_paid);
        if (b.booking_date > cur.last) cur.last = b.booking_date;
        map.set(b.user_id, cur);
      }
      const ids = [...map.keys()];
      if (!ids.length) return [];
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id,full_name,email,phone")
        .in("id", ids);
      const byId = new Map((profiles ?? []).map((p) => [p.id, p]));
      return [...map.values()]
        .map((r) => ({ ...r, profile: byId.get(r.user_id) }))
        .sort((a, b) => b.total - a.total);
    },
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Customers</h1>
      {rows.length === 0 ? (
        <div className="text-sm text-muted-foreground border border-border/40 p-12 text-center">
          No customers yet.
        </div>
      ) : (
        <div className="border border-border/60 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gold/5 text-[10px] tracking-luxe text-muted-foreground">
              <tr>
                <th className="text-left p-3">Customer</th>
                <th className="text-left p-3">Phone</th>
                <th className="text-right p-3">Bookings</th>
                <th className="text-right p-3">Total Spend</th>
                <th className="text-right p-3">Last Booking</th>
                <th className="text-right p-3">Tier</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.user_id} className="border-t border-border/40">
                  <td className="p-3">{r.profile?.full_name ?? r.profile?.email ?? "Customer"}</td>
                  <td className="p-3 text-muted-foreground">{r.profile?.phone ?? "—"}</td>
                  <td className="p-3 text-right">{r.count}</td>
                  <td className="p-3 text-right text-gold">₹{r.total.toLocaleString()}</td>
                  <td className="p-3 text-right text-muted-foreground">{r.last}</td>
                  <td className="p-3 text-right">
                    {r.count >= 3 ? (
                      <span className="flex items-center gap-1 justify-end text-gold text-[10px] tracking-luxe">
                        <Crown className="h-3 w-3" /> VIP
                      </span>
                    ) : r.count >= 2 ? (
                      <span className="text-[10px] tracking-luxe text-muted-foreground">
                        Repeat
                      </span>
                    ) : (
                      <span className="text-[10px] tracking-luxe text-muted-foreground">New</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
