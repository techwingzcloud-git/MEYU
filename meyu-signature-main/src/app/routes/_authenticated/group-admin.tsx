import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  ShieldCheck,
  Building2,
  Users,
  Store,
  IndianRupee,
  ShoppingCart,
  CalendarCheck,
  Inbox,
  LifeBuoy,
  Activity,
  ArrowRight,
  Truck,
  Plane,
  BarChart3,
  CreditCard,
  Percent,
  Bell,
  Settings,
  FileText,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/group-admin")({
  beforeLoad: async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) throw redirect({ to: "/auth" });
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", u.user.id);
    if (!roles?.some((r) => r.role === "admin")) {
      throw redirect({ to: "/account" });
    }
  },
  component: GroupAdmin,
});

function GroupAdmin() {
  const { data: stats } = useQuery({
    queryKey: ["group-admin-overview"],
    queryFn: async () => {
      const head = { count: "exact" as const, head: true };
      const [
        ordersRevenue,
        bookingsRevenue,
        ordersCount,
        bookingsCount,
        productsCount,
        profilesCount,
        roles,
        pendingApps,
        openTickets,
      ] = await Promise.all([
        supabase
          .from("orders")
          .select("total,status")
          .in("status", [
            "confirmed",
            "processing",
            "packed",
            "shipped",
            "out_for_delivery",
            "delivered",
          ]),
        supabase.from("bookings").select("amount_paid,status").neq("status", "cancelled"),
        supabase.from("orders").select("id", head),
        supabase.from("bookings").select("id", head),
        supabase.from("products").select("id", head),
        supabase.from("profiles").select("id", head),
        supabase.from("user_roles").select("role"),
        supabase
          .from("vendor_applications")
          .select("id", head)
          .in("status", ["submitted", "pending_review", "under_verification"]),
        supabase
          .from("support_tickets")
          .select("id", head)
          .not("status", "in", "(closed,resolved)"),
      ]);

      const r = roles.data ?? [];
      const ordersRev = (ordersRevenue.data ?? []).reduce((s, x) => s + Number(x.total ?? 0), 0);
      const bookingsRev = (bookingsRevenue.data ?? []).reduce(
        (s, x) => s + Number(x.amount_paid ?? 0),
        0,
      );

      return {
        customers: r.filter((x) => x.role === "customer").length,
        vendors: r.filter((x) => ["boutique", "artist", "seller"].includes(x.role)).length,
        boutiques: r.filter((x) => x.role === "boutique").length,
        artists: r.filter((x) => x.role === "artist").length,
        sellers: r.filter((x) => x.role === "seller").length,
        users: profilesCount.count ?? 0,
        orders: ordersCount.count ?? 0,
        bookings: bookingsCount.count ?? 0,
        products: productsCount.count ?? 0,
        sigRevenue: ordersRev + bookingsRev,
        pending: pendingApps.count ?? 0,
        openTickets: openTickets.count ?? 0,
      };
    },
    staleTime: 30_000,
  });

  const s = stats ?? {
    customers: 0,
    vendors: 0,
    boutiques: 0,
    artists: 0,
    sellers: 0,
    users: 0,
    orders: 0,
    bookings: 0,
    products: 0,
    sigRevenue: 0,
    pending: 0,
    openTickets: 0,
  };

  return (
    <div className="min-h-screen bg-ink text-foreground">
      {/* Header */}
      <header className="border-b border-gold/20 bg-ink/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-gold" />
            <div>
              <div className="text-[10px] tracking-luxe text-gold">MEYU GROUP</div>
              <div className="font-display text-lg leading-tight">Super Admin Console</div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs tracking-luxe">
            <Link to="/" className="text-muted-foreground hover:text-gold">
              Portal
            </Link>
            <Link to="/account" className="text-muted-foreground hover:text-gold">
              Account
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 py-10 space-y-12">
        {/* Group Overview */}
        <section>
          <div className="flex items-baseline justify-between mb-6">
            <div>
              <h1 className="font-display text-4xl text-gold-gradient">Group Overview</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Centralized command across every MEYU division.
              </p>
            </div>
            <div className="text-[10px] tracking-luxe text-gold">LEVEL 1 · SUPER ADMIN</div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            <KPI icon={<Building2 />} label="Active divisions" value="3" />
            <KPI icon={<Users />} label="Total customers" value={s.customers.toLocaleString()} />
            <KPI icon={<Store />} label="Total vendors" value={s.vendors.toLocaleString()} />
            <KPI
              icon={<IndianRupee />}
              label="Group revenue"
              value={`₹${Math.round(s.sigRevenue).toLocaleString()}`}
            />
            <KPI icon={<ShoppingCart />} label="Orders" value={s.orders.toLocaleString()} />
            <KPI icon={<CalendarCheck />} label="Bookings" value={s.bookings.toLocaleString()} />
            <KPI
              icon={<Inbox />}
              label="Pending approvals"
              value={s.pending.toLocaleString()}
              highlight={s.pending > 0}
            />
            <KPI icon={<LifeBuoy />} label="Open tickets" value={s.openTickets.toLocaleString()} />
            <KPI icon={<Activity />} label="Active users" value={s.users.toLocaleString()} />
          </div>
        </section>

        {/* Business divisions */}
        <section>
          <div className="text-xs tracking-luxe text-gold mb-4">BUSINESS DIVISIONS</div>
          <div className="grid lg:grid-cols-3 gap-5">
            <DivisionCard
              tone="gold"
              icon={<Sparkles className="h-5 w-5" />}
              name="MEYU Signature"
              tagline="Luxury fashion & beauty marketplace"
              metrics={[
                { label: "Revenue", value: `₹${Math.round(s.sigRevenue).toLocaleString()}` },
                { label: "Orders", value: s.orders.toLocaleString() },
                { label: "Customers", value: s.customers.toLocaleString() },
                { label: "Vendors", value: s.vendors.toLocaleString() },
              ]}
              status="LIVE"
              manageTo="/admin"
            />
            <DivisionCard
              tone="silver"
              icon={<Truck className="h-5 w-5" />}
              name="MEYU Transport"
              tagline="Logistics, fleet & mobility"
              metrics={[
                { label: "Revenue", value: "—" },
                { label: "Bookings", value: "—" },
                { label: "Drivers", value: "—" },
                { label: "Customers", value: "—" },
              ]}
              status="COMING SOON"
              manageTo="/group-admin/transport"
            />
            <DivisionCard
              tone="silver"
              icon={<Plane className="h-5 w-5" />}
              name="MEYU Holidays"
              tagline="Travel, tours & hospitality"
              metrics={[
                { label: "Revenue", value: "—" },
                { label: "Packages", value: "—" },
                { label: "Bookings", value: "—" },
                { label: "Customers", value: "—" },
              ]}
              status="COMING SOON"
              manageTo="/group-admin/holidays"
            />
          </div>
        </section>

        {/* Quick actions */}
        <section>
          <div className="text-xs tracking-luxe text-gold mb-4">CONTROL CENTER</div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            <QuickLink
              to="/group-admin/applications"
              icon={<Inbox className="h-4 w-4" />}
              label="Approval Center"
              sub={`${s.pending} pending`}
            />
            <QuickLink
              to="/admin/users"
              icon={<Users className="h-4 w-4" />}
              label="User Management"
              sub={`${s.users} accounts`}
            />
            <QuickLink
              to="/admin/payments"
              icon={<CreditCard className="h-4 w-4" />}
              label="Payments"
              sub="Razorpay · Stripe · UPI"
            />
            <QuickLink
              to="/admin/commissions"
              icon={<Percent className="h-4 w-4" />}
              label="Commissions"
              sub="Per-role rates"
            />
            <QuickLink
              to="/admin/reports"
              icon={<BarChart3 className="h-4 w-4" />}
              label="Analytics"
              sub="Group performance"
            />
            <QuickLink
              to="/admin/support"
              icon={<LifeBuoy className="h-4 w-4" />}
              label="Support"
              sub={`${s.openTickets} open`}
            />
            <QuickLink
              to="/admin/notifications"
              icon={<Bell className="h-4 w-4" />}
              label="Notifications"
              sub="Broadcasts"
            />
            <QuickLink
              to="/group-admin/audit"
              icon={<FileText className="h-4 w-4" />}
              label="Audit Logs"
              sub="Admin activity"
            />
            <QuickLink
              to="/admin/settings"
              icon={<Settings className="h-4 w-4" />}
              label="Platform Settings"
              sub="Group-wide config"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function KPI({
  icon,
  label,
  value,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  highlight?: boolean;
}) {
  return (
    <div className={`border p-5 ${highlight ? "border-gold/60 bg-gold/5" : "border-border/60"}`}>
      <div className="flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground">
        <span className="text-gold [&_svg]:h-3.5 [&_svg]:w-3.5">{icon}</span>
        {label}
      </div>
      <div className="mt-2 font-display text-2xl text-gold-gradient">{value}</div>
    </div>
  );
}

function DivisionCard({
  tone,
  icon,
  name,
  tagline,
  metrics,
  status,
  manageTo,
}: {
  tone: "gold" | "silver";
  icon: React.ReactNode;
  name: string;
  tagline: string;
  metrics: { label: string; value: string }[];
  status: "LIVE" | "COMING SOON";
  manageTo: string;
}) {
  const isLive = status === "LIVE";
  return (
    <div
      className={`border p-6 flex flex-col ${tone === "gold" ? "border-gold/40 bg-gold/5" : "border-border/60"}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`h-10 w-10 grid place-items-center border ${tone === "gold" ? "border-gold/60 text-gold" : "border-border text-muted-foreground"}`}
          >
            {icon}
          </div>
          <div>
            <div className="font-display text-xl">{name}</div>
            <div className="text-[11px] text-muted-foreground">{tagline}</div>
          </div>
        </div>
        <span
          className={`text-[9px] tracking-luxe px-2 py-1 border ${isLive ? "border-gold/60 text-gold" : "border-border text-muted-foreground"}`}
        >
          {status}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 my-5 flex-1">
        {metrics.map((m) => (
          <div key={m.label} className="border border-border/40 p-3">
            <div className="text-[10px] tracking-luxe text-muted-foreground">{m.label}</div>
            <div className="mt-1 font-display text-lg">{m.value}</div>
          </div>
        ))}
      </div>
      <Link
        to={manageTo}
        className={`flex items-center justify-between px-4 py-3 text-xs tracking-luxe transition ${
          isLive
            ? "bg-gold-gradient text-ink hover:opacity-90"
            : "border border-border/60 text-muted-foreground hover:border-gold/40"
        }`}
      >
        Manage Division <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

function QuickLink({
  to,
  icon,
  label,
  sub,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  sub: string;
}) {
  return (
    <Link
      to={to}
      className="border border-border/60 p-4 hover:border-gold/60 hover:bg-gold/5 transition group"
    >
      <div className="flex items-center gap-2 text-gold mb-2">
        {icon}
        <span className="text-xs tracking-luxe">{label}</span>
      </div>
      <div className="text-[11px] text-muted-foreground">{sub}</div>
      <div className="mt-2 text-[10px] tracking-luxe text-muted-foreground group-hover:text-gold flex items-center gap-1">
        Open <ArrowRight className="h-3 w-3" />
      </div>
    </Link>
  );
}
