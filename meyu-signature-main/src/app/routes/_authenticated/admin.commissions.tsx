import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/commissions")({
  component: AdminCommissions,
});

function AdminCommissions() {
  const qc = useQueryClient();

  const { data: rows = [] } = useQuery({
    queryKey: ["admin-commissions"],
    queryFn: async () => {
      const { data } = await supabase.from("commission_settings").select("*").order("role");
      return data ?? [];
    },
  });

  const { data: orders = [] } = useQuery({
    queryKey: ["admin-commission-orders"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("total,status,vendor_id")
        .eq("status", "delivered");
      return data ?? [];
    },
  });

  const totalRevenue = orders.reduce((s, o) => s + Number(o.total), 0);
  const avg = rows.length ? rows.reduce((s, r) => s + Number(r.percent), 0) / rows.length : 0;

  async function save(id: string, percent: number) {
    const { error } = await supabase.from("commission_settings").update({ percent }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    qc.invalidateQueries({ queryKey: ["admin-commissions"] });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Commissions</h1>
      <div className="grid sm:grid-cols-3 gap-4">
        <Stat label="Marketplace revenue" value={`₹${Math.round(totalRevenue).toLocaleString()}`} />
        <Stat label="Avg commission" value={`${avg.toFixed(1)}%`} />
        <Stat
          label="Platform earning"
          value={`₹${Math.round((totalRevenue * avg) / 100).toLocaleString()}`}
        />
      </div>
      <div className="border border-border/60 divide-y divide-border/60">
        {rows.map((r) => (
          <form
            key={r.id}
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              save(r.id, Number(fd.get("percent")));
            }}
            className="p-4 flex items-center gap-4 flex-wrap"
          >
            <div className="flex-1 min-w-[150px]">
              <div className="font-display capitalize">{r.role}</div>
              <div className="text-[10px] tracking-luxe text-muted-foreground">
                Commission percent on delivered orders
              </div>
            </div>
            <input
              name="percent"
              type="number"
              step="0.5"
              min="0"
              max="100"
              defaultValue={r.percent}
              className="w-24 bg-background border border-border/60 px-2 py-1.5 text-sm"
            />
            <span>%</span>
            <button className="bg-gold-gradient text-ink text-xs tracking-luxe px-4 py-1.5">
              Save
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-border/60 p-5">
      <div className="text-[10px] tracking-luxe text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-2xl text-gold-gradient">{value}</div>
    </div>
  );
}
