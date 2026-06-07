import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { IndianRupee } from "lucide-react";

export const Route = createFileRoute("/_authenticated/artist/earnings")({
  component: Earnings,
});

function Earnings() {
  const { user } = useAuth();
  const { data } = useQuery({
    queryKey: ["artist-earnings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data: bookings = [] } = await supabase
        .from("bookings")
        .select("amount_paid,booking_date,status")
        .eq("vendor_artist_id", user!.id);
      const today = new Date().toISOString().slice(0, 10);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const monthStart = new Date();
      monthStart.setDate(1);
      const yearStart = new Date(new Date().getFullYear(), 0, 1);
      const completed = (bookings ?? []).filter((b) => b.status === "completed");
      const pending = (bookings ?? []).filter((b) =>
        ["confirmed", "in_progress"].includes(b.status),
      );
      return {
        today: completed
          .filter((b) => b.booking_date === today)
          .reduce((s, b) => s + Number(b.amount_paid), 0),
        week: completed
          .filter((b) => new Date(b.booking_date) >= weekAgo)
          .reduce((s, b) => s + Number(b.amount_paid), 0),
        month: completed
          .filter((b) => new Date(b.booking_date) >= monthStart)
          .reduce((s, b) => s + Number(b.amount_paid), 0),
        year: completed
          .filter((b) => new Date(b.booking_date) >= yearStart)
          .reduce((s, b) => s + Number(b.amount_paid), 0),
        total: completed.reduce((s, b) => s + Number(b.amount_paid), 0),
        pending: pending.reduce((s, b) => s + Number(b.amount_paid), 0),
        history: completed
          .sort((a, b) => b.booking_date.localeCompare(a.booking_date))
          .slice(0, 20),
      };
    },
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Earnings</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card label="Today" v={data?.today ?? 0} />
        <Card label="This week" v={data?.week ?? 0} />
        <Card label="This month" v={data?.month ?? 0} />
        <Card label="This year" v={data?.year ?? 0} />
        <Card label="Total earnings" v={data?.total ?? 0} highlight />
        <Card label="Pending payments" v={data?.pending ?? 0} />
        <Card label="Available balance" v={data?.total ?? 0} highlight />
      </div>

      <div className="border border-border/60 p-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="text-[10px] tracking-luxe text-muted-foreground">Withdraw funds</div>
          <div className="font-display text-xl text-gold mt-1">
            ₹{(data?.total ?? 0).toLocaleString()} available
          </div>
        </div>
        <button
          onClick={() => toast.success("Withdrawal request submitted")}
          className="bg-gold-gradient text-background text-xs tracking-luxe px-6 py-2"
        >
          Request Withdrawal
        </button>
      </div>

      <div className="border border-border/60 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gold/5 text-[10px] tracking-luxe text-muted-foreground">
            <tr>
              <th className="text-left p-3">Date</th>
              <th className="text-right p-3">Amount</th>
              <th className="text-right p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {(data?.history ?? []).map((h, i) => (
              <tr key={i} className="border-t border-border/40">
                <td className="p-3">{h.booking_date}</td>
                <td className="p-3 text-right text-gold">
                  ₹{Number(h.amount_paid).toLocaleString()}
                </td>
                <td className="p-3 text-right text-emerald-400 text-[10px] tracking-luxe">
                  Settled
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Card({ label, v, highlight }: { label: string; v: number; highlight?: boolean }) {
  return (
    <div className={`border p-5 ${highlight ? "border-gold bg-gold/5" : "border-border/60"}`}>
      <div className="flex items-center justify-between">
        <IndianRupee className="h-4 w-4 text-gold" />
        <div className={`font-display text-2xl ${highlight ? "text-gold-gradient" : ""}`}>
          ₹{v.toLocaleString()}
        </div>
      </div>
      <div className="mt-2 text-[10px] tracking-luxe text-muted-foreground">{label}</div>
    </div>
  );
}
