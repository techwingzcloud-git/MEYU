import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import {
  LayoutDashboard,
  User,
  Package,
  Truck,
  Heart,
  Calendar,
  MapPin,
  Star,
  Bell,
  Wallet,
  Shield,
  LifeBuoy,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/customer")({
  component: CustomerLayout,
});

type NavItem = { to: string; label: string; icon: typeof User; exact?: boolean };
const NAV: NavItem[] = [
  { to: "/customer", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/customer/profile", label: "My Profile", icon: User },
  { to: "/customer/orders", label: "My Orders", icon: Package },
  { to: "/customer/tracking", label: "Order Tracking", icon: Truck },
  { to: "/customer/wishlist", label: "Wishlist", icon: Heart },
  { to: "/customer/bookings", label: "Bookings", icon: Calendar },
  { to: "/customer/addresses", label: "Addresses", icon: MapPin },
  { to: "/customer/reviews", label: "Reviews", icon: Star },
  { to: "/customer/notifications", label: "Notifications", icon: Bell },
  { to: "/customer/wallet", label: "Wallet", icon: Wallet },
  { to: "/customer/security", label: "Security", icon: Shield },
  { to: "/customer/support", label: "Support", icon: LifeBuoy },
];

function CustomerLayout() {
  const { signOut, user } = useAuth();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <div className="container-luxe py-10 md:py-14">
      <div className="md:hidden mb-4 flex items-center justify-between">
        <div className="text-xs tracking-luxe text-gold">Customer Studio</div>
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
