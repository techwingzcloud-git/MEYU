import { createFileRoute, Outlet, redirect, Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import {
  ShieldCheck,
  LayoutDashboard,
  Inbox,
  Users,
  Store,
  Sparkles,
  ShoppingBag,
  Package,
  Tag,
  ShoppingCart,
  CalendarCheck,
  CreditCard,
  Percent,
  BarChart3,
  Image as ImageIcon,
  BadgePercent,
  Bell,
  LifeBuoy,
  Settings,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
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
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <div className="container-luxe py-10">
      <div className="flex items-center gap-3 mb-8">
        <ShieldCheck className="h-5 w-5 text-gold" />
        <div className="text-xs tracking-luxe text-gold">Super Admin</div>
      </div>
      <div className="grid lg:grid-cols-[240px_1fr] gap-10">
        <aside className="space-y-1 text-sm lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          <NavLink
            to="/admin"
            icon={<LayoutDashboard className="h-4 w-4" />}
            label="Overview"
            exact
          />
          <NavLink
            to="/admin/applications"
            icon={<Inbox className="h-4 w-4" />}
            label="KYC verification"
          />
          <NavLink to="/admin/users" icon={<Users className="h-4 w-4" />} label="Users" />
          <NavLink to="/admin/customers" icon={<Users className="h-4 w-4" />} label="Customers" />
          <NavLink
            to="/admin/vendors/boutique"
            icon={<Store className="h-4 w-4" />}
            label="Boutiques"
          />
          <NavLink
            to="/admin/vendors/artist"
            icon={<Sparkles className="h-4 w-4" />}
            label="Makeup artists"
          />
          <NavLink
            to="/admin/vendors/seller"
            icon={<ShoppingBag className="h-4 w-4" />}
            label="Store sellers"
          />
          <NavLink to="/admin/products" icon={<Package className="h-4 w-4" />} label="Products" />
          <NavLink to="/admin/categories" icon={<Tag className="h-4 w-4" />} label="Categories" />
          <NavLink to="/admin/orders" icon={<ShoppingCart className="h-4 w-4" />} label="Orders" />
          <NavLink
            to="/admin/bookings"
            icon={<CalendarCheck className="h-4 w-4" />}
            label="Bookings"
          />
          <NavLink
            to="/admin/payments"
            icon={<CreditCard className="h-4 w-4" />}
            label="Payments"
          />
          <NavLink
            to="/admin/commissions"
            icon={<Percent className="h-4 w-4" />}
            label="Commissions"
          />
          <NavLink to="/admin/reports" icon={<BarChart3 className="h-4 w-4" />} label="Reports" />
          <NavLink to="/admin/banners" icon={<ImageIcon className="h-4 w-4" />} label="Banners" />
          <NavLink to="/admin/offers" icon={<BadgePercent className="h-4 w-4" />} label="Offers" />
          <NavLink
            to="/admin/notifications"
            icon={<Bell className="h-4 w-4" />}
            label="Notifications"
          />
          <NavLink to="/admin/support" icon={<LifeBuoy className="h-4 w-4" />} label="Support" />
          <NavLink to="/admin/settings" icon={<Settings className="h-4 w-4" />} label="Settings" />
        </aside>
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function NavLink({
  to,
  icon,
  label,
  exact,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  exact?: boolean;
}) {
  return (
    <Link
      to={to}
      activeOptions={{ exact }}
      activeProps={{ className: "border-l-2 border-gold text-gold bg-gold/5" }}
      className="flex items-center gap-3 px-4 py-2.5 border-l-2 border-transparent text-muted-foreground hover:text-gold hover:border-gold/40 transition"
    >
      {icon}
      <span className="text-xs tracking-luxe">{label}</span>
    </Link>
  );
}
