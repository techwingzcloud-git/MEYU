import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";
import { Truck, Printer } from "lucide-react";

export const Route = createFileRoute("/_authenticated/seller/shipping")({
  component: ShippingPage,
});

const COURIERS = [
  "Delhivery",
  "Bluedart",
  "DTDC",
  "Ecom Express",
  "India Post",
  "Shiprocket",
  "Other",
];

function ShippingPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = useState<string | null>(null);

  const { data: orders = [] } = useQuery({
    queryKey: ["seller-shipping", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select(
          "id,order_number,status,tracking_id,courier_partner,expected_delivery,shipping_address,total,placed_at",
        )
        .eq("vendor_id", user!.id)
        .in("status", [
          "accepted",
          "processing",
          "packed",
          "shipped",
          "out_for_delivery",
          "delivered",
        ])
        .order("placed_at", { ascending: false });
      return data ?? [];
    },
  });

  async function saveTracking(
    id: string,
    payload: {
      tracking_id: string;
      courier_partner: string;
      expected_delivery: string;
      status?: string;
    },
  ) {
    const { error } = await supabase
      .from("orders")
      .update({
        tracking_id: payload.tracking_id || null,
        courier_partner: payload.courier_partner || null,
        expected_delivery: payload.expected_delivery || null,
        ...(payload.status ? { status: payload.status as "shipped" } : {}),
      })
      .eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Shipping updated.");
    setEditing(null);
    qc.invalidateQueries({ queryKey: ["seller-shipping"] });
  }

  function printLabel(o: (typeof orders)[number]) {
    const w = window.open("", "_blank");
    if (!w) return;
    const addr = (o.shipping_address as Record<string, string> | null) ?? {};
    w.document.write(`<pre style="font-family:monospace;padding:24px;">
SHIPPING LABEL
──────────────
Order: ${o.order_number}
Courier: ${o.courier_partner ?? "—"}
Tracking: ${o.tracking_id ?? "—"}
Expected: ${o.expected_delivery ?? "—"}

Deliver to:
${addr.full_name ?? ""}
${addr.address_line1 ?? ""}
${addr.address_line2 ?? ""}
${addr.city ?? ""}, ${addr.state ?? ""} - ${addr.pincode ?? ""}
Phone: ${addr.phone ?? ""}
</pre>`);
    w.print();
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs tracking-luxe text-gold">Store</div>
        <h1 className="mt-2 font-display text-3xl text-gold-gradient">Shipping</h1>
      </div>

      {orders.length === 0 ? (
        <div className="border border-border/60 p-12 text-center text-sm text-muted-foreground">
          No shipments yet.
        </div>
      ) : (
        <div className="border border-border/60 divide-y divide-border/60">
          {orders.map((o) => (
            <div key={o.id} className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <div className="font-display text-base">{o.order_number}</div>
                  <div className="text-[10px] tracking-luxe text-muted-foreground">
                    {new Date(o.placed_at).toLocaleDateString()} · ₹
                    {Number(o.total).toLocaleString()} ·{" "}
                    <span className="text-gold uppercase">{o.status}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => printLabel(o)}
                    className="text-xs tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-1 hover:border-gold"
                  >
                    <Printer className="h-3 w-3" /> Label
                  </button>
                  <button
                    onClick={() => setEditing(editing === o.id ? null : o.id)}
                    className="text-xs tracking-luxe border border-gold/60 text-gold px-3 py-1.5 flex items-center gap-1"
                  >
                    <Truck className="h-3 w-3" /> {o.tracking_id ? "Update" : "Add tracking"}
                  </button>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                {o.courier_partner ? `${o.courier_partner} · ` : ""}
                {o.tracking_id ?? "No tracking yet"}
                {o.expected_delivery ? ` · ETA ${o.expected_delivery}` : ""}
              </div>
              {editing === o.id && (
                <TrackingForm
                  initial={{
                    tracking_id: o.tracking_id ?? "",
                    courier_partner: o.courier_partner ?? "",
                    expected_delivery: o.expected_delivery ?? "",
                  }}
                  onSave={(p) => saveTracking(o.id, p)}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TrackingForm({
  initial,
  onSave,
}: {
  initial: { tracking_id: string; courier_partner: string; expected_delivery: string };
  onSave: (p: {
    tracking_id: string;
    courier_partner: string;
    expected_delivery: string;
    status?: string;
  }) => void;
}) {
  const [tracking_id, setT] = useState(initial.tracking_id);
  const [courier_partner, setC] = useState(initial.courier_partner || COURIERS[0]);
  const [expected_delivery, setE] = useState(initial.expected_delivery);
  const [markShipped, setMark] = useState(true);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({
          tracking_id,
          courier_partner,
          expected_delivery,
          status: markShipped ? "shipped" : undefined,
        });
      }}
      className="grid sm:grid-cols-4 gap-3 border border-border/60 p-4 bg-muted/20"
    >
      <div>
        <label className="text-[10px] tracking-luxe text-muted-foreground">Courier</label>
        <select
          value={courier_partner}
          onChange={(e) => setC(e.target.value)}
          className="w-full bg-background border border-border/60 px-2 py-1.5 text-sm"
        >
          {COURIERS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-[10px] tracking-luxe text-muted-foreground">Tracking #</label>
        <input
          value={tracking_id}
          onChange={(e) => setT(e.target.value)}
          className="w-full bg-background border border-border/60 px-2 py-1.5 text-sm"
        />
      </div>
      <div>
        <label className="text-[10px] tracking-luxe text-muted-foreground">Expected delivery</label>
        <input
          type="date"
          value={expected_delivery}
          onChange={(e) => setE(e.target.value)}
          className="w-full bg-background border border-border/60 px-2 py-1.5 text-sm"
        />
      </div>
      <div className="flex items-end gap-2">
        <label className="flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground">
          <input
            type="checkbox"
            checked={markShipped}
            onChange={(e) => setMark(e.target.checked)}
          />{" "}
          Mark shipped
        </label>
        <button
          type="submit"
          className="bg-gold-gradient text-ink px-4 py-1.5 text-xs tracking-luxe"
        >
          Save
        </button>
      </div>
    </form>
  );
}
