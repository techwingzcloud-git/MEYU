import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";
import { Check, X, IndianRupee } from "lucide-react";

export const Route = createFileRoute("/_authenticated/seller/returns")({
  component: ReturnsPage,
});

type ReturnRow = {
  id: string;
  order_id: string;
  user_id: string;
  reason: string;
  status: string;
  refund_amount: number | null;
  inspection_notes: string | null;
  created_at: string;
  resolved_at: string | null;
  orders: { order_number: string; total: number } | null;
};

function ReturnsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [filter, setFilter] = useState<string>("all");

  const { data: returns = [] } = useQuery({
    queryKey: ["seller-returns", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("return_requests")
        .select("*, orders:order_id(order_number,total)")
        .eq("vendor_id", user!.id)
        .order("created_at", { ascending: false });
      return (data ?? []) as unknown as ReturnRow[];
    },
  });

  const filtered = filter === "all" ? returns : returns.filter((r) => r.status === filter);

  async function update(
    r: ReturnRow,
    patch: { status?: string; refund_amount?: number | null; inspection_notes?: string | null },
  ) {
    const { error } = await supabase
      .from("return_requests")
      .update({
        ...patch,
        resolved_at: patch.status && patch.status !== "requested" ? new Date().toISOString() : null,
      })
      .eq("id", r.id);
    if (error) return toast.error(error.message);
    toast.success("Updated");
    qc.invalidateQueries({ queryKey: ["seller-returns"] });
  }

  async function refund(r: ReturnRow) {
    const amount = Number(
      prompt("Refund amount (₹):", String(r.refund_amount ?? r.orders?.total ?? 0)),
    );
    if (!amount || isNaN(amount)) return;
    await update(r, { status: "refunded", refund_amount: amount });
    await supabase.from("orders").update({ status: "returned" }).eq("id", r.order_id);
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs tracking-luxe text-gold">Store</div>
        <h1 className="mt-2 font-display text-3xl text-gold-gradient">Returns &amp; refunds</h1>
      </div>

      <div className="flex gap-2 flex-wrap text-xs tracking-luxe">
        {["all", "requested", "approved", "rejected", "refunded"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-border/60 p-12 text-center text-sm text-muted-foreground">
          No return requests.
        </div>
      ) : (
        <div className="border border-border/60 divide-y divide-border/60">
          {filtered.map((r) => (
            <div key={r.id} className="p-4 space-y-2">
              <div className="flex justify-between flex-wrap gap-2">
                <div>
                  <div className="font-display text-base">
                    {r.orders?.order_number ?? "—"} ·{" "}
                    <span className="text-gold uppercase text-xs tracking-luxe">{r.status}</span>
                  </div>
                  <div className="text-[10px] tracking-luxe text-muted-foreground">
                    {new Date(r.created_at).toLocaleDateString()}
                    {r.refund_amount
                      ? ` · Refund ₹${Number(r.refund_amount).toLocaleString()}`
                      : ""}
                  </div>
                </div>
                {r.status === "requested" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => update(r, { status: "approved" })}
                      className="text-xs tracking-luxe border border-gold/60 text-gold px-3 py-1.5 flex items-center gap-1"
                    >
                      <Check className="h-3 w-3" /> Approve
                    </button>
                    <button
                      onClick={() => update(r, { status: "rejected" })}
                      className="text-xs tracking-luxe border border-border/60 text-muted-foreground px-3 py-1.5 flex items-center gap-1"
                    >
                      <X className="h-3 w-3" /> Reject
                    </button>
                  </div>
                )}
                {r.status === "approved" && (
                  <button
                    onClick={() => refund(r)}
                    className="text-xs tracking-luxe bg-gold-gradient text-ink px-3 py-1.5 flex items-center gap-1"
                  >
                    <IndianRupee className="h-3 w-3" /> Issue refund
                  </button>
                )}
              </div>
              <div className="text-sm">{r.reason}</div>
              <textarea
                placeholder="Inspection notes"
                defaultValue={r.inspection_notes ?? ""}
                onBlur={(e) =>
                  e.target.value !== (r.inspection_notes ?? "") &&
                  update(r, { inspection_notes: e.target.value })
                }
                className="w-full bg-background border border-border/60 px-2 py-1.5 text-xs"
                rows={2}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
