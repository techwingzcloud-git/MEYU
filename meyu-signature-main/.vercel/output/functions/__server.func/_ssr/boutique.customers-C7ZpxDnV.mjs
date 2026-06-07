import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { am as Crown } from "../_libs/lucide-react.mjs";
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
function CustomersPage() {
  const {
    user
  } = useAuth();
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["boutique-customers", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data: orders = []
      } = await supabase.from("orders").select("user_id,total,placed_at,status").eq("vendor_id", user.id);
      const byUser = /* @__PURE__ */ new Map();
      for (const o of orders ?? []) {
        const cur = byUser.get(o.user_id) ?? {
          orders: 0,
          spend: 0,
          last: o.placed_at
        };
        cur.orders += 1;
        if (o.status === "delivered") cur.spend += Number(o.total);
        if (new Date(o.placed_at) > new Date(cur.last)) cur.last = o.placed_at;
        byUser.set(o.user_id, cur);
      }
      const ids = [...byUser.keys()];
      if (!ids.length) return [];
      const {
        data: profiles = []
      } = await supabase.from("profiles").select("id,full_name,email").in("id", ids);
      return ids.map((id) => {
        const p = (profiles ?? []).find((x) => x.id === id);
        const stats = byUser.get(id);
        return {
          id,
          name: p?.full_name ?? p?.email ?? "Customer",
          email: p?.email ?? "",
          ...stats
        };
      }).sort((a, b) => b.spend - a.spend);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Customers" })
    ] }),
    rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-12 text-center text-sm text-muted-foreground", children: "No customers yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_100px_120px_140px_60px] gap-3 p-3 text-[10px] tracking-luxe text-muted-foreground border-b border-border/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Customer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Total spend" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Last order" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "VIP" })
      ] }),
      rows.map((r) => {
        const vip = r.spend > 5e4 || r.orders >= 5;
        const repeat = r.orders > 1;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_100px_120px_140px_60px] gap-3 p-3 text-sm border-b border-border/40 last:border-0 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: r.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: r.email }),
            repeat && !vip && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-gold mt-0.5", children: "Repeat customer" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: r.orders }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "₹",
            r.spend.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: new Date(r.last).toLocaleDateString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: vip && /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4 text-gold" }) })
        ] }, r.id);
      })
    ] })
  ] });
}
export {
  CustomersPage as component
};
