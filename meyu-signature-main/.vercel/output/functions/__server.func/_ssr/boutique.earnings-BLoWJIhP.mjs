import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { N as IndianRupee } from "../_libs/lucide-react.mjs";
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
function EarningsPage() {
  const {
    user
  } = useAuth();
  const {
    data
  } = useQuery({
    queryKey: ["boutique-earnings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data: orders = []
      } = await supabase.from("orders").select("total,status,placed_at,vendor_id").eq("vendor_id", user.id);
      const now = /* @__PURE__ */ new Date();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - 7);
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      const delivered = (orders ?? []).filter((o) => o.status === "delivered");
      const pending = (orders ?? []).filter((o) => ["shipped", "out_for_delivery", "packed"].includes(o.status));
      const sum = (arr) => arr.reduce((s, o) => s + Number(o.total), 0);
      return {
        today: sum(delivered.filter((o) => new Date(o.placed_at) >= todayStart)),
        week: sum(delivered.filter((o) => new Date(o.placed_at) >= weekStart)),
        month: sum(delivered.filter((o) => new Date(o.placed_at) >= monthStart)),
        total: sum(delivered),
        pendingSettlement: sum(pending),
        available: sum(delivered) * 0.9
      };
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Earnings" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Today", value: data?.today ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "This week", value: data?.week ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "This month", value: data?.month ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Total earnings", value: data?.total ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Pending settlement", value: data?.pendingSettlement ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Available balance", value: data?.available ?? 0, highlight: true })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-2", children: "Settlement note" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "MEYU pays out the available balance every Monday after a 10% platform fee. Pending settlement reflects in-transit orders that have not yet been delivered." })
    ] })
  ] });
}
function Card({
  label,
  value,
  highlight
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border p-5 ${highlight ? "border-gold/50 bg-gold/5" : "border-border/60"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "h-4 w-4 text-gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-2xl text-gold-gradient", children: [
        "₹",
        Math.round(value).toLocaleString()
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-[10px] tracking-luxe text-muted-foreground", children: label })
  ] });
}
export {
  EarningsPage as component
};
