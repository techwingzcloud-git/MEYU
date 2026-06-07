import { createFileRoute, Link, Outlet, redirect, useRouterState } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import {
  LayoutDashboard,
  Store,
  Package,
  Boxes,
  ShoppingCart,
  Users,
  IndianRupee,
  BarChart3,
  Megaphone,
  Star,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/boutique")({
  beforeLoad: async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) throw redirect({ to: "/auth" });
    const { data: app } = await supabase
      .from("vendor_applications")
      .select("status")
      .eq("user_id", u.user.id)
      .eq("role", "boutique")
      .maybeSingle();
    if (!app) throw redirect({ to: "/apply/$role", params: { role: "boutique" } });
    if (app.status !== "approved") throw redirect({ to: "/pending" });
  },
  component: BoutiqueLayout,
});

type NavItem = { to: string; label: string; icon: typeof Store; exact?: boolean };
const NAV: NavItem[] = [
  { to: "/boutique", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/boutique/profile", label: "Profile", icon: Store },
  { to: "/boutique/products", label: "Products", icon: Package },
  { to: "/boutique/inventory", label: "Inventory", icon: Boxes },
  { to: "/boutique/orders", label: "Orders", icon: ShoppingCart },
  { to: "/boutique/customers", label: "Customers", icon: Users },
  { to: "/boutique/earnings", label: "Earnings", icon: IndianRupee },
  { to: "/boutique/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/boutique/promotions", label: "Promotions", icon: Megaphone },
  { to: "/boutique/reviews", label: "Reviews", icon: Star },
  { to: "/boutique/notifications", label: "Notifications", icon: Bell },
  { to: "/boutique/settings", label: "Settings", icon: Settings },
];

function BoutiqueLayout() {
  const { signOut, user } = useAuth();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <div className="container-luxe py-10 md:py-14">
      <div className="md:hidden mb-4 flex items-center justify-between">
        <div className="text-xs tracking-luxe text-gold">Boutique Studio</div>
        <button onClick={() => setOpen(!open)} className="text-gold">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className="grid md:grid-cols-[240px_1fr] gap-8">
        <aside className={`${open ? "block" : "hidden"} md:block`}>
          <div className="border border-border/60 p-4 sticky top-24">
            <div className="text-[10px] tracking-luxe text-muted-foreground mb-3 px-2">
              {user?.email}
            </div>
            <nav className="flex flex-col gap-1">
              {NAV.map((n) => {
                const active = n.exact ? path === n.to : path.startsWith(n.to);
                const Icon = n.icon;
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2 text-xs tracking-luxe transition ${
                      active
                        ? "bg-gold/10 text-gold border-l-2 border-gold"
                        : "text-foreground/70 hover:text-gold hover:bg-gold/5 border-l-2 border-transparent"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {n.label}
                  </Link>
                );
              })}
              <button
                onClick={signOut}
                className="mt-2 flex items-center gap-3 px-3 py-2 text-xs tracking-luxe text-muted-foreground hover:text-destructive transition"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </nav>
          </div>
        </aside>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
