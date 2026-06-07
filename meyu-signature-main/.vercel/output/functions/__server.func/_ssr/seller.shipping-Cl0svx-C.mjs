import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { ad as Printer, x as Truck } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/tanstack__react-router.mjs";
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
import "../_libs/zod.mjs";
const COURIERS = ["Delhivery", "Bluedart", "DTDC", "Ecom Express", "India Post", "Shiprocket", "Other"];
function ShippingPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = reactExports.useState(null);
  const {
    data: orders = []
  } = useQuery({
    queryKey: ["seller-shipping", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("orders").select("id,order_number,status,tracking_id,courier_partner,expected_delivery,shipping_address,total,placed_at").eq("vendor_id", user.id).in("status", ["accepted", "processing", "packed", "shipped", "out_for_delivery", "delivered"]).order("placed_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  async function saveTracking(id, payload) {
    const {
      error
    } = await supabase.from("orders").update({
      tracking_id: payload.tracking_id || null,
      courier_partner: payload.courier_partner || null,
      expected_delivery: payload.expected_delivery || null,
      ...payload.status ? {
        status: payload.status
      } : {}
    }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Shipping updated.");
    setEditing(null);
    qc.invalidateQueries({
      queryKey: ["seller-shipping"]
    });
  }
  function printLabel(o) {
    const w = window.open("", "_blank");
    if (!w) return;
    const addr = o.shipping_address ?? {};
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Store" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Shipping" })
    ] }),
    orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-12 text-center text-sm text-muted-foreground", children: "No shipments yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 divide-y divide-border/60", children: orders.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-base", children: o.order_number }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: [
            new Date(o.placed_at).toLocaleDateString(),
            " · ₹",
            Number(o.total).toLocaleString(),
            " ·",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold uppercase", children: o.status })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => printLabel(o), className: "text-xs tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-1 hover:border-gold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-3 w-3" }),
            " Label"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setEditing(editing === o.id ? null : o.id), className: "text-xs tracking-luxe border border-gold/60 text-gold px-3 py-1.5 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-3 w-3" }),
            " ",
            o.tracking_id ? "Update" : "Add tracking"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
        o.courier_partner ? `${o.courier_partner} · ` : "",
        o.tracking_id ?? "No tracking yet",
        o.expected_delivery ? ` · ETA ${o.expected_delivery}` : ""
      ] }),
      editing === o.id && /* @__PURE__ */ jsxRuntimeExports.jsx(TrackingForm, { initial: {
        tracking_id: o.tracking_id ?? "",
        courier_partner: o.courier_partner ?? "",
        expected_delivery: o.expected_delivery ?? ""
      }, onSave: (p) => saveTracking(o.id, p) })
    ] }, o.id)) })
  ] });
}
function TrackingForm({
  initial,
  onSave
}) {
  const [tracking_id, setT] = reactExports.useState(initial.tracking_id);
  const [courier_partner, setC] = reactExports.useState(initial.courier_partner || COURIERS[0]);
  const [expected_delivery, setE] = reactExports.useState(initial.expected_delivery);
  const [markShipped, setMark] = reactExports.useState(true);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
    e.preventDefault();
    onSave({
      tracking_id,
      courier_partner,
      expected_delivery,
      status: markShipped ? "shipped" : void 0
    });
  }, className: "grid sm:grid-cols-4 gap-3 border border-border/60 p-4 bg-muted/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Courier" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: courier_partner, onChange: (e) => setC(e.target.value), className: "w-full bg-background border border-border/60 px-2 py-1.5 text-sm", children: COURIERS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: c }, c)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Tracking #" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: tracking_id, onChange: (e) => setT(e.target.value), className: "w-full bg-background border border-border/60 px-2 py-1.5 text-sm" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Expected delivery" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: expected_delivery, onChange: (e) => setE(e.target.value), className: "w-full bg-background border border-border/60 px-2 py-1.5 text-sm" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: markShipped, onChange: (e) => setMark(e.target.checked) }),
        " ",
        "Mark shipped"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "bg-gold-gradient text-ink px-4 py-1.5 text-xs tracking-luxe", children: "Save" })
    ] })
  ] });
}
export {
  ShippingPage as component
};
