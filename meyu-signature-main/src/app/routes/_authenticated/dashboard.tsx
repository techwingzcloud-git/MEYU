import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { useAuth, useApplication } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: DashboardRouter,
});

function DashboardRouter() {
  const { user, roles, loading } = useAuth();

  const { data: apps = [], isLoading } = useQuery({
    queryKey: ["apps-all", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("vendor_applications")
        .select("*")
        .eq("user_id", user!.id);
      return data ?? [];
    },
  });

  if (loading || isLoading) {
    return <div className="container-luxe py-20 text-sm text-muted-foreground">Loading…</div>;
  }

  if (roles.includes("admin")) return <Navigate to="/admin" />;

  const approvedVendor = apps.find((a) => a.status === "approved");
  if (!approvedVendor) {
    if (apps.length > 0) return <Navigate to="/pending" />;
    return <Navigate to="/account" />;
  }

  return (
    <div className="container-luxe py-16 md:py-20">
      <div className="text-xs tracking-luxe text-gold">{approvedVendor.role} dashboard</div>
      <h1 className="mt-2 font-display text-4xl md:text-5xl text-gold-gradient">
        {approvedVendor.business_name}
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Welcome to your partner studio. Listing & orders management coming soon.
      </p>

      <div className="mt-10 grid sm:grid-cols-3 gap-4">
        <Stat label="Listings" value="0" />
        <Stat label="Orders this month" value="0" />
        <Stat label="Revenue" value="₹0" />
      </div>

      <div className="mt-12 border border-border/60 p-8">
        <div className="text-xs tracking-luxe text-gold">Coming soon</div>
        <p className="mt-2 text-sm text-muted-foreground">
          Product management, bookings calendar, payouts and analytics will appear here in the next
          phase.
        </p>
        <Link to="/account" className="mt-6 inline-block text-xs tracking-luxe text-gold">
          ← Back to account
        </Link>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-border/60 p-6">
      <div className="text-[10px] tracking-luxe text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-3xl text-gold-gradient">{value}</div>
    </div>
  );
}
