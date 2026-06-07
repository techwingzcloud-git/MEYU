import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { f as useMatchRoute, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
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
function ApplicationsLayout() {
  const matchRoute = useMatchRoute();
  const isDetail = matchRoute({
    to: "/admin/applications/$id"
  });
  if (isDetail) return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ApplicationsList, {});
}
function ApplicationsList() {
  const [filter, setFilter] = reactExports.useState("all");
  const [role, setRole] = reactExports.useState("all");
  const {
    data: apps = []
  } = useQuery({
    queryKey: ["admin-all-apps"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("vendor_applications").select("*").order("submitted_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const filtered = apps.filter((a) => (filter === "all" || a.status === filter) && (role === "all" || a.role === role));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Applications" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Review & action vendor registration requests." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap gap-2 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { value: "all", current: filter, onClick: setFilter, children: "All" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { value: "submitted", current: filter, onClick: setFilter, children: "Submitted" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { value: "under_verification", current: filter, onClick: setFilter, children: "Under verification" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { value: "approved", current: filter, onClick: setFilter, children: "Approved" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { value: "rejected", current: filter, onClick: setFilter, children: "Rejected" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2 text-border", children: "|" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { value: "all", current: role, onClick: setRole, children: "All roles" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { value: "boutique", current: role, onClick: setRole, children: "Boutiques" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { value: "artist", current: role, onClick: setRole, children: "Artists" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { value: "seller", current: role, onClick: setRole, children: "Sellers" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 border border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-[10px] tracking-luxe text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Business" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Applicant" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Role" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "City" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Submitted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        filtered.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: a.business_name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: a.full_name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 capitalize text-muted-foreground", children: a.role }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: a.city }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: new Date(a.submitted_at).toLocaleDateString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[10px] tracking-luxe capitalize", children: a.status.replace(/_/g, " ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/applications/$id", params: {
            id: a.id
          }, className: "text-xs tracking-luxe text-gold", children: "Review →" }) })
        ] }, a.id)),
        filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-4 py-8 text-center text-muted-foreground text-sm", children: "No applications match." }) })
      ] })
    ] }) })
  ] });
}
function Pill({
  value,
  current,
  onClick,
  children
}) {
  const active = value === current;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onClick(value), className: `px-3 py-1.5 text-[10px] tracking-luxe border ${active ? "border-gold text-gold bg-gold/10" : "border-border/60 text-muted-foreground hover:text-gold"}`, children });
}
export {
  ApplicationsLayout as component
};
