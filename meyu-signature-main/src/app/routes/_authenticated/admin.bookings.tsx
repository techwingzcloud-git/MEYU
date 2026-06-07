import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/bookings")({
  component: AdminBookings,
});

function AdminBookings() {
  const qc = useQueryClient();
  const { data: rows = [] } = useQuery({
    queryKey: ["admin-bookings"],
    queryFn: async () => {
      const { data } = await supabase
        .from("bookings")
        .select(
          "id,booking_number,service_package,booking_date,status,amount_paid,user_id,vendor_artist_id",
        )
        .order("created_at", { ascending: false })
        .limit(500);
      return data ?? [];
    },
  });

  async function cancel(id: string) {
    if (!confirm("Cancel booking?")) return;
    const { error } = await supabase.from("bookings").update({ status: "cancelled" }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Cancelled");
    qc.invalidateQueries({ queryKey: ["admin-bookings"] });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Bookings</h1>
      <div className="border border-border/60 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[10px] tracking-luxe text-muted-foreground">
            <tr className="border-b border-border/60">
              <th className="text-left px-4 py-3">Booking</th>
              <th className="text-left px-4 py-3">Service</th>
              <th className="text-left px-4 py-3">Event date</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-right px-4 py-3">Total</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((b) => (
              <tr key={b.id} className="border-b border-border/30">
                <td className="px-4 py-3 font-mono text-xs">{b.booking_number}</td>
                <td className="px-4 py-3">{b.service_package}</td>
                <td className="px-4 py-3 text-xs">
                  {b.booking_date ? new Date(b.booking_date).toLocaleDateString() : "—"}
                </td>
                <td className="px-4 py-3 text-[10px] tracking-luxe text-gold uppercase">
                  {b.status}
                </td>
                <td className="px-4 py-3 text-right">₹{Number(b.amount_paid).toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-xs">
                  {b.status !== "cancelled" && (
                    <button onClick={() => cancel(b.id)} className="text-destructive">
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground text-sm">
                  No bookings.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
