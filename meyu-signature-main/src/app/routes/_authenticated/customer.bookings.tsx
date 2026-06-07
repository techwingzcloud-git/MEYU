import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Calendar, Phone, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/customer/bookings")({
  component: BookingsPage,
});

const STATUS_COLOR: Record<string, string> = {
  pending: "text-muted-foreground border-border/60",
  confirmed: "text-gold border-gold/40",
  completed: "text-emerald-400 border-emerald-400/40",
  cancelled: "text-destructive border-destructive/40",
};

function BookingsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const { data: bookings = [] } = useQuery({
    queryKey: ["bookings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("bookings")
        .select("*")
        .eq("user_id", user!.id)
        .order("booking_date", { ascending: false });
      return data ?? [];
    },
  });

  const cancel = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("bookings")
        .update({ status: "cancelled" })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Booking cancelled");
      qc.invalidateQueries({ queryKey: ["bookings"] });
    },
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Makeup Artist Bookings</h1>

      {bookings.length === 0 ? (
        <div className="border border-border/60 p-10 text-center">
          <Calendar className="h-8 w-8 text-gold mx-auto" />
          <p className="mt-3 text-sm text-muted-foreground">No bookings yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="border border-border/60 p-5">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div>
                  <div className="text-[10px] tracking-luxe text-muted-foreground">
                    {b.booking_number}
                  </div>
                  <div className="font-display text-xl mt-1">{b.artist_name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{b.service_package}</div>
                  <div className="text-xs mt-2">
                    {new Date(b.booking_date).toLocaleDateString()}{" "}
                    {b.booking_time && `· ${b.booking_time}`}
                  </div>
                  <div className="text-sm font-display mt-1">
                    ₹{Number(b.amount_paid).toLocaleString("en-IN")}
                  </div>
                </div>
                <span
                  className={`text-[10px] tracking-luxe border px-2 py-1 ${STATUS_COLOR[b.status]}`}
                >
                  {b.status}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-[10px] tracking-luxe">
                {b.contact && (
                  <a
                    href={`tel:${b.contact}`}
                    className="border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1"
                  >
                    <Phone className="h-3 w-3" /> Contact artist
                  </a>
                )}
                {["pending", "confirmed"].includes(b.status) && (
                  <>
                    <button className="border border-border/60 px-3 py-1.5 hover:border-gold">
                      Reschedule
                    </button>
                    <button
                      onClick={() => confirm("Cancel booking?") && cancel.mutate(b.id)}
                      className="border border-destructive/40 text-destructive px-3 py-1.5 hover:bg-destructive/10 inline-flex items-center gap-1"
                    >
                      <X className="h-3 w-3" /> Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
