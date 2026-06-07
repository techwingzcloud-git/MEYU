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
function Customers() {
  const {
    user
  } = useAuth();
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["artist-customers", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data: bookings = []
      } = await supabase.from("bookings").select("user_id,amount_paid,booking_date,status").eq("vendor_artist_id", user.id);
      const map = /* @__PURE__ */ new Map();
      for (const b of bookings ?? []) {
        const cur = map.get(b.user_id) ?? {
          user_id: b.user_id,
          total: 0,
          count: 0,
          last: b.booking_date
        };
        cur.count += 1;
        if (b.status === "completed") cur.total += Number(b.amount_paid);
        if (b.booking_date > cur.last) cur.last = b.booking_date;
        map.set(b.user_id, cur);
      }
      const ids = [...map.keys()];
      if (!ids.length) return [];
      const {
        data: profiles
      } = await supabase.from("profiles").select("id,full_name,email,phone").in("id", ids);
      const byId = new Map((profiles ?? []).map((p) => [p.id, p]));
      return [...map.values()].map((r) => ({
        ...r,
        profile: byId.get(r.user_id)
      })).sort((a, b) => b.total - a.total);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Customers" }),
    rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground border border-border/40 p-12 text-center", children: "No customers yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-gold/5 text-[10px] tracking-luxe text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Customer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Phone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right p-3", children: "Bookings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right p-3", children: "Total Spend" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right p-3", children: "Last Booking" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right p-3", children: "Tier" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: r.profile?.full_name ?? r.profile?.email ?? "Customer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-muted-foreground", children: r.profile?.phone ?? "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right", children: r.count }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "p-3 text-right text-gold", children: [
          "₹",
          r.total.toLocaleString()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right text-muted-foreground", children: r.last }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right", children: r.count >= 3 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 justify-end text-gold text-[10px] tracking-luxe", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-3 w-3" }),
          " VIP"
        ] }) : r.count >= 2 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Repeat" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "New" }) })
      ] }, r.user_id)) })
    ] }) })
  ] });
}
export {
  Customers as component
};
