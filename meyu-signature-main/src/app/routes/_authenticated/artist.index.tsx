import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import {
  CalendarDays,
  IndianRupee,
  Users,
  Package,
  Plus,
  Image as ImageIcon,
  Calendar,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/artist/")({
  component: ArtistDashboard,
});

function ArtistDashboard() {
  const { user } = useAuth();
  const { data } = useQuery({
    queryKey: ["artist-overview", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [bookings, pkgs] = await Promise.all([
        supabase
          .from("bookings")
          .select("id,status,amount_paid,booking_date,user_id")
          .eq("vendor_artist_id", user!.id),
        supabase.from("service_packages").select("id,status").eq("artist_id", user!.id),
      ]);
      const b = bookings.data ?? [];
      const today = new Date().toISOString().slice(0, 10);
      const monthStart = new Date();
      monthStart.setDate(1);
      const completed = b.filter((x) => x.status === "completed");
      return {
        total: b.length,
        today: b.filter((x) => x.booking_date === today).length,
        upcoming: b.filter(
          (x) =>
            x.booking_date >= today && ["pending", "confirmed", "in_progress"].includes(x.status),
        ).length,
        completed: completed.length,
        pending: b.filter((x) => x.status === "pending").length,
        customers: new Set(b.map((x) => x.user_id)).size,
        totalEarnings: completed.reduce((s, x) => s + Number(x.amount_paid), 0),
        monthEarnings: completed
          .filter((x) => new Date(x.booking_date) >= monthStart)
          .reduce((s, x) => s + Number(x.amount_paid), 0),
        services: (pkgs.data ?? []).length,
      };
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs tracking-luxe text-gold">Artist Studio</div>
        <h1 className="mt-2 font-display text-3xl md:text-4xl text-gold-gradient">
          Dashboard overview
        </h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Stat icon={CalendarDays} label="Total bookings" value={data?.total ?? 0} />
        <Stat icon={CalendarDays} label="Today's bookings" value={data?.today ?? 0} />
        <Stat icon={CalendarDays} label="Upcoming" value={data?.upcoming ?? 0} />
        <Stat icon={CalendarDays} label="Completed" value={data?.completed ?? 0} />
        <Stat icon={CalendarDays} label="Pending requests" value={data?.pending ?? 0} />
        <Stat icon={Users} label="Total customers" value={data?.customers ?? 0} />
        <Stat
          icon={IndianRupee}
          label="Monthly earnings"
          value={`₹${(data?.monthEarnings ?? 0).toLocaleString()}`}
        />
        <Stat
          icon={IndianRupee}
          label="Total earnings"
          value={`₹${(data?.totalEarnings ?? 0).toLocaleString()}`}
        />
        <Stat icon={Package} label="Active services" value={data?.services ?? 0} />
      </div>

      <div>
        <div className="text-xs tracking-luxe text-muted-foreground mb-3">Quick actions</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <QA to="/artist/services" icon={Plus} label="Add service" />
          <QA to="/artist/portfolio" icon={ImageIcon} label="Upload portfolio" />
          <QA to="/artist/bookings" icon={CalendarDays} label="View bookings" />
          <QA to="/artist/calendar" icon={Calendar} label="Manage calendar" />
        </div>
      </div>

      <div className="border border-border/60 p-6">
        <div className="text-xs tracking-luxe text-muted-foreground mb-4">Revenue overview</div>
        <Bars total={data?.totalEarnings ?? 0} month={data?.monthEarnings ?? 0} />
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
function Bars({ total, month }: { total: number; month: number }) {
  const max = Math.max(total, month, 1);
  return (
    <div className="space-y-4">
      {[
        ["All-time", total],
        ["This month", month],
      ].map(([l, v]) => (
        <div key={String(l)}>
          <div className="flex justify-between text-[10px] tracking-luxe text-muted-foreground mb-1">
            <span>{l}</span>
            <span className="text-gold">₹{Number(v).toLocaleString()}</span>
          </div>
          <div className="h-2 bg-border/30">
            <div
              className="h-full bg-gold-gradient"
              style={{ width: `${(Number(v) / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
