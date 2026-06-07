import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { IndianRupee } from "lucide-react";

export const Route = createFileRoute("/_authenticated/boutique/earnings")({
  component: EarningsPage,
});

function EarningsPage() {
  const { user } = useAuth();
  const { data } = useQuery({
    queryKey: ["boutique-earnings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data: orders = [] } = await supabase
        .from("orders")
        .select("total,status,placed_at,vendor_id")
        .eq("vendor_id", user!.id);
      const now = new Date();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - 7);
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      const delivered = (orders ?? []).filter((o) => o.status === "delivered");
      const pending = (orders ?? []).filter((o) =>
        ["shipped", "out_for_delivery", "packed"].includes(o.status),
      );
      const sum = (arr: typeof delivered) => arr.reduce((s, o) => s + Number(o.total), 0);
      return {
        today: sum(delivered.filter((o) => new Date(o.placed_at) >= todayStart)),
        week: sum(delivered.filter((o) => new Date(o.placed_at) >= weekStart)),
        month: sum(delivered.filter((o) => new Date(o.placed_at) >= monthStart)),
        total: sum(delivered),
        pendingSettlement: sum(pending),
        available: sum(delivered) * 0.9,
      };
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs tracking-luxe text-gold">Boutique</div>
        <h1 className="mt-2 font-display text-3xl text-gold-gradient">Earnings</h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Card label="Today" value={data?.today ?? 0} />
        <Card label="This week" value={data?.week ?? 0} />
        <Card label="This month" value={data?.month ?? 0} />
        <Card label="Total earnings" value={data?.total ?? 0} />
        <Card label="Pending settlement" value={data?.pendingSettlement ?? 0} />
        <Card label="Available balance" value={data?.available ?? 0} highlight />
      </div>

      <div className="border border-border/60 p-6">
        <div className="text-xs tracking-luxe text-muted-foreground mb-2">Settlement note</div>
        <p className="text-sm">
          MEYU pays out the available balance every Monday after a 10% platform fee. Pending
          settlement reflects in-transit orders that have not yet been delivered.
        </p>
      </div>
    </div>
  );
}

function Card({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div className={`border p-5 ${highlight ? "border-gold/50 bg-gold/5" : "border-border/60"}`}>
      <div className="flex items-center justify-between">
        <IndianRupee className="h-4 w-4 text-gold" />
        <div className="font-display text-2xl text-gold-gradient">
          ₹{Math.round(value).toLocaleString()}
        </div>
      </div>
      <div className="mt-2 text-[10px] tracking-luxe text-muted-foreground">{label}</div>
    </div>
  );
}
