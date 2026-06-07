import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, f as formatPrice } from "./router-D7_qdocX.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import "../_libs/sonner.mjs";
import { E as Package } from "../_libs/lucide-react.mjs";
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
function OrdersPage() {
  const {
    user
  } = useAuth();
  const {
    data: orders = []
  } = useQuery({
    queryKey: ["my-orders", user?.id],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("orders").select("*, order_items(*)").order("placed_at", {
        ascending: false
      });
      return data || [];
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Account" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-4xl md:text-5xl", children: "My Orders" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 space-y-4", children: orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-10 text-center text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-8 w-8 mx-auto mb-3 text-gold" }),
      " No orders yet.",
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", className: "text-gold underline-offset-4 hover:underline", children: "Discover couture" }) })
    ] }) : orders.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: o.order_number }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm mt-1", children: [
            "Placed ",
            new Date(o.placed_at).toLocaleDateString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-luxe border border-gold/40 px-2.5 py-1 text-gold", children: o.status }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg", children: formatPrice(Number(o.total)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground", children: (o.order_items || []).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        i.product_image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: i.product_image, alt: "", className: "h-12 w-10 object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: i.product_name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs", children: [
            "Qty ",
            i.quantity
          ] })
        ] })
      ] }, i.id)) })
    ] }, o.id)) })
  ] });
}
export {
  OrdersPage as component
};
