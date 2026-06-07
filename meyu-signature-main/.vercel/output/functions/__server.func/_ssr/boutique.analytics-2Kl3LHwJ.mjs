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
function AnalyticsPage() {
  const {
    user
  } = useAuth();
  const {
    data
  } = useQuery({
    queryKey: ["boutique-analytics", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [orders, items, products] = await Promise.all([supabase.from("orders").select("id,total,status,placed_at,user_id").eq("vendor_id", user.id), supabase.from("order_items").select("product_name,quantity,price").eq("vendor_id", user.id), supabase.from("products").select("id,name,category").eq("vendor_id", user.id)]);
      const o = orders.data ?? [];
      const itm = items.data ?? [];
      const delivered = o.filter((x) => x.status === "delivered");
      const totalSales = delivered.reduce((s, x) => s + Number(x.total), 0);
      const conv = o.length ? delivered.length / o.length * 100 : 0;
      const bs = /* @__PURE__ */ new Map();
      for (const it of itm) {
        const cur = bs.get(it.product_name) ?? {
          qty: 0,
          revenue: 0
        };
        cur.qty += it.quantity;
        cur.revenue += it.quantity * Number(it.price);
        bs.set(it.product_name, cur);
      }
      const bestSellers = [...bs.entries()].map(([name, v]) => ({
        name,
        ...v
      })).sort((a, b) => b.qty - a.qty).slice(0, 5);
      const cats = /* @__PURE__ */ new Map();
      for (const p of products.data ?? []) cats.set(p.category, (cats.get(p.category) ?? 0) + 1);
      const topCats = [...cats.entries()].map(([k, v]) => ({
        name: k,
        count: v
      })).sort((a, b) => b.count - a.count);
      const days = [];
      for (let i = 13; i >= 0; i--) {
        const d = /* @__PURE__ */ new Date();
        d.setDate(d.getDate() - i);
        d.setHours(0, 0, 0, 0);
        const next = new Date(d);
        next.setDate(d.getDate() + 1);
        const total = delivered.filter((x) => {
          const t = new Date(x.placed_at);
          return t >= d && t < next;
        }).reduce((s, x) => s + Number(x.total), 0);
        days.push({
          label: d.toLocaleDateString(void 0, {
            day: "numeric",
            month: "short"
          }),
          total
        });
      }
      return {
        totalSales,
        conv,
        customerGrowth: new Set(o.map((x) => x.user_id)).size,
        bestSellers,
        topCats,
        days
      };
    }
  });
  function exportCsv() {
    if (!data) return;
    const rows = [["Date", "Revenue"], ...data.days.map((d) => [d.label, String(d.total)])];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], {
      type: "text/csv"
    }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "boutique-sales.csv";
    a.click();
  }
  function exportJSON() {
    if (!data) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json"
    }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "boutique-analytics.json";
    a.click();
  }
  const max = Math.max(...data?.days?.map((d) => d.total) ?? [0], 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Analytics" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportCsv, className: "text-xs tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-2 hover:border-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
          " CSV"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportJSON, className: "text-xs tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-2 hover:border-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
          " JSON"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => window.print(), className: "text-xs tracking-luxe border border-border/60 px-3 py-1.5 hover:border-gold", children: "Print PDF" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Total sales", value: `₹${(data?.totalSales ?? 0).toLocaleString()}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Conversion rate", value: `${(data?.conv ?? 0).toFixed(1)}%` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Unique customers", value: data?.customerGrowth ?? 0 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-4", children: "Daily sales — last 14 days" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-1 h-40", children: data?.days.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-gold-gradient", style: {
          height: `${d.total / max * 100}%`,
          minHeight: 2
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[9px] text-muted-foreground rotate-45 origin-left translate-y-3", children: d.label })
      ] }, d.label)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-3", children: "Best selling products" }),
        (data?.bestSellers ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "No sales yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: data.bestSellers.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: b.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gold", children: [
            b.qty,
            " sold · ₹",
            b.revenue.toLocaleString()
          ] })
        ] }, b.name)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-3", children: "Top categories" }),
        (data?.topCats ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "No products yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: data.topCats.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: c.count })
        ] }, c.name)) })
      ] })
    ] })
  ] });
}
function Stat({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-2xl text-gold-gradient", children: value })
  ] });
}
export {
  AnalyticsPage as component
};
