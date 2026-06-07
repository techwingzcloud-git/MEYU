import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { q as Users, b as Store, c as Sparkles, a as ShoppingBag, E as Package, K as ShoppingCart, a0 as CalendarCheck, N as IndianRupee, a5 as Percent } from "../_libs/lucide-react.mjs";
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
function AdminOverview() {
  const {
    data: apps = []
  } = useQuery({
    queryKey: ["admin-apps"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("vendor_applications").select("*").order("submitted_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const {
    data: profiles = []
  } = useQuery({
    queryKey: ["admin-users-all"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("profiles").select("id, full_name, email, created_at").order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const {
    data: roles = []
  } = useQuery({
    queryKey: ["admin-all-roles-overview"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("user_roles").select("user_id, role");
      return data ?? [];
    }
  });
  const {
    data: marketplace
  } = useQuery({
    queryKey: ["admin-marketplace-totals"],
    queryFn: async () => {
      const [orders, bookings, products, commissions] = await Promise.all([supabase.from("orders").select("total,status"), supabase.from("bookings").select("id,status"), supabase.from("products").select("id"), supabase.from("commission_settings").select("role,percent")]);
      const o = orders.data ?? [];
      const revenue = o.filter((x) => x.status === "delivered").reduce((s, x) => s + Number(x.total), 0);
      const commissionMap = new Map((commissions.data ?? []).map((c) => [c.role, Number(c.percent)]));
      const avgRate = Array.from(commissionMap.values()).reduce((a, b) => a + b, 0) / (commissionMap.size || 1);
      return {
        orders: o.length,
        revenue,
        commission: revenue * avgRate / 100,
        bookings: bookings.data?.length ?? 0,
        products: products.data?.length ?? 0
      };
    }
  });
  const rolesByUser = /* @__PURE__ */ new Map();
  roles.forEach((r) => {
    const arr = rolesByUser.get(r.user_id) ?? [];
    arr.push(r.role);
    rolesByUser.set(r.user_id, arr);
  });
  const countRole = (r) => roles.filter((x) => x.role === r).length;
  const pendingByRole = (r) => apps.filter((a) => a.role === r && (a.status === "submitted" || a.status === "pending_review" || a.status === "under_verification")).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "KYC verification center & marketplace health." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }), label: "Customers", value: countRole("customer") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "h-4 w-4" }), label: "Boutiques", value: countRole("boutique") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4" }), label: "Makeup Artists", value: countRole("artist") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-4 w-4" }), label: "Store Sellers", value: countRole("seller") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4" }), label: "Products", value: marketplace?.products ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-4 w-4" }), label: "Orders", value: marketplace?.orders ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "h-4 w-4" }), label: "Bookings", value: marketplace?.bookings ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "h-4 w-4" }), label: "Revenue", value: Math.round(marketplace?.revenue ?? 0), prefix: "₹" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Percent, { className: "h-4 w-4" }), label: "Commission", value: Math.round(marketplace?.commission ?? 0), prefix: "₹" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold mb-3", children: "Pending verification" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PendingCard, { role: "boutique", label: "Boutique requests", count: pendingByRole("boutique") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PendingCard, { role: "artist", label: "Makeup artist requests", count: pendingByRole("artist") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PendingCard, { role: "seller", label: "Store seller requests", count: pendingByRole("seller") })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold mb-3", children: "Recent registrations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-[10px] tracking-luxe text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Role" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Docs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          profiles.slice(0, 12).map((p) => {
            const userRoles = rolesByUser.get(p.id) ?? ["customer"];
            const app = apps.find((a) => a.user_id === p.id);
            const status = app?.status ?? (userRoles.includes("customer") && userRoles.length === 1 ? "active" : "—");
            const docCount = (app?.document_urls?.length ?? 0) + (app?.portfolio_urls?.length ?? 0);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: p.full_name || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 capitalize text-muted-foreground", children: userRoles.join(", ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs", children: new Date(p.created_at).toLocaleDateString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[10px] tracking-luxe capitalize", children: status.replace(/_/g, " ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs", children: docCount > 0 ? `${docCount} file${docCount > 1 ? "s" : ""}` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: app ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/applications/$id", params: {
                id: app.id
              }, className: "text-xs tracking-luxe text-gold", children: "View →" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" }) })
            ] }, p.id);
          }),
          profiles.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "px-4 py-8 text-center text-muted-foreground text-sm", children: "No registrations yet." }) })
        ] })
      ] }) })
    ] })
  ] });
}
function Stat({
  icon,
  label,
  value,
  prefix
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground", children: [
      icon,
      " ",
      label
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 font-display text-3xl text-gold-gradient", children: [
      prefix,
      value.toLocaleString()
    ] })
  ] });
}
function PendingCard({
  role,
  label,
  count
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin/applications", search: {
    role
  }, className: "border border-gold/40 bg-gold/5 p-5 hover:bg-gold/10 transition block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-3xl text-gold-gradient", children: count }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs tracking-luxe text-gold", children: "Review →" })
  ] });
}
export {
  AdminOverview as component
};
