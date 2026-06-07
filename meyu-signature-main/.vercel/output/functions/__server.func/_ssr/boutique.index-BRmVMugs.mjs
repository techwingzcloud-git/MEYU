import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { E as Package, ac as TriangleAlert, K as ShoppingCart, N as IndianRupee, q as Users, n as Plus, J as Boxes, a7 as Megaphone } from "../_libs/lucide-react.mjs";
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
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/zod.mjs";
function BoutiqueDashboard() {
  const {
    user
  } = useAuth();
  const {
    data
  } = useQuery({
    queryKey: ["boutique-overview", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [products, orders] = await Promise.all([supabase.from("products").select("id,status,stock,low_stock_threshold,price").eq("vendor_id", user.id), supabase.from("orders").select("id,status,total,user_id,placed_at").eq("vendor_id", user.id)]);
      const p = products.data ?? [];
      const o = orders.data ?? [];
      const now = /* @__PURE__ */ new Date();
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      return {
        totalProducts: p.length,
        activeProducts: p.filter((x) => x.status === "active").length,
        lowStock: p.filter((x) => x.stock <= (x.low_stock_threshold ?? 5) && x.stock > 0).length,
        outOfStock: p.filter((x) => x.stock === 0).length,
        totalOrders: o.length,
        pendingOrders: o.filter((x) => ["pending", "accepted", "processing", "packed"].includes(x.status)).length,
        deliveredOrders: o.filter((x) => x.status === "delivered").length,
        revenue: o.filter((x) => x.status === "delivered").reduce((s, x) => s + Number(x.total), 0),
        monthRevenue: o.filter((x) => x.status === "delivered" && new Date(x.placed_at) >= monthStart).reduce((s, x) => s + Number(x.total), 0),
        customers: new Set(o.map((x) => x.user_id)).size
      };
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique Studio" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl md:text-4xl text-gold-gradient", children: "Dashboard overview" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Package, label: "Total products", value: data?.totalProducts ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Package, label: "Active products", value: data?.activeProducts ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: TriangleAlert, label: "Low stock", value: data?.lowStock ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: ShoppingCart, label: "Total orders", value: data?.totalOrders ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: ShoppingCart, label: "Pending orders", value: data?.pendingOrders ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: ShoppingCart, label: "Delivered", value: data?.deliveredOrders ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: IndianRupee, label: "Total revenue", value: `₹${(data?.revenue ?? 0).toLocaleString()}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: IndianRupee, label: "This month", value: `₹${(data?.monthRevenue ?? 0).toLocaleString()}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Users, label: "Customers", value: data?.customers ?? 0 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-3", children: "Quick actions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/boutique/products", icon: Plus, label: "Add product" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/boutique/orders", icon: ShoppingCart, label: "View orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/boutique/inventory", icon: Boxes, label: "Manage inventory" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/boutique/promotions", icon: Megaphone, label: "Create promotion" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-4", children: "Sales overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RevenueBars, { revenue: data?.revenue ?? 0, monthRevenue: data?.monthRevenue ?? 0 })
    ] })
  ] });
}
function Stat({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-gold-gradient", children: value })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-[10px] tracking-luxe text-muted-foreground", children: label })
  ] });
}
function QA({
  to,
  icon: Icon,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, className: "border border-border/60 p-4 flex items-center gap-3 hover:border-gold hover:bg-gold/5 transition", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-gold" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe", children: label })
  ] });
}
function RevenueBars({
  revenue,
  monthRevenue
}) {
  const max = Math.max(revenue, monthRevenue, 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { label: "All-time", value: revenue, max }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { label: "This month", value: monthRevenue, max })
  ] });
}
function Bar({
  label,
  value,
  max
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] tracking-luxe text-muted-foreground mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gold", children: [
        "₹",
        value.toLocaleString()
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gold-gradient", style: {
      width: `${value / max * 100}%`
    } }) })
  ] });
}
export {
  BoutiqueDashboard as component
};
