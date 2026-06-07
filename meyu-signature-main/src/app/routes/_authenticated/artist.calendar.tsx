import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";
import { X } from "lucide-react";

export const Route = createFileRoute("/_authenticated/artist/calendar")({
  component: CalendarPage,
});

function CalendarPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [view, setView] = useState<"month" | "week">("month");
  const [cursor, setCursor] = useState(new Date());

  const { data: bookings = [] } = useQuery({
    queryKey: ["calendar-bookings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("bookings")
        .select("id,booking_date,booking_time,service_package,status")
        .eq("vendor_artist_id", user!.id);
      return data ?? [];
    },
  });

  const { data: blocked = [] } = useQuery({
    queryKey: ["artist-blocked", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("artist_availability")
        .select("*")
        .eq("artist_id", user!.id)
        .not("blocked_date", "is", null);
      return data ?? [];
    },
  });

  async function toggleBlock(date: string) {
    const existing = blocked.find((b) => b.blocked_date === date);
    if (existing) {
      await supabase.from("artist_availability").delete().eq("id", existing.id);
    } else {
      await supabase
        .from("artist_availability")
        .insert({ artist_id: user!.id, blocked_date: date });
    }
    toast.success("Updated");
    qc.invalidateQueries({ queryKey: ["artist-blocked"] });
  }

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const first = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();
  const startDay = first.getDay();

  const cells = [
    ...Array(startDay).fill(null),
    ...Array.from({ length: days }, (_, i) => new Date(year, month, i + 1)),
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="font-display text-3xl text-gold-gradient">Calendar</h1>
        <div className="flex gap-2">
          {(["month", "week"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`text-[10px] tracking-luxe px-3 py-1 border capitalize ${view === v ? "bg-gold/10 text-gold border-gold" : "border-border/60"}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={() => setCursor(new Date(year, month - 1, 1))}
          className="text-xs tracking-luxe text-muted-foreground hover:text-gold"
        >
          ← Prev
        </button>
        <div className="font-display text-xl text-gold">
          {cursor.toLocaleString("default", { month: "long", year: "numeric" })}
        </div>
        <button
          onClick={() => setCursor(new Date(year, month + 1, 1))}
          className="text-xs tracking-luxe text-muted-foreground hover:text-gold"
        >
          Next →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-[10px] tracking-luxe text-muted-foreground">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="p-2 text-center">
            {d}
          </div>
        ))}
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const iso = d.toISOString().slice(0, 10);
          const dayBookings = bookings.filter((b) => b.booking_date === iso);
          const isBlocked = blocked.some((b) => b.blocked_date === iso);
          return (
            <button
              key={i}
              onClick={() => toggleBlock(iso)}
              className={`min-h-[80px] border p-1 text-left transition ${isBlocked ? "bg-destructive/10 border-destructive/40" : "border-border/60 hover:border-gold"}`}
            >
              <div className="text-xs text-foreground">{d.getDate()}</div>
              {isBlocked && (
                <div className="text-[9px] text-destructive flex items-center gap-1 mt-1">
                  <X className="h-3 w-3" /> Blocked
                </div>
              )}
              {dayBookings.map((b) => (
                <div key={b.id} className="text-[9px] text-gold truncate mt-1">
                  {b.booking_time ?? ""} {b.service_package}
                </div>
              ))}
            </button>
          );
        })}
      </div>

      <div className="text-[10px] tracking-luxe text-muted-foreground">
        Click any day to toggle availability.
      </div>
    </div>
  );
}
