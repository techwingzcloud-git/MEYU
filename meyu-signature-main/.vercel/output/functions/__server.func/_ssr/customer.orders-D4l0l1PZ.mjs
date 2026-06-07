import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { u as useQueryClient, a as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { ag as Eye, an as Download, X, R as RotateCcw, E as Package } from "../_libs/lucide-react.mjs";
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
const STATUS_COLOR = {
  pending: "text-muted-foreground border-border/60",
  confirmed: "text-gold border-gold/40",
  packed: "text-gold border-gold/40",
  shipped: "text-sky-400 border-sky-400/40",
  out_for_delivery: "text-sky-400 border-sky-400/40",
  delivered: "text-emerald-400 border-emerald-400/40",
  cancelled: "text-destructive border-destructive/40",
  returned: "text-destructive border-destructive/40"
};
function OrdersPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: orders = [],
    isLoading
  } = useQuery({
    queryKey: ["orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("orders").select("*, order_items(*)").eq("user_id", user.id).order("placed_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const cancel = useMutation({
    mutationFn: async (id) => {
      const {
        error
      } = await supabase.from("orders").update({
        status: "cancelled"
      }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Order cancelled");
      qc.invalidateQueries({
        queryKey: ["orders"]
      });
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "My Orders" }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading…" }) : orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: orders.map((o) => {
      const items = o.order_items ?? [];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: o.order_number }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-xl mt-1", children: [
              "₹",
              Number(o.total).toLocaleString("en-IN")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-1", children: [
              new Date(o.placed_at).toLocaleDateString(),
              " · ",
              o.seller_name ?? "MEYU"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] tracking-luxe border px-2 py-1 ${STATUS_COLOR[o.status]}`, children: o.status.replace(/_/g, " ") })
        ] }),
        items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex gap-3 flex-wrap", children: items.slice(0, 4).map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border border-border/40 p-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 bg-muted", children: it.product_image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.product_image, className: "h-full w-full object-cover", alt: "" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs", children: it.product_name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] text-muted-foreground", children: [
              "Qty ",
              it.quantity
            ] })
          ] })
        ] }, it.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2 text-[10px] tracking-luxe", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/customer/tracking", search: {
            id: o.id
          }, className: "border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3 w-3" }),
            " View / track"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
            " Invoice"
          ] }),
          ["pending", "confirmed"].includes(o.status) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => confirm("Cancel this order?") && cancel.mutate(o.id), className: "border border-destructive/40 text-destructive px-3 py-1.5 hover:bg-destructive/10 inline-flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
            " Cancel"
          ] }),
          o.status === "delivered" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-3 w-3" }),
            " Reorder"
          ] })
        ] })
      ] }, o.id);
    }) })
  ] });
}
function EmptyState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-10 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-8 w-8 text-gold mx-auto" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "No orders yet." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "mt-4 inline-block bg-gold-gradient px-6 py-2.5 text-xs tracking-luxe text-ink", children: "Start shopping" })
  ] });
}
export {
  OrdersPage as component
};
