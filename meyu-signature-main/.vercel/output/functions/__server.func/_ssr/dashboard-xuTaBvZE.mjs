import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { N as Navigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import "../_libs/sonner.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function DashboardRouter() {
  const {
    user,
    roles,
    loading
  } = useAuth();
  const {
    data: apps = [],
    isLoading
  } = useQuery({
    queryKey: ["apps-all", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("vendor_applications").select("*").eq("user_id", user.id);
      return data ?? [];
    }
  });
  if (loading || isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-luxe py-20 text-sm text-muted-foreground", children: "Loading…" });
  }
  if (roles.includes("admin")) return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/admin" });
  const approvedVendor = apps.find((a) => a.status === "approved");
  if (!approvedVendor) {
    if (apps.length > 0) return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/pending" });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/account" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16 md:py-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs tracking-luxe text-gold", children: [
      approvedVendor.role,
      " dashboard"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-4xl md:text-5xl text-gold-gradient", children: approvedVendor.business_name }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "Welcome to your partner studio. Listing & orders management coming soon." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Listings", value: "0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Orders this month", value: "0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Revenue", value: "₹0" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 border border-border/60 p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Coming soon" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Product management, bookings calendar, payouts and analytics will appear here in the next phase." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account", className: "mt-6 inline-block text-xs tracking-luxe text-gold", children: "← Back to account" })
    ] })
  ] });
}
function Stat({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-3xl text-gold-gradient", children: value })
  ] });
}
export {
  DashboardRouter as component
};
