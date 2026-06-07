import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Check, Truck, Package, MapPin, Home } from "lucide-react";
import { z } from "zod";

const search = z.object({ id: z.string().optional() });

export const Route = createFileRoute("/_authenticated/customer/tracking")({
  validateSearch: search,
  component: TrackingPage,
});

const STEPS = [
  { key: "pending", label: "Order Placed", icon: Check },
  { key: "confirmed", label: "Confirmed", icon: Check },
  { key: "packed", label: "Packed", icon: Package },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "out_for_delivery", label: "Out for delivery", icon: MapPin },
  { key: "delivered", label: "Delivered", icon: Home },
];

function TrackingPage() {
  const { user } = useAuth();
  const { id } = Route.useSearch();

  const { data: orders = [] } = useQuery({
    queryKey: ["orders-track", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", user!.id)
        .order("placed_at", { ascending: false });
      return data ?? [];
    },
  });

  const selected = id
    ? orders.find((o) => o.id === id)
    : (orders.find((o) => !["delivered", "cancelled"].includes(o.status)) ?? orders[0]);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Order Tracking</h1>

      {orders.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {orders.map((o) => (
            <Link
              key={o.id}
              to="/customer/tracking"
              search={{ id: o.id }}
              className={`text-[10px] tracking-luxe border px-3 py-1.5 ${
                selected?.id === o.id
                  ? "border-gold text-gold"
                  : "border-border/60 text-muted-foreground"
              }`}
            >
              {o.order_number}
            </Link>
          ))}
        </div>
      )}

      {!selected ? (
        <p className="text-sm text-muted-foreground">No orders to track.</p>
      ) : (
        <div className="border border-border/60 p-6">
          <div className="grid sm:grid-cols-3 gap-4 text-xs">
            <Info label="Tracking ID" value={selected.tracking_id ?? "—"} />
            <Info label="Courier" value={selected.courier_partner ?? "MEYU Express"} />
            <Info
              label="Expected delivery"
              value={
                selected.expected_delivery
                  ? new Date(selected.expected_delivery).toLocaleDateString()
                  : "TBD"
              }
            />
          </div>

          <div className="mt-8 space-y-0">
            {STEPS.map((s, i) => {
              const currentIdx = STEPS.findIndex((x) => x.key === selected.status);
              const isDone = i <= currentIdx;
              const isCurrent = i === currentIdx;
              const Icon = s.icon;
              return (
                <div key={s.key} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`h-9 w-9 rounded-full grid place-items-center border ${
                        isDone
                          ? "bg-gold/20 border-gold text-gold"
                          : "border-border/60 text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    {i < STEPS.length - 1 && (
                      <div
                        className={`w-px flex-1 ${isDone ? "bg-gold/60" : "bg-border/60"}`}
                        style={{ minHeight: 32 }}
                      />
                    )}
                  </div>
                  <div className="pb-6">
                    <div
                      className={`text-sm ${isDone ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {s.label}
                    </div>
                    {isCurrent && (
                      <div className="text-[10px] tracking-luxe text-gold mt-0.5">In progress</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-border/40 p-3">
      <div className="text-[10px] tracking-luxe text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm">{value}</div>
    </div>
  );
}
