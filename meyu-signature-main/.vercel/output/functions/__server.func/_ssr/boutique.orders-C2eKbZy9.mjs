import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
const STATUSES = ["pending", "accepted", "processing", "packed", "shipped", "delivered", "cancelled", "returned"];
function OrdersPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [filter, setFilter] = reactExports.useState("all");
  const {
    data: orders = []
  } = useQuery({
    queryKey: ["boutique-orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("orders").select("*, order_items(*)").eq("vendor_id", user.id).order("placed_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);
  async function updateStatus(id, status) {
    const {
      error
    } = await supabase.from("orders").update({
      status
    }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Order ${status}.`);
    qc.invalidateQueries({
      queryKey: ["boutique-orders"]
    });
  }
  function invoice(order) {
    const win = window.open("", "_blank", "width=800,height=900");
    if (!win) return;
    const items = (order.order_items ?? []).map((i) => `<tr><td>${i.product_name}</td><td>${i.quantity}</td><td>₹${Number(i.price).toLocaleString()}</td><td>₹${(i.quantity * Number(i.price)).toLocaleString()}</td></tr>`).join("");
    win.document.write(`<!doctype html><html><head><title>Invoice ${order.order_number}</title>
      <style>body{font-family:Georgia,serif;padding:40px;color:#111}h1{letter-spacing:.2em}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left}.tot{margin-top:20px;text-align:right;font-size:18px}</style>
      </head><body>
      <h1>MEYU SIGNATURE</h1>
      <div>Invoice ${order.order_number}</div>
      <div>${new Date(order.placed_at).toLocaleString()}</div>
      <table><thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead><tbody>${items}</tbody></table>
      <div class="tot">Subtotal: ₹${Number(order.subtotal).toLocaleString()}<br>Shipping: ₹${Number(order.shipping).toLocaleString()}<br><strong>Total: ₹${Number(order.total).toLocaleString()}</strong></div>
      <script>window.print()<\/script></body></html>`);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Orders" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap text-xs tracking-luxe", children: ["all", ...STATUSES].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(s), className: `px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`, children: s }, s)) }),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-12 text-center text-sm text-muted-foreground", children: "No orders yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filtered.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-base", children: o.order_number }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mt-1", children: new Date(o.placed_at).toLocaleString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs mt-2", children: [
            (o.order_items ?? []).length,
            " item(s) · ₹",
            Number(o.total).toLocaleString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 items-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: o.status, onChange: (e) => updateStatus(o.id, e.target.value), className: "bg-transparent border border-border/60 px-3 py-1.5 text-xs", children: STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, className: "bg-background", children: s }, s)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            o.status === "pending" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStatus(o.id, "accepted"), className: "text-[10px] tracking-luxe text-emerald-400 border border-emerald-400/40 px-2 py-1", children: "Accept" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStatus(o.id, "cancelled"), className: "text-[10px] tracking-luxe text-destructive border border-destructive/40 px-2 py-1", children: "Reject" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => invoice(o), className: "text-[10px] tracking-luxe text-gold border border-gold/40 px-2 py-1", children: "Invoice" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => invoice(o), className: "text-[10px] tracking-luxe text-muted-foreground border border-border/60 px-2 py-1", children: "Packing slip" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 grid sm:grid-cols-2 gap-2 text-xs", children: (o.order_items ?? []).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border border-border/40 p-2", children: [
        i.product_image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: i.product_image, className: "w-10 h-10 object-cover", alt: "" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate", children: i.product_name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] text-muted-foreground", children: [
            "Qty ",
            i.quantity,
            " · ₹",
            Number(i.price).toLocaleString()
          ] })
        ] })
      ] }, i.id)) })
    ] }, o.id)) })
  ] });
}
export {
  OrdersPage as component
};
