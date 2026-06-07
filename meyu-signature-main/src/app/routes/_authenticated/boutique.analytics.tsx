import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Download } from "lucide-react";

export const Route = createFileRoute("/_authenticated/boutique/analytics")({
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const { user } = useAuth();

  const { data } = useQuery({
    queryKey: ["boutique-analytics", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [orders, items, products] = await Promise.all([
        supabase
          .from("orders")
          .select("id,total,status,placed_at,user_id")
          .eq("vendor_id", user!.id),
        supabase
          .from("order_items")
          .select("product_name,quantity,price")
          .eq("vendor_id", user!.id),
        supabase.from("products").select("id,name,category").eq("vendor_id", user!.id),
      ]);
      const o = orders.data ?? [];
      const itm = items.data ?? [];
      const delivered = o.filter((x) => x.status === "delivered");
      const totalSales = delivered.reduce((s, x) => s + Number(x.total), 0);
      const conv = o.length ? (delivered.length / o.length) * 100 : 0;

      // best sellers
      const bs = new Map<string, { qty: number; revenue: number }>();
      for (const it of itm) {
        const cur = bs.get(it.product_name) ?? { qty: 0, revenue: 0 };
        cur.qty += it.quantity;
        cur.revenue += it.quantity * Number(it.price);
        bs.set(it.product_name, cur);
      }
      const bestSellers = [...bs.entries()]
        .map(([name, v]) => ({ name, ...v }))
        .sort((a, b) => b.qty - a.qty)
        .slice(0, 5);

      // categories
      const cats = new Map<string, number>();
      for (const p of products.data ?? []) cats.set(p.category, (cats.get(p.category) ?? 0) + 1);
      const topCats = [...cats.entries()]
        .map(([k, v]) => ({ name: k, count: v }))
        .sort((a, b) => b.count - a.count);

      // daily sales (last 14 days)
      const days: { label: string; total: number }[] = [];
      for (let i = 13; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        d.setHours(0, 0, 0, 0);
        const next = new Date(d);
        next.setDate(d.getDate() + 1);
        const total = delivered
          .filter((x) => {
            const t = new Date(x.placed_at);
            return t >= d && t < next;
          })
          .reduce((s, x) => s + Number(x.total), 0);
        days.push({
          label: d.toLocaleDateString(undefined, { day: "numeric", month: "short" }),
          total,
        });
      }

      return {
        totalSales,
        conv,
        customerGrowth: new Set(o.map((x) => x.user_id)).size,
        bestSellers,
        topCats,
        days,
      };
    },
  });

  function exportCsv() {
    if (!data) return;
    const rows = [["Date", "Revenue"], ...data.days.map((d) => [d.label, String(d.total)])];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "boutique-sales.csv";
    a.click();
  }
  function exportJSON() {
    if (!data) return;
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "boutique-analytics.json";
    a.click();
  }

  const max = Math.max(...(data?.days?.map((d) => d.total) ?? [0]), 1);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="text-xs tracking-luxe text-gold">Boutique</div>
          <h1 className="mt-2 font-display text-3xl text-gold-gradient">Analytics</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportCsv}
            className="text-xs tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-2 hover:border-gold"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </button>
          <button
            onClick={exportJSON}
            className="text-xs tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-2 hover:border-gold"
          >
            <Download className="h-3.5 w-3.5" /> JSON
          </button>
          <button
            onClick={() => window.print()}
            className="text-xs tracking-luxe border border-border/60 px-3 py-1.5 hover:border-gold"
          >
            Print PDF
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Stat label="Total sales" value={`₹${(data?.totalSales ?? 0).toLocaleString()}`} />
        <Stat label="Conversion rate" value={`${(data?.conv ?? 0).toFixed(1)}%`} />
        <Stat label="Unique customers" value={data?.customerGrowth ?? 0} />
      </div>

      <div className="border border-border/60 p-6">
        <div className="text-xs tracking-luxe text-muted-foreground mb-4">
          Daily sales — last 14 days
        </div>
        <div className="flex items-end gap-1 h-40">
          {data?.days.map((d) => (
            <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full bg-gold-gradient"
                style={{ height: `${(d.total / max) * 100}%`, minHeight: 2 }}
              />
              <div className="text-[9px] text-muted-foreground rotate-45 origin-left translate-y-3">
                {d.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="border border-border/60 p-5">
          <div className="text-xs tracking-luxe text-muted-foreground mb-3">
            Best selling products
          </div>
          {(data?.bestSellers ?? []).length === 0 ? (
            <div className="text-sm text-muted-foreground">No sales yet.</div>
          ) : (
            <div className="space-y-2">
              {data!.bestSellers.map((b) => (
                <div key={b.name} className="flex justify-between text-sm">
                  <span className="truncate">{b.name}</span>
                  <span className="text-gold">
                    {b.qty} sold · ₹{b.revenue.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="border border-border/60 p-5">
          <div className="text-xs tracking-luxe text-muted-foreground mb-3">Top categories</div>
          {(data?.topCats ?? []).length === 0 ? (
            <div className="text-sm text-muted-foreground">No products yet.</div>
          ) : (
            <div className="space-y-2">
              {data!.topCats.map((c) => (
                <div key={c.name} className="flex justify-between text-sm">
                  <span>{c.name}</span>
                  <span className="text-gold">{c.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="border border-border/60 p-5">
      <div className="text-[10px] tracking-luxe text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-2xl text-gold-gradient">{value}</div>
    </div>
  );
}
