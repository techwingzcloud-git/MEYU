import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { f as ShieldCheck, r as Building2, q as Users, b as Store, N as IndianRupee, K as ShoppingCart, a0 as CalendarCheck, a1 as Inbox, a2 as LifeBuoy, a3 as Activity, c as Sparkles, x as Truck, a4 as Plane, l as CreditCard, a5 as Percent, O as ChartColumn, Q as Bell, a6 as FileText, V as Settings, A as ArrowRight } from "../_libs/lucide-react.mjs";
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
function GroupAdmin() {
  const {
    data: stats
  } = useQuery({
    queryKey: ["group-admin-overview"],
    queryFn: async () => {
      const head = {
        count: "exact",
        head: true
      };
      const [ordersRevenue, bookingsRevenue, ordersCount, bookingsCount, productsCount, profilesCount, roles, pendingApps, openTickets] = await Promise.all([supabase.from("orders").select("total,status").in("status", ["confirmed", "processing", "packed", "shipped", "out_for_delivery", "delivered"]), supabase.from("bookings").select("amount_paid,status").neq("status", "cancelled"), supabase.from("orders").select("id", head), supabase.from("bookings").select("id", head), supabase.from("products").select("id", head), supabase.from("profiles").select("id", head), supabase.from("user_roles").select("role"), supabase.from("vendor_applications").select("id", head).in("status", ["submitted", "pending_review", "under_verification"]), supabase.from("support_tickets").select("id", head).not("status", "in", "(closed,resolved)")]);
      const r = roles.data ?? [];
      const ordersRev = (ordersRevenue.data ?? []).reduce((s2, x) => s2 + Number(x.total ?? 0), 0);
      const bookingsRev = (bookingsRevenue.data ?? []).reduce((s2, x) => s2 + Number(x.amount_paid ?? 0), 0);
      return {
        customers: r.filter((x) => x.role === "customer").length,
        vendors: r.filter((x) => ["boutique", "artist", "seller"].includes(x.role)).length,
        boutiques: r.filter((x) => x.role === "boutique").length,
        artists: r.filter((x) => x.role === "artist").length,
        sellers: r.filter((x) => x.role === "seller").length,
        users: profilesCount.count ?? 0,
        orders: ordersCount.count ?? 0,
        bookings: bookingsCount.count ?? 0,
        products: productsCount.count ?? 0,
        sigRevenue: ordersRev + bookingsRev,
        pending: pendingApps.count ?? 0,
        openTickets: openTickets.count ?? 0
      };
    },
    staleTime: 3e4
  });
  const s = stats ?? {
    customers: 0,
    vendors: 0,
    users: 0,
    orders: 0,
    bookings: 0,
    sigRevenue: 0,
    pending: 0,
    openTickets: 0
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-ink text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b border-gold/20 bg-ink/95 backdrop-blur sticky top-0 z-30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: "MEYU GROUP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg leading-tight", children: "Super Admin Console" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs tracking-luxe", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-muted-foreground hover:text-gold", children: "Portal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account", className: "text-muted-foreground hover:text-gold", children: "Account" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-10 space-y-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Group Overview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Centralized command across every MEYU division." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: "LEVEL 1 · SUPER ADMIN" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, {}), label: "Active divisions", value: "3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, {}), label: "Total customers", value: s.customers.toLocaleString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, {}), label: "Total vendors", value: s.vendors.toLocaleString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, {}), label: "Group revenue", value: `₹${Math.round(s.sigRevenue).toLocaleString()}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, {}), label: "Orders", value: s.orders.toLocaleString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, {}), label: "Bookings", value: s.bookings.toLocaleString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, {}), label: "Pending approvals", value: s.pending.toLocaleString(), highlight: s.pending > 0 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LifeBuoy, {}), label: "Open tickets", value: s.openTickets.toLocaleString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, {}), label: "Active users", value: s.users.toLocaleString() })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold mb-4", children: "BUSINESS DIVISIONS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DivisionCard, { tone: "gold", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-5 w-5" }), name: "MEYU Signature", tagline: "Luxury fashion & beauty marketplace", metrics: [{
            label: "Revenue",
            value: `₹${Math.round(s.sigRevenue).toLocaleString()}`
          }, {
            label: "Orders",
            value: s.orders.toLocaleString()
          }, {
            label: "Customers",
            value: s.customers.toLocaleString()
          }, {
            label: "Vendors",
            value: s.vendors.toLocaleString()
          }], status: "LIVE", manageTo: "/admin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DivisionCard, { tone: "silver", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-5 w-5" }), name: "MEYU Transport", tagline: "Logistics, fleet & mobility", metrics: [{
            label: "Revenue",
            value: "—"
          }, {
            label: "Bookings",
            value: "—"
          }, {
            label: "Drivers",
            value: "—"
          }, {
            label: "Customers",
            value: "—"
          }], status: "COMING SOON", manageTo: "/group-admin/transport" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DivisionCard, { tone: "silver", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "h-5 w-5" }), name: "MEYU Holidays", tagline: "Travel, tours & hospitality", metrics: [{
            label: "Revenue",
            value: "—"
          }, {
            label: "Packages",
            value: "—"
          }, {
            label: "Bookings",
            value: "—"
          }, {
            label: "Customers",
            value: "—"
          }], status: "COMING SOON", manageTo: "/group-admin/holidays" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold mb-4", children: "CONTROL CENTER" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(QuickLink, { to: "/group-admin/applications", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "h-4 w-4" }), label: "Approval Center", sub: `${s.pending} pending` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QuickLink, { to: "/admin/users", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }), label: "User Management", sub: `${s.users} accounts` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QuickLink, { to: "/admin/payments", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4" }), label: "Payments", sub: "Razorpay · Stripe · UPI" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QuickLink, { to: "/admin/commissions", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Percent, { className: "h-4 w-4" }), label: "Commissions", sub: "Per-role rates" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QuickLink, { to: "/admin/reports", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4" }), label: "Analytics", sub: "Group performance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QuickLink, { to: "/admin/support", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LifeBuoy, { className: "h-4 w-4" }), label: "Support", sub: `${s.openTickets} open` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QuickLink, { to: "/admin/notifications", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4" }), label: "Notifications", sub: "Broadcasts" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QuickLink, { to: "/group-admin/audit", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }), label: "Audit Logs", sub: "Admin activity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QuickLink, { to: "/admin/settings", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-4 w-4" }), label: "Platform Settings", sub: "Group-wide config" })
        ] })
      ] })
    ] })
  ] });
}
function KPI({
  icon,
  label,
  value,
  highlight
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border p-5 ${highlight ? "border-gold/60 bg-gold/5" : "border-border/60"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold [&_svg]:h-3.5 [&_svg]:w-3.5", children: icon }),
      label
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-2xl text-gold-gradient", children: value })
  ] });
}
function DivisionCard({
  tone,
  icon,
  name,
  tagline,
  metrics,
  status,
  manageTo
}) {
  const isLive = status === "LIVE";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border p-6 flex flex-col ${tone === "gold" ? "border-gold/40 bg-gold/5" : "border-border/60"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-10 w-10 grid place-items-center border ${tone === "gold" ? "border-gold/60 text-gold" : "border-border text-muted-foreground"}`, children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl", children: name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: tagline })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[9px] tracking-luxe px-2 py-1 border ${isLive ? "border-gold/60 text-gold" : "border-border text-muted-foreground"}`, children: status })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 my-5 flex-1", children: metrics.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: m.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-lg", children: m.value })
    ] }, m.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: manageTo, className: `flex items-center justify-between px-4 py-3 text-xs tracking-luxe transition ${isLive ? "bg-gold-gradient text-ink hover:opacity-90" : "border border-border/60 text-muted-foreground hover:border-gold/40"}`, children: [
      "Manage Division ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
    ] })
  ] });
}
function QuickLink({
  to,
  icon,
  label,
  sub
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, className: "border border-border/60 p-4 hover:border-gold/60 hover:bg-gold/5 transition group", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-gold mb-2", children: [
      icon,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe", children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: sub }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-[10px] tracking-luxe text-muted-foreground group-hover:text-gold flex items-center gap-1", children: [
      "Open ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
    ] })
  ] });
}
export {
  GroupAdmin as component
};
