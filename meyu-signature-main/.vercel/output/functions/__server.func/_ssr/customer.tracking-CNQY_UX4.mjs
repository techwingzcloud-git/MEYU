import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, o as Route$Q } from "./router-D7_qdocX.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import "../_libs/sonner.mjs";
import { j as Check, E as Package, x as Truck, k as MapPin, t as House } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/zod.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
const STEPS = [{
  key: "pending",
  label: "Order Placed",
  icon: Check
}, {
  key: "confirmed",
  label: "Confirmed",
  icon: Check
}, {
  key: "packed",
  label: "Packed",
  icon: Package
}, {
  key: "shipped",
  label: "Shipped",
  icon: Truck
}, {
  key: "out_for_delivery",
  label: "Out for delivery",
  icon: MapPin
}, {
  key: "delivered",
  label: "Delivered",
  icon: House
}];
function TrackingPage() {
  const {
    user
  } = useAuth();
  const {
    id
  } = Route$Q.useSearch();
  const {
    data: orders = []
  } = useQuery({
    queryKey: ["orders-track", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("orders").select("*").eq("user_id", user.id).order("placed_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const selected = id ? orders.find((o) => o.id === id) : orders.find((o) => !["delivered", "cancelled"].includes(o.status)) ?? orders[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Order Tracking" }),
    orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: orders.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/customer/tracking", search: {
      id: o.id
    }, className: `text-[10px] tracking-luxe border px-3 py-1.5 ${selected?.id === o.id ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`, children: o.order_number }, o.id)) }),
    !selected ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No orders to track." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: "Tracking ID", value: selected.tracking_id ?? "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: "Courier", value: selected.courier_partner ?? "MEYU Express" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: "Expected delivery", value: selected.expected_delivery ? new Date(selected.expected_delivery).toLocaleDateString() : "TBD" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 space-y-0", children: STEPS.map((s, i) => {
        const currentIdx = STEPS.findIndex((x) => x.key === selected.status);
        const isDone = i <= currentIdx;
        const isCurrent = i === currentIdx;
        const Icon = s.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-9 w-9 rounded-full grid place-items-center border ${isDone ? "bg-gold/20 border-gold text-gold" : "border-border/60 text-muted-foreground"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }) }),
            i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-px flex-1 ${isDone ? "bg-gold/60" : "bg-border/60"}`, style: {
              minHeight: 32
            } })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-sm ${isDone ? "text-foreground" : "text-muted-foreground"}`, children: s.label }),
            isCurrent && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold mt-0.5", children: "In progress" })
          ] })
        ] }, s.key);
      }) })
    ] })
  ] });
}
function Info({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm", children: value })
  ] });
}
export {
  TrackingPage as component
};
