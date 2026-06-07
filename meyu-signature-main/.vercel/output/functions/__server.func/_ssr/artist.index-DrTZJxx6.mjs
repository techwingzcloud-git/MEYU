import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { a9 as CalendarDays, q as Users, N as IndianRupee, E as Package, n as Plus, a8 as Image, z as Calendar } from "../_libs/lucide-react.mjs";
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
function ArtistDashboard() {
  const {
    user
  } = useAuth();
  const {
    data
  } = useQuery({
    queryKey: ["artist-overview", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [bookings, pkgs] = await Promise.all([supabase.from("bookings").select("id,status,amount_paid,booking_date,user_id").eq("vendor_artist_id", user.id), supabase.from("service_packages").select("id,status").eq("artist_id", user.id)]);
      const b = bookings.data ?? [];
      const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      const monthStart = /* @__PURE__ */ new Date();
      monthStart.setDate(1);
      const completed = b.filter((x) => x.status === "completed");
      return {
        total: b.length,
        today: b.filter((x) => x.booking_date === today).length,
        upcoming: b.filter((x) => x.booking_date >= today && ["pending", "confirmed", "in_progress"].includes(x.status)).length,
        completed: completed.length,
        pending: b.filter((x) => x.status === "pending").length,
        customers: new Set(b.map((x) => x.user_id)).size,
        totalEarnings: completed.reduce((s, x) => s + Number(x.amount_paid), 0),
        monthEarnings: completed.filter((x) => new Date(x.booking_date) >= monthStart).reduce((s, x) => s + Number(x.amount_paid), 0),
        services: (pkgs.data ?? []).length
      };
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Artist Studio" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl md:text-4xl text-gold-gradient", children: "Dashboard overview" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: CalendarDays, label: "Total bookings", value: data?.total ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: CalendarDays, label: "Today's bookings", value: data?.today ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: CalendarDays, label: "Upcoming", value: data?.upcoming ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: CalendarDays, label: "Completed", value: data?.completed ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: CalendarDays, label: "Pending requests", value: data?.pending ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Users, label: "Total customers", value: data?.customers ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: IndianRupee, label: "Monthly earnings", value: `₹${(data?.monthEarnings ?? 0).toLocaleString()}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: IndianRupee, label: "Total earnings", value: `₹${(data?.totalEarnings ?? 0).toLocaleString()}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Package, label: "Active services", value: data?.services ?? 0 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-3", children: "Quick actions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/artist/services", icon: Plus, label: "Add service" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/artist/portfolio", icon: Image, label: "Upload portfolio" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/artist/bookings", icon: CalendarDays, label: "View bookings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/artist/calendar", icon: Calendar, label: "Manage calendar" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-4", children: "Revenue overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Bars, { total: data?.totalEarnings ?? 0, month: data?.monthEarnings ?? 0 })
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
function Bars({
  total,
  month
}) {
  const max = Math.max(total, month, 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [["All-time", total], ["This month", month]].map(([l, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] tracking-luxe text-muted-foreground mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: l }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gold", children: [
        "₹",
        Number(v).toLocaleString()
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gold-gradient", style: {
      width: `${Number(v) / max * 100}%`
    } }) })
  ] }, String(l))) });
}
export {
  ArtistDashboard as component
};
