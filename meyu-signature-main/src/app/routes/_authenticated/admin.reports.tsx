import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Download } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/reports")({
  component: AdminReports,
});

function AdminReports() {
  const { data } = useQuery({
    queryKey: ["admin-reports"],
    queryFn: async () => {
      const [orders, bookings, products, users] = await Promise.all([
        supabase.from("orders").select("placed_at,total,status,vendor_id"),
        supabase.from("bookings").select("created_at,amount_paid,status"),
        supabase.from("products").select("id,vendor_id,name,price"),
        supabase.from("profiles").select("created_at"),
      ]);
      return {
        orders: orders.data ?? [],
        bookings: bookings.data ?? [],
        products: products.data ?? [],
        users: users.data ?? [],
      };
    },
  });

  function exportCSV() {
    const rows = [["Section", "Count", "Value"]];
    const totalRev = (data?.orders ?? [])
      .filter((o) => o.status === "delivered")
      .reduce((s, o) => s + Number(o.total), 0);
    rows.push(["Customers", String(data?.users.length ?? 0), ""]);
    rows.push(["Orders", String(data?.orders.length ?? 0), `₹${totalRev}`]);
    rows.push(["Bookings", String(data?.bookings.length ?? 0), ""]);
    rows.push(["Products", String(data?.products.length ?? 0), ""]);
    const csv = rows.map((r) => r.join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "meyu-report.csv";
    a.click();
  }

  const totalRevenue = (data?.orders ?? [])
    .filter((o) => o.status === "delivered")
    .reduce((s, o) => s + Number(o.total), 0);
  const avgOrder = data?.orders.length ? totalRevenue / data.orders.length : 0;
  const conv = data?.users.length ? (data.orders.length / data.users.length) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between flex-wrap gap-3">
        <h1 className="font-display text-4xl text-gold-gradient">Reports &amp; analytics</h1>
        <button
          onClick={exportCSV}
          className="border border-gold/60 text-gold px-4 py-2 text-xs tracking-luxe flex items-center gap-2"
        >
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>
      <div className="grid sm:grid-cols-4 gap-4">
        <Stat label="Revenue" value={`₹${Math.round(totalRevenue).toLocaleString()}`} />
        <Stat label="Orders" value={String(data?.orders.length ?? 0)} />
        <Stat label="Conversion" value={`${conv.toFixed(1)}%`} />
        <Stat label="Avg order value" value={`₹${Math.round(avgOrder).toLocaleString()}`} />
      </div>
      <div className="border border-border/60 p-6">
        <div className="text-xs tracking-luxe text-muted-foreground mb-3">
          Top products by price
        </div>
        <ul className="space-y-2 text-sm">
          {(data?.products ?? [])
            .slice()
            .sort((a, b) => Number(b.price) - Number(a.price))
            .slice(0, 8)
            .map((p) => (
              <li key={p.id} className="flex justify-between border-b border-border/30 pb-1">
                <span>{p.name}</span>
                <span className="text-gold">₹{Number(p.price).toLocaleString()}</span>
              </li>
            ))}
        </ul>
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
