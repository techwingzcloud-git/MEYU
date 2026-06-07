import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { N as IndianRupee } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__react-router.mjs";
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
import "../_libs/zod.mjs";
function Earnings() {
  const {
    user
  } = useAuth();
  const {
    data
  } = useQuery({
    queryKey: ["artist-earnings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data: bookings = []
      } = await supabase.from("bookings").select("amount_paid,booking_date,status").eq("vendor_artist_id", user.id);
      const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      const weekAgo = /* @__PURE__ */ new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const monthStart = /* @__PURE__ */ new Date();
      monthStart.setDate(1);
      const yearStart = new Date((/* @__PURE__ */ new Date()).getFullYear(), 0, 1);
      const completed = (bookings ?? []).filter((b) => b.status === "completed");
      const pending = (bookings ?? []).filter((b) => ["confirmed", "in_progress"].includes(b.status));
      return {
        today: completed.filter((b) => b.booking_date === today).reduce((s, b) => s + Number(b.amount_paid), 0),
        week: completed.filter((b) => new Date(b.booking_date) >= weekAgo).reduce((s, b) => s + Number(b.amount_paid), 0),
        month: completed.filter((b) => new Date(b.booking_date) >= monthStart).reduce((s, b) => s + Number(b.amount_paid), 0),
        year: completed.filter((b) => new Date(b.booking_date) >= yearStart).reduce((s, b) => s + Number(b.amount_paid), 0),
        total: completed.reduce((s, b) => s + Number(b.amount_paid), 0),
        pending: pending.reduce((s, b) => s + Number(b.amount_paid), 0),
        history: completed.sort((a, b) => b.booking_date.localeCompare(a.booking_date)).slice(0, 20)
      };
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Earnings" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Today", v: data?.today ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "This week", v: data?.week ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "This month", v: data?.month ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "This year", v: data?.year ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Total earnings", v: data?.total ?? 0, highlight: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Pending payments", v: data?.pending ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Available balance", v: data?.total ?? 0, highlight: true })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6 flex items-center justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Withdraw funds" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-xl text-gold mt-1", children: [
          "₹",
          (data?.total ?? 0).toLocaleString(),
          " available"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toast.success("Withdrawal request submitted"), className: "bg-gold-gradient text-background text-xs tracking-luxe px-6 py-2", children: "Request Withdrawal" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-gold/5 text-[10px] tracking-luxe text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right p-3", children: "Amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right p-3", children: "Status" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: (data?.history ?? []).map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: h.booking_date }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "p-3 text-right text-gold", children: [
          "₹",
          Number(h.amount_paid).toLocaleString()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right text-emerald-400 text-[10px] tracking-luxe", children: "Settled" })
      ] }, i)) })
    ] }) })
  ] });
}
function Card({
  label,
  v,
  highlight
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border p-5 ${highlight ? "border-gold bg-gold/5" : "border-border/60"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "h-4 w-4 text-gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `font-display text-2xl ${highlight ? "text-gold-gradient" : ""}`, children: [
        "₹",
        v.toLocaleString()
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-[10px] tracking-luxe text-muted-foreground", children: label })
  ] });
}
export {
  Earnings as component
};
