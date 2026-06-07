import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { f as ShieldCheck, D as LayoutDashboard, a1 as Inbox, q as Users, b as Store, c as Sparkles, a as ShoppingBag, E as Package, T as Tag, K as ShoppingCart, a0 as CalendarCheck, l as CreditCard, a5 as Percent, O as ChartColumn, a8 as Image, aa as BadgePercent, Q as Bell, a2 as LifeBuoy, V as Settings } from "../_libs/lucide-react.mjs";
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
function AdminLayout() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Super Admin" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[240px_1fr] gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-1 text-sm lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "h-4 w-4" }), label: "Overview", exact: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/applications", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "h-4 w-4" }), label: "KYC verification" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/users", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }), label: "Users" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/customers", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }), label: "Customers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/vendors/boutique", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "h-4 w-4" }), label: "Boutiques" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/vendors/artist", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4" }), label: "Makeup artists" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/vendors/seller", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-4 w-4" }), label: "Store sellers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/products", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4" }), label: "Products" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/categories", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-4 w-4" }), label: "Categories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/orders", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-4 w-4" }), label: "Orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/bookings", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "h-4 w-4" }), label: "Bookings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/payments", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4" }), label: "Payments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/commissions", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Percent, { className: "h-4 w-4" }), label: "Commissions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/reports", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4" }), label: "Reports" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/banners", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-4 w-4" }), label: "Banners" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/offers", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BadgePercent, { className: "h-4 w-4" }), label: "Offers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/notifications", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4" }), label: "Notifications" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/support", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LifeBuoy, { className: "h-4 w-4" }), label: "Support" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: "/admin/settings", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-4 w-4" }), label: "Settings" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
    ] })
  ] });
}
function NavLink({
  to,
  icon,
  label,
  exact
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, activeOptions: {
    exact
  }, activeProps: {
    className: "border-l-2 border-gold text-gold bg-gold/5"
  }, className: "flex items-center gap-3 px-4 py-2.5 border-l-2 border-transparent text-muted-foreground hover:text-gold hover:border-gold/40 transition", children: [
    icon,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe", children: label })
  ] });
}
export {
  AdminLayout as component
};
