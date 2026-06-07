import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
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
function AdminReports() {
  const {
    data
  } = useQuery({
    queryKey: ["admin-reports"],
    queryFn: async () => {
      const [orders, bookings, products, users] = await Promise.all([supabase.from("orders").select("placed_at,total,status,vendor_id"), supabase.from("bookings").select("created_at,amount_paid,status"), supabase.from("products").select("id,vendor_id,name,price"), supabase.from("profiles").select("created_at")]);
      return {
        orders: orders.data ?? [],
        bookings: bookings.data ?? [],
        products: products.data ?? [],
        users: users.data ?? []
      };
    }
  });
  function exportCSV() {
    const rows = [["Section", "Count", "Value"]];
    const totalRev = (data?.orders ?? []).filter((o) => o.status === "delivered").reduce((s, o) => s + Number(o.total), 0);
    rows.push(["Customers", String(data?.users.length ?? 0), ""]);
    rows.push(["Orders", String(data?.orders.length ?? 0), `₹${totalRev}`]);
    rows.push(["Bookings", String(data?.bookings.length ?? 0), ""]);
    rows.push(["Products", String(data?.products.length ?? 0), ""]);
    const csv = rows.map((r) => r.join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], {
      type: "text/csv"
    }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "meyu-report.csv";
    a.click();
  }
  const totalRevenue = (data?.orders ?? []).filter((o) => o.status === "delivered").reduce((s, o) => s + Number(o.total), 0);
  const avgOrder = data?.orders.length ? totalRevenue / data.orders.length : 0;
  const conv = data?.users.length ? data.orders.length / data.users.length * 100 : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Reports & analytics" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportCSV, className: "border border-gold/60 text-gold px-4 py-2 text-xs tracking-luxe flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
        " Export CSV"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Revenue", value: `₹${Math.round(totalRevenue).toLocaleString()}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Orders", value: String(data?.orders.length ?? 0) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Conversion", value: `${conv.toFixed(1)}%` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Avg order value", value: `₹${Math.round(avgOrder).toLocaleString()}` })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-3", children: "Top products by price" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-sm", children: (data?.products ?? []).slice().sort((a, b) => Number(b.price) - Number(a.price)).slice(0, 8).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between border-b border-border/30 pb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gold", children: [
          "₹",
          Number(p.price).toLocaleString()
        ] })
      ] }, p.id)) })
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
  AdminReports as component
};
