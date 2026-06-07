import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/artist/bookings")({
  component: Bookings,
});

const STATUSES = [
  "all",
  "pending",
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
  "rejected",
] as const;

function Bookings() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [filter, setFilter] = useState<(typeof STATUSES)[number]>("all");

  const { data: bookings = [] } = useQuery({
    queryKey: ["artist-bookings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("bookings")
        .select("*")
        .eq("vendor_artist_id", user!.id)
        .order("booking_date", { ascending: false });
      return data ?? [];
    },
  });

  async function update(
    id: string,
    status: (typeof STATUSES)[number],
    extra: Record<string, unknown> = {},
  ) {
    const { error } = await supabase
      .from("bookings")
      .update({
        status: status as
          | "pending"
          | "confirmed"
          | "in_progress"
          | "completed"
          | "cancelled"
          | "rejected",
        ...extra,
      })
      .eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Booking ${status}`);
    qc.invalidateQueries({ queryKey: ["artist-bookings"] });
  }

  async function reschedule(id: string) {
    const d = prompt("New date (YYYY-MM-DD)");
    if (!d) return;
    await update(id, "confirmed", { booking_date: d });
  }

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Bookings</h1>
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`text-[10px] tracking-luxe capitalize px-3 py-1 border ${filter === s ? "bg-gold/10 text-gold border-gold" : "border-border/60 text-muted-foreground"}`}
          >
            {s.replace("_", " ")}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-sm text-muted-foreground border border-border/40 p-12 text-center">
          No bookings.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => (
            <div
              key={b.id}
              className="border border-border/60 p-4 grid md:grid-cols-[1fr_auto] gap-4"
            >
              <div>
                <div className="text-[10px] tracking-luxe text-gold">#{b.booking_number}</div>
                <div className="font-display text-lg mt-1">{b.service_package}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {b.booking_date} {b.booking_time ?? ""} · {b.event_location ?? "—"}
                </div>
                <div className="text-xs mt-2">
                  ₹{Number(b.amount_paid).toLocaleString()} · Contact: {b.contact ?? "—"}
                </div>
              </div>
              <div className="flex flex-col gap-2 items-end">
                <span className="text-[10px] tracking-luxe capitalize px-2 py-1 border border-gold/40 text-gold">
                  {b.status.replace("_", " ")}
                </span>
                <div className="flex flex-wrap gap-1 justify-end">
                  {b.status === "pending" && (
                    <>
                      <Btn onClick={() => update(b.id, "confirmed")}>Accept</Btn>
                      <Btn onClick={() => update(b.id, "rejected")}>Reject</Btn>
                    </>
                  )}
                  {b.status === "confirmed" && (
                    <Btn onClick={() => update(b.id, "in_progress")}>Start</Btn>
                  )}
                  {b.status === "in_progress" && (
                    <Btn onClick={() => update(b.id, "completed")}>Complete</Btn>
                  )}
                  {["pending", "confirmed"].includes(b.status) && (
                    <Btn onClick={() => reschedule(b.id)}>Reschedule</Btn>
                  )}
                  {b.contact && (
                    <a
                      href={`tel:${b.contact}`}
                      className="text-[10px] tracking-luxe border border-border/60 px-2 py-1 hover:border-gold"
                    >
                      Contact
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Btn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="text-[10px] tracking-luxe border border-border/60 px-2 py-1 hover:border-gold"
    >
      {children}
    </button>
  );
}
