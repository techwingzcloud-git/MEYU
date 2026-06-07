import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { an as Download } from "../_libs/lucide-react.mjs";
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
function Analytics() {
  const {
    user
  } = useAuth();
  const {
    data
  } = useQuery({
    queryKey: ["artist-analytics", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data: bookings = []
      } = await supabase.from("bookings").select("*").eq("vendor_artist_id", user.id);
      const b = bookings ?? [];
      const completed = b.filter((x) => x.status === "completed");
      const monthly = {};
      const popular = {};
      for (const x of completed) {
        const m = x.booking_date.slice(0, 7);
        monthly[m] = (monthly[m] ?? 0) + Number(x.amount_paid);
        popular[x.service_package] = (popular[x.service_package] ?? 0) + 1;
      }
      return {
        total: b.length,
        customers: new Set(b.map((x) => x.user_id)).size,
        conversion: b.length ? (completed.length / b.length * 100).toFixed(1) : "0",
        avg: completed.length ? completed.reduce((s, x) => s + Number(x.amount_paid), 0) / completed.length : 0,
        monthly: Object.entries(monthly).sort(([a], [b2]) => a.localeCompare(b2)),
        popular: Object.entries(popular).sort((a, b2) => b2[1] - a[1]).slice(0, 5),
        raw: b
      };
    }
  });
  function exportCSV() {
    if (!data) return;
    const rows = [["date", "service", "amount", "status"], ...data.raw.map((r) => [r.booking_date, r.service_package, r.amount_paid, r.status])];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], {
      type: "text/csv"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "analytics.csv";
    a.click();
  }
  function exportJSON() {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data.raw, null, 2)], {
      type: "application/json"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "analytics.json";
    a.click();
  }
  const maxMonthly = Math.max(1, ...data?.monthly.map(([, v]) => v) ?? [0]);
  const maxPop = Math.max(1, ...data?.popular.map(([, v]) => v) ?? [0]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Reports & Analytics" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportCSV, className: "text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 hover:border-gold flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
          " CSV"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportJSON, className: "text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 hover:border-gold flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
          " JSON"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Total customers", v: String(data?.customers ?? 0) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Total bookings", v: String(data?.total ?? 0) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Conversion rate", v: `${data?.conversion ?? 0}%` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Avg booking value", v: `₹${Math.round(data?.avg ?? 0).toLocaleString()}` })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-4", children: "Monthly revenue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          (data?.monthly ?? []).map(([m, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] tracking-luxe mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: m }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gold", children: [
                "₹",
                v.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gold-gradient", style: {
              width: `${v / maxMonthly * 100}%`
            } }) })
          ] }, m)),
          !data?.monthly.length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "No data yet." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-4", children: "Most popular services" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          (data?.popular ?? []).map(([n, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] tracking-luxe mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: n }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: v })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gold-gradient", style: {
              width: `${v / maxPop * 100}%`
            } }) })
          ] }, n)),
          !data?.popular.length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "No data yet." })
        ] })
      ] })
    ] })
  ] });
}
function Card({
  label,
  v
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-gold-gradient", children: v }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-[10px] tracking-luxe text-muted-foreground", children: label })
  ] });
}
export {
  Analytics as component
};
