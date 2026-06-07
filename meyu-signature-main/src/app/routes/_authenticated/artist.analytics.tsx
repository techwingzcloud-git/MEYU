import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Download } from "lucide-react";

export const Route = createFileRoute("/_authenticated/artist/analytics")({
  component: Analytics,
});

function Analytics() {
  const { user } = useAuth();
  const { data } = useQuery({
    queryKey: ["artist-analytics", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data: bookings = [] } = await supabase
        .from("bookings")
        .select("*")
        .eq("vendor_artist_id", user!.id);
      const b = bookings ?? [];
      const completed = b.filter((x) => x.status === "completed");
      const monthly: Record<string, number> = {};
      const popular: Record<string, number> = {};
      for (const x of completed) {
        const m = x.booking_date.slice(0, 7);
        monthly[m] = (monthly[m] ?? 0) + Number(x.amount_paid);
        popular[x.service_package] = (popular[x.service_package] ?? 0) + 1;
      }
      return {
        total: b.length,
        customers: new Set(b.map((x) => x.user_id)).size,
        conversion: b.length ? ((completed.length / b.length) * 100).toFixed(1) : "0",
        avg: completed.length
          ? completed.reduce((s, x) => s + Number(x.amount_paid), 0) / completed.length
          : 0,
        monthly: Object.entries(monthly).sort(([a], [b]) => a.localeCompare(b)),
        popular: Object.entries(popular)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5),
        raw: b,
      };
    },
  });

  function exportCSV() {
    if (!data) return;
    const rows = [
      ["date", "service", "amount", "status"],
      ...data.raw.map((r) => [r.booking_date, r.service_package, r.amount_paid, r.status]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "analytics.csv";
    a.click();
  }
  function exportJSON() {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data.raw, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "analytics.json";
    a.click();
  }

  const maxMonthly = Math.max(1, ...(data?.monthly.map(([, v]) => v) ?? [0]));
  const maxPop = Math.max(1, ...(data?.popular.map(([, v]) => v) ?? [0]));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="font-display text-3xl text-gold-gradient">Reports & Analytics</h1>
        <div className="flex gap-2">
          <button
            onClick={exportCSV}
            className="text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 hover:border-gold flex items-center gap-1"
          >
            <Download className="h-3 w-3" /> CSV
          </button>
          <button
            onClick={exportJSON}
            className="text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 hover:border-gold flex items-center gap-1"
          >
            <Download className="h-3 w-3" /> JSON
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card label="Total customers" v={String(data?.customers ?? 0)} />
        <Card label="Total bookings" v={String(data?.total ?? 0)} />
        <Card label="Conversion rate" v={`${data?.conversion ?? 0}%`} />
        <Card label="Avg booking value" v={`₹${Math.round(data?.avg ?? 0).toLocaleString()}`} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-border/60 p-6">
          <div className="text-xs tracking-luxe text-muted-foreground mb-4">Monthly revenue</div>
          <div className="space-y-2">
            {(data?.monthly ?? []).map(([m, v]) => (
              <div key={m}>
                <div className="flex justify-between text-[10px] tracking-luxe mb-1">
                  <span>{m}</span>
                  <span className="text-gold">₹{v.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-border/30">
                  <div
                    className="h-full bg-gold-gradient"
                    style={{ width: `${(v / maxMonthly) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            {!data?.monthly.length && (
              <div className="text-sm text-muted-foreground">No data yet.</div>
            )}
          </div>
        </div>
        <div className="border border-border/60 p-6">
          <div className="text-xs tracking-luxe text-muted-foreground mb-4">
            Most popular services
          </div>
          <div className="space-y-2">
            {(data?.popular ?? []).map(([n, v]) => (
              <div key={n}>
                <div className="flex justify-between text-[10px] tracking-luxe mb-1">
                  <span>{n}</span>
                  <span className="text-gold">{v}</span>
                </div>
                <div className="h-2 bg-border/30">
                  <div
                    className="h-full bg-gold-gradient"
                    style={{ width: `${(v / maxPop) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            {!data?.popular.length && (
              <div className="text-sm text-muted-foreground">No data yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ label, v }: { label: string; v: string }) {
  return (
    <div className="border border-border/60 p-5">
      <div className="font-display text-2xl text-gold-gradient">{v}</div>
      <div className="mt-2 text-[10px] tracking-luxe text-muted-foreground">{label}</div>
    </div>
  );
}
