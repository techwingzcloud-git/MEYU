import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  Users,
  Store,
  Sparkles,
  ShoppingBag,
  Package,
  IndianRupee,
  CalendarCheck,
  ShoppingCart,
  Percent,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: AdminOverview,
});

function AdminOverview() {
  const { data: apps = [] } = useQuery({
    queryKey: ["admin-apps"],
    queryFn: async () => {
      const { data } = await supabase
        .from("vendor_applications")
        .select("*")
        .order("submitted_at", { ascending: false });
      return data ?? [];
    },
  });

  const { data: profiles = [] } = useQuery({
    queryKey: ["admin-users-all"],
    queryFn: async () => {
      const { data } = await supabase
        .from("profiles")
        .select("id, full_name, email, created_at")
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const { data: roles = [] } = useQuery({
    queryKey: ["admin-all-roles-overview"],
    queryFn: async () => {
      const { data } = await supabase.from("user_roles").select("user_id, role");
      return data ?? [];
    },
  });

  const { data: marketplace } = useQuery({
    queryKey: ["admin-marketplace-totals"],
    queryFn: async () => {
      const [orders, bookings, products, commissions] = await Promise.all([
        supabase.from("orders").select("total,status"),
        supabase.from("bookings").select("id,status"),
        supabase.from("products").select("id"),
        supabase.from("commission_settings").select("role,percent"),
      ]);
      const o = orders.data ?? [];
      const revenue = o
        .filter((x) => x.status === "delivered")
        .reduce((s, x) => s + Number(x.total), 0);
      const commissionMap = new Map(
        (commissions.data ?? []).map((c) => [c.role, Number(c.percent)]),
      );
      const avgRate =
        Array.from(commissionMap.values()).reduce((a, b) => a + b, 0) / (commissionMap.size || 1);
      return {
        orders: o.length,
        revenue,
        commission: (revenue * avgRate) / 100,
        bookings: bookings.data?.length ?? 0,
        products: products.data?.length ?? 0,
      };
    },
  });

  const rolesByUser = new Map<string, string[]>();
  roles.forEach((r) => {
    const arr = rolesByUser.get(r.user_id) ?? [];
    arr.push(r.role);
    rolesByUser.set(r.user_id, arr);
  });

  const countRole = (r: string) => roles.filter((x) => x.role === r).length;
  const pendingByRole = (r: string) =>
    apps.filter(
      (a) =>
        a.role === r &&
        (a.status === "submitted" ||
          a.status === "pending_review" ||
          a.status === "under_verification"),
    ).length;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-4xl text-gold-gradient">Overview</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          KYC verification center & marketplace health.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Stat
          icon={<Users className="h-4 w-4" />}
          label="Customers"
          value={countRole("customer")}
        />
        <Stat
          icon={<Store className="h-4 w-4" />}
          label="Boutiques"
          value={countRole("boutique")}
        />
        <Stat
          icon={<Sparkles className="h-4 w-4" />}
          label="Makeup Artists"
          value={countRole("artist")}
        />
        <Stat
          icon={<ShoppingBag className="h-4 w-4" />}
          label="Store Sellers"
          value={countRole("seller")}
        />
        <Stat
          icon={<Package className="h-4 w-4" />}
          label="Products"
          value={marketplace?.products ?? 0}
        />
        <Stat
          icon={<ShoppingCart className="h-4 w-4" />}
          label="Orders"
          value={marketplace?.orders ?? 0}
        />
        <Stat
          icon={<CalendarCheck className="h-4 w-4" />}
          label="Bookings"
          value={marketplace?.bookings ?? 0}
        />
        <Stat
          icon={<IndianRupee className="h-4 w-4" />}
          label="Revenue"
          value={Math.round(marketplace?.revenue ?? 0)}
          prefix="₹"
        />
        <Stat
          icon={<Percent className="h-4 w-4" />}
          label="Commission"
          value={Math.round(marketplace?.commission ?? 0)}
          prefix="₹"
        />
      </div>

      <div>
        <div className="text-xs tracking-luxe text-gold mb-3">Pending verification</div>
        <div className="grid sm:grid-cols-3 gap-4">
          <PendingCard
            role="boutique"
            label="Boutique requests"
            count={pendingByRole("boutique")}
          />
          <PendingCard
            role="artist"
            label="Makeup artist requests"
            count={pendingByRole("artist")}
          />
          <PendingCard
            role="seller"
            label="Store seller requests"
            count={pendingByRole("seller")}
          />
        </div>
      </div>

      <div>
        <div className="text-xs tracking-luxe text-gold mb-3">Recent registrations</div>
        <div className="border border-border/60 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[10px] tracking-luxe text-muted-foreground">
              <tr className="border-b border-border/60">
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-left px-4 py-3">Date</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Docs</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {profiles.slice(0, 12).map((p) => {
                const userRoles = rolesByUser.get(p.id) ?? ["customer"];
                const app = apps.find((a) => a.user_id === p.id);
                const status =
                  app?.status ??
                  (userRoles.includes("customer") && userRoles.length === 1 ? "active" : "—");
                const docCount =
                  (app?.document_urls?.length ?? 0) + (app?.portfolio_urls?.length ?? 0);
                return (
                  <tr key={p.id} className="border-b border-border/30">
                    <td className="px-4 py-3">{p.full_name || "—"}</td>
                    <td className="px-4 py-3 capitalize text-muted-foreground">
                      {userRoles.join(", ")}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">
                      {new Date(p.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-[10px] tracking-luxe capitalize">
                      {status.replace(/_/g, " ")}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">
                      {docCount > 0 ? `${docCount} file${docCount > 1 ? "s" : ""}` : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {app ? (
                        <Link
                          to="/admin/applications/$id"
                          params={{ id: app.id }}
                          className="text-xs tracking-luxe text-gold"
                        >
                          View →
                        </Link>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {profiles.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground text-sm">
                    No registrations yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  prefix,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  prefix?: string;
}) {
  return (
    <div className="border border-border/60 p-5">
      <div className="flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground">
        {icon} {label}
      </div>
      <div className="mt-2 font-display text-3xl text-gold-gradient">
        {prefix}
        {value.toLocaleString()}
      </div>
    </div>
  );
}

function PendingCard({ role, label, count }: { role: string; label: string; count: number }) {
  return (
    <Link
      to="/admin/applications"
      search={{ role } as never}
      className="border border-gold/40 bg-gold/5 p-5 hover:bg-gold/10 transition block"
    >
      <div className="text-[10px] tracking-luxe text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-3xl text-gold-gradient">{count}</div>
      <div className="mt-2 text-xs tracking-luxe text-gold">Review →</div>
    </Link>
  );
}
