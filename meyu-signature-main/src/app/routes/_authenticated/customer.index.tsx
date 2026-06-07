import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  ShoppingBag,
  Scissors,
  Sparkles,
  Store,
  Package,
  User as UserIcon,
  Heart,
  Calendar,
  Bell,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/customer/")({
  component: OverviewPage,
});

function OverviewPage() {
  const { user } = useAuth();

  const { data: profile } = useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle();
      return data;
    },
  });

  const { data: stats } = useQuery({
    queryKey: ["customer-stats", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [orders, wishlist, bookings, notifs] = await Promise.all([
        supabase.from("orders").select("id,status", { count: "exact" }).eq("user_id", user!.id),
        supabase
          .from("wishlist")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user!.id),
        supabase
          .from("bookings")
          .select("id,status,booking_date")
          .eq("user_id", user!.id)
          .gte("booking_date", new Date().toISOString().slice(0, 10)),
        supabase
          .from("notifications")
          .select("*")
          .eq("user_id", user!.id)
          .order("created_at", { ascending: false })
          .limit(5),
      ]);
      const all = orders.data ?? [];
      return {
        totalOrders: all.length,
        activeOrders: all.filter((o) => !["delivered", "cancelled", "returned"].includes(o.status))
          .length,
        completedOrders: all.filter((o) => o.status === "delivered").length,
        wishlistCount: wishlist.count ?? 0,
        upcomingBookings: (bookings.data ?? []).filter((b) => b.status !== "cancelled").length,
        notifications: notifs.data ?? [],
      };
    },
  });

  const completion = profileCompletion(profile);

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs tracking-luxe text-gold">Welcome back</div>
        <h1 className="mt-2 font-display text-3xl md:text-4xl text-gold-gradient">
          {profile?.full_name || user?.email}
        </h1>
      </div>

      <div className="border border-border/60 p-5">
        <div className="flex items-center justify-between text-xs tracking-luxe">
          <span className="text-muted-foreground">Profile completion</span>
          <span className="text-gold">{completion}%</span>
        </div>
        <div className="mt-3 h-1.5 bg-border/40">
          <div
            className="h-full bg-gold-gradient transition-all"
            style={{ width: `${completion}%` }}
          />
        </div>
        {completion < 100 && (
          <Link
            to="/customer/profile"
            className="mt-3 inline-block text-[10px] tracking-luxe text-gold"
          >
            Complete profile →
          </Link>
        )}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Stat icon={Package} label="Total orders" value={stats?.totalOrders ?? 0} />
        <Stat icon={Package} label="Active orders" value={stats?.activeOrders ?? 0} />
        <Stat icon={Package} label="Completed" value={stats?.completedOrders ?? 0} />
        <Stat icon={Heart} label="Wishlist" value={stats?.wishlistCount ?? 0} />
        <Stat icon={Calendar} label="Upcoming bookings" value={stats?.upcomingBookings ?? 0} />
        <Stat icon={Bell} label="Notifications" value={stats?.notifications.length ?? 0} />
      </div>

      <div>
        <div className="text-xs tracking-luxe text-muted-foreground mb-3">Quick actions</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <QA to="/" icon={ShoppingBag} label="Shop now" />
          <QA to="/boutiques" icon={Scissors} label="Browse boutiques" />
          <QA to="/artists" icon={Sparkles} label="Makeup artists" />
          <QA to="/boutiques" icon={Store} label="Store sellers" />
          <QA to="/customer/orders" icon={Package} label="View orders" />
          <QA to="/customer/profile" icon={UserIcon} label="Manage profile" />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs tracking-luxe text-muted-foreground">Recent notifications</div>
          <Link to="/customer/notifications" className="text-[10px] tracking-luxe text-gold">
            View all →
          </Link>
        </div>
        <div className="border border-border/60 divide-y divide-border/60">
          {(stats?.notifications ?? []).length === 0 ? (
            <div className="p-5 text-sm text-muted-foreground">No notifications yet.</div>
          ) : (
            stats!.notifications.map((n) => (
              <div key={n.id} className="p-4 flex items-start gap-3">
                <Bell className="h-4 w-4 text-gold mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm">{n.title}</div>
                  {n.body && <div className="text-xs text-muted-foreground mt-0.5">{n.body}</div>}
                </div>
                {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Bell;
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

function QA({ to, icon: Icon, label }: { to: string; icon: typeof Bell; label: string }) {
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

function profileCompletion(p: Record<string, unknown> | null | undefined) {
  if (!p) return 0;
  const fields = ["full_name", "email", "phone", "avatar_url", "date_of_birth", "gender"];
  const filled = fields.filter((f) => p[f]).length;
  return Math.round((filled / fields.length) * 100);
}
