import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { b as useRouterState, L as Link, O as Outlet } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { X, M as Menu, D as LayoutDashboard, b as Store, E as Package, J as Boxes, K as ShoppingCart, x as Truck, R as RotateCcw, q as Users, N as IndianRupee, O as ChartColumn, o as Star, Q as Bell, V as Settings, Z as LogOut } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__react-query.mjs";
import "./client-CTpR3cC5.mjs";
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
const NAV = [{
  to: "/seller",
  label: "Dashboard",
  icon: LayoutDashboard,
  exact: true
}, {
  to: "/seller/profile",
  label: "Profile",
  icon: Store
}, {
  to: "/seller/products",
  label: "Products",
  icon: Package
}, {
  to: "/seller/inventory",
  label: "Inventory",
  icon: Boxes
}, {
  to: "/seller/orders",
  label: "Orders",
  icon: ShoppingCart
}, {
  to: "/seller/shipping",
  label: "Shipping",
  icon: Truck
}, {
  to: "/seller/returns",
  label: "Returns",
  icon: RotateCcw
}, {
  to: "/seller/customers",
  label: "Customers",
  icon: Users
}, {
  to: "/seller/earnings",
  label: "Earnings",
  icon: IndianRupee
}, {
  to: "/seller/analytics",
  label: "Analytics",
  icon: ChartColumn
}, {
  to: "/seller/reviews",
  label: "Reviews",
  icon: Star
}, {
  to: "/seller/notifications",
  label: "Notifications",
  icon: Bell
}, {
  to: "/seller/settings",
  label: "Settings",
  icon: Settings
}];
function SellerLayout() {
  const {
    signOut,
    user
  } = useAuth();
  const path = useRouterState({
    select: (s) => s.location.pathname
  });
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-10 md:py-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:hidden mb-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Store Studio" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(!open), className: "text-gold", children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-5 w-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-[240px_1fr] gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: `${open ? "block" : "hidden"} md:block`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-4 sticky top-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-3 px-2", children: user?.email }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex flex-col gap-1", children: [
          NAV.map((n) => {
            const active = n.exact ? path === n.to : path.startsWith(n.to);
            const Icon = n.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: n.to, onClick: () => setOpen(false), className: `flex items-center gap-3 px-3 py-2 text-xs tracking-luxe transition ${active ? "bg-gold/10 text-gold border-l-2 border-gold" : "text-foreground/70 hover:text-gold hover:bg-gold/5 border-l-2 border-transparent"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
              n.label
            ] }, n.to);
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: signOut, className: "mt-2 flex items-center gap-3 px-3 py-2 text-xs tracking-luxe text-muted-foreground hover:text-destructive transition", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
            " Logout"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
    ] })
  ] });
}
export {
  SellerLayout as component
};
