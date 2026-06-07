import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { f as useMatchRoute, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { s as scoreApplication, b as bandClass } from "./application-score-9GVohJcH.mjs";
import { f as ShieldCheck, ap as ChevronLeft, a1 as Inbox, y as Clock, _ as CircleCheck, $ as CircleX, ac as TriangleAlert, c as Sparkles, a4 as Plane, x as Truck, b as Store, ab as Brush, A as ArrowRight } from "../_libs/lucide-react.mjs";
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
function Layout() {
  const m = useMatchRoute();
  if (m({
    to: "/group-admin/applications/$id"
  })) return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Center, {});
}
const ROLE_META = {
  boutique: {
    icon: Sparkles,
    label: "Boutique"
  },
  artist: {
    icon: Brush,
    label: "Makeup Artist"
  },
  seller: {
    icon: Store,
    label: "Store Seller"
  },
  transport: {
    icon: Truck,
    label: "Transport"
  },
  holidays: {
    icon: Plane,
    label: "Holiday Partner"
  }
};
function Center() {
  const [role, setRole] = reactExports.useState("all");
  const [status, setStatus] = reactExports.useState("queue");
  const {
    data: apps = [],
    isLoading
  } = useQuery({
    queryKey: ["group-apps"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("vendor_applications").select("*").order("submitted_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const enriched = reactExports.useMemo(() => apps.map((a) => ({
    ...a,
    score: scoreApplication(a)
  })), [apps]);
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const kpis = reactExports.useMemo(() => {
    const pendingStatuses = ["submitted", "pending_review", "under_verification"];
    return {
      total: enriched.length,
      pending: enriched.filter((a) => pendingStatuses.includes(a.status)).length,
      approved: enriched.filter((a) => a.status === "approved").length,
      rejected: enriched.filter((a) => a.status === "rejected").length,
      highRisk: enriched.filter((a) => a.score.priority === "high" && pendingStatuses.includes(a.status)).length,
      todayCount: enriched.filter((a) => new Date(a.submitted_at) >= today).length
    };
  }, [enriched]);
  const filtered = reactExports.useMemo(() => {
    let list = enriched;
    if (role !== "all") list = list.filter((a) => a.role === role);
    if (status === "queue") {
      list = list.filter((a) => ["submitted", "pending_review", "under_verification"].includes(a.status));
      const order = {
        high: 0,
        medium: 1,
        low: 2
      };
      list = [...list].sort((a, b) => order[a.score.priority] - order[b.score.priority] || new Date(a.submitted_at).getTime() - new Date(b.submitted_at).getTime());
    } else if (status !== "all") {
      list = list.filter((a) => a.status === status);
    }
    return list;
  }, [enriched, role, status]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-ink text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b border-gold/20 bg-ink/95 backdrop-blur sticky top-0 z-30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: "MEYU GROUP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg leading-tight", children: "Approval Center" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/group-admin", className: "text-xs tracking-luxe text-muted-foreground hover:text-gold flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
        " Console"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-10 space-y-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Partner Applications" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Every business partner must be verified before dashboard access. Customers are auto-approved." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, {}), label: "Total", value: kpis.total }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, {}), label: "Pending", value: kpis.pending, highlight: kpis.pending > 0 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, {}), label: "Approved", value: kpis.approved }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, {}), label: "Rejected", value: kpis.rejected }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, {}), label: "High risk", value: kpis.highRisk, danger: kpis.highRisk > 0 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, {}), label: "Today", value: kpis.todayCount })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "flex flex-wrap gap-2 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "queue", c: status, on: setStatus, children: "Live queue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "all", c: status, on: setStatus, children: "All" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "submitted", c: status, on: setStatus, children: "Submitted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "under_verification", c: status, on: setStatus, children: "Under verification" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "approved", c: status, on: setStatus, children: "Approved" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "rejected", c: status, on: setStatus, children: "Rejected" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "suspended", c: status, on: setStatus, children: "Suspended" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2 text-border", children: "|" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "all", c: role, on: setRole, children: "All categories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "boutique", c: role, on: setRole, children: "Boutiques" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "artist", c: role, on: setRole, children: "Artists" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "seller", c: role, on: setRole, children: "Sellers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "transport", c: role, on: setRole, children: "Transport" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { v: "holidays", c: role, on: setRole, children: "Holidays" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-[10px] tracking-luxe text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Priority" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Business" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Submitted" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Trust score" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-4 py-8 text-center text-muted-foreground", children: "Loading…" }) }),
          !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-4 py-10 text-center text-muted-foreground", children: "No applications." }) }),
          filtered.map((a) => {
            const meta = ROLE_META[a.role] ?? {
              icon: Store,
              label: a.role
            };
            const Icon = meta.icon;
            const prio = a.score.priority;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30 hover:bg-gold/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] tracking-luxe px-2 py-1 border capitalize ${prio === "high" ? "border-destructive/60 text-destructive bg-destructive/5" : prio === "medium" ? "border-amber-400/40 text-amber-400 bg-amber-400/5" : "border-border text-muted-foreground"}`, children: prio }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: a.business_name || "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
                  a.full_name,
                  " · ",
                  a.city || "—"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5 text-gold" }),
                " ",
                meta.label
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs", children: new Date(a.submitted_at).toLocaleDateString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-1.5 bg-border/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gold-gradient", style: {
                  width: `${a.score.overall}%`
                } }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-[10px] tracking-luxe px-1.5 py-0.5 border ${bandClass(a.score.band)}`, children: [
                  a.score.overall,
                  " · ",
                  a.score.band
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[10px] tracking-luxe capitalize text-muted-foreground", children: a.status.replace(/_/g, " ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/group-admin/applications/$id", params: {
                id: a.id
              }, className: "text-xs tracking-luxe text-gold inline-flex items-center gap-1", children: [
                "Analyze ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
              ] }) })
            ] }, a.id);
          })
        ] })
      ] }) })
    ] })
  ] });
}
function Stat({
  icon,
  label,
  value,
  highlight,
  danger
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border p-4 ${danger ? "border-destructive/40 bg-destructive/5" : highlight ? "border-gold/60 bg-gold/5" : "border-border/60"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `[&_svg]:h-3.5 [&_svg]:w-3.5 ${danger ? "text-destructive" : "text-gold"}`, children: icon }),
      label
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-2xl text-gold-gradient", children: value.toLocaleString() })
  ] });
}
function Pill({
  v,
  c,
  on,
  children
}) {
  const active = v === c;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => on(v), className: `px-3 py-1.5 text-[10px] tracking-luxe border transition ${active ? "border-gold text-gold bg-gold/10" : "border-border/60 text-muted-foreground hover:text-gold"}`, children });
}
export {
  Layout as component
};
