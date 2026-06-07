import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import {
  Package,
  ShoppingCart,
  IndianRupee,
  Users,
  AlertTriangle,
  Plus,
  Boxes,
  Megaphone,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/boutique/")({
  component: BoutiqueDashboard,
});

function BoutiqueDashboard() {
  const { user } = useAuth();

  const { data } = useQuery({
    queryKey: ["boutique-overview", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [products, orders] = await Promise.all([
        supabase
          .from("products")
          .select("id,status,stock,low_stock_threshold,price")
          .eq("vendor_id", user!.id),
        supabase
          .from("orders")
          .select("id,status,total,user_id,placed_at")
          .eq("vendor_id", user!.id),
      ]);
      const p = products.data ?? [];
      const o = orders.data ?? [];
      const now = new Date();
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      return {
        totalProducts: p.length,
        activeProducts: p.filter((x) => x.status === "active").length,
        lowStock: p.filter((x) => x.stock <= (x.low_stock_threshold ?? 5) && x.stock > 0).length,
        outOfStock: p.filter((x) => x.stock === 0).length,
        totalOrders: o.length,
        pendingOrders: o.filter((x) =>
          ["pending", "accepted", "processing", "packed"].includes(x.status),
        ).length,
        deliveredOrders: o.filter((x) => x.status === "delivered").length,
        revenue: o.filter((x) => x.status === "delivered").reduce((s, x) => s + Number(x.total), 0),
        monthRevenue: o
          .filter((x) => x.status === "delivered" && new Date(x.placed_at) >= monthStart)
          .reduce((s, x) => s + Number(x.total), 0),
        customers: new Set(o.map((x) => x.user_id)).size,
      };
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs tracking-luxe text-gold">Boutique Studio</div>
        <h1 className="mt-2 font-display text-3xl md:text-4xl text-gold-gradient">
          Dashboard overview
        </h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Stat icon={Package} label="Total products" value={data?.totalProducts ?? 0} />
        <Stat icon={Package} label="Active products" value={data?.activeProducts ?? 0} />
        <Stat icon={AlertTriangle} label="Low stock" value={data?.lowStock ?? 0} />
        <Stat icon={ShoppingCart} label="Total orders" value={data?.totalOrders ?? 0} />
        <Stat icon={ShoppingCart} label="Pending orders" value={data?.pendingOrders ?? 0} />
        <Stat icon={ShoppingCart} label="Delivered" value={data?.deliveredOrders ?? 0} />
        <Stat
          icon={IndianRupee}
          label="Total revenue"
          value={`₹${(data?.revenue ?? 0).toLocaleString()}`}
        />
        <Stat
          icon={IndianRupee}
          label="This month"
          value={`₹${(data?.monthRevenue ?? 0).toLocaleString()}`}
        />
        <Stat icon={Users} label="Customers" value={data?.customers ?? 0} />
      </div>

      <div>
        <div className="text-xs tracking-luxe text-muted-foreground mb-3">Quick actions</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <QA to="/boutique/products" icon={Plus} label="Add product" />
          <QA to="/boutique/orders" icon={ShoppingCart} label="View orders" />
          <QA to="/boutique/inventory" icon={Boxes} label="Manage inventory" />
          <QA to="/boutique/promotions" icon={Megaphone} label="Create promotion" />
        </div>
      </div>

      <div className="border border-border/60 p-6">
        <div className="text-xs tracking-luxe text-muted-foreground mb-4">Sales overview</div>
        <RevenueBars revenue={data?.revenue ?? 0} monthRevenue={data?.monthRevenue ?? 0} />
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Package;
  label: string;
  value: number | string;
}) {
  return (
    <div className="border border-border/60 p-5">
      <div className="flex items-center justify-between">
        <Icon className="h-4 w-4 text-gold" />
        <div className="font-display text-2xl text-gold-gradient">{value}</div>
      </div>
      <div className="mt-2 text-[10px] tracking-luxe text-muted-foreground">{label}</div>
    </div>
  );
}

function QA({ to, icon: Icon, label }: { to: string; icon: typeof Package; label: string }) {
  return (
    <Link
      to={to}
      className="border border-border/60 p-4 flex items-center gap-3 hover:border-gold hover:bg-gold/5 transition"
    >
      <Icon className="h-4 w-4 text-gold" />
      <span className="text-xs tracking-luxe">{label}</span>
    </Link>
  );
}

function RevenueBars({ revenue, monthRevenue }: { revenue: number; monthRevenue: number }) {
  const max = Math.max(revenue, monthRevenue, 1);
  return (
    <div className="space-y-4">
      <Bar label="All-time" value={revenue} max={max} />
      <Bar label="This month" value={monthRevenue} max={max} />
    </div>
  );
}
function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div>
      <div className="flex justify-between text-[10px] tracking-luxe text-muted-foreground mb-1">
        <span>{label}</span>
        <span className="text-gold">₹{value.toLocaleString()}</span>
      </div>
      <div className="h-2 bg-border/30">
        <div className="h-full bg-gold-gradient" style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  );
}
