import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { X } from "../_libs/lucide-react.mjs";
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
function CalendarPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [view, setView] = reactExports.useState("month");
  const [cursor, setCursor] = reactExports.useState(/* @__PURE__ */ new Date());
  const {
    data: bookings = []
  } = useQuery({
    queryKey: ["calendar-bookings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("bookings").select("id,booking_date,booking_time,service_package,status").eq("vendor_artist_id", user.id);
      return data ?? [];
    }
  });
  const {
    data: blocked = []
  } = useQuery({
    queryKey: ["artist-blocked", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("artist_availability").select("*").eq("artist_id", user.id).not("blocked_date", "is", null);
      return data ?? [];
    }
  });
  async function toggleBlock(date) {
    const existing = blocked.find((b) => b.blocked_date === date);
    if (existing) {
      await supabase.from("artist_availability").delete().eq("id", existing.id);
    } else {
      await supabase.from("artist_availability").insert({
        artist_id: user.id,
        blocked_date: date
      });
    }
    toast.success("Updated");
    qc.invalidateQueries({
      queryKey: ["artist-blocked"]
    });
  }
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const first = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();
  const startDay = first.getDay();
  const cells = [...Array(startDay).fill(null), ...Array.from({
    length: days
  }, (_, i) => new Date(year, month, i + 1))];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Calendar" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["month", "week"].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setView(v), className: `text-[10px] tracking-luxe px-3 py-1 border capitalize ${view === v ? "bg-gold/10 text-gold border-gold" : "border-border/60"}`, children: v }, v)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCursor(new Date(year, month - 1, 1)), className: "text-xs tracking-luxe text-muted-foreground hover:text-gold", children: "← Prev" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl text-gold", children: cursor.toLocaleString("default", {
        month: "long",
        year: "numeric"
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCursor(new Date(year, month + 1, 1)), className: "text-xs tracking-luxe text-muted-foreground hover:text-gold", children: "Next →" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-7 gap-1 text-[10px] tracking-luxe text-muted-foreground", children: [
      ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 text-center", children: d }, d)),
      cells.map((d, i) => {
        if (!d) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}, i);
        const iso = d.toISOString().slice(0, 10);
        const dayBookings = bookings.filter((b) => b.booking_date === iso);
        const isBlocked = blocked.some((b) => b.blocked_date === iso);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => toggleBlock(iso), className: `min-h-[80px] border p-1 text-left transition ${isBlocked ? "bg-destructive/10 border-destructive/40" : "border-border/60 hover:border-gold"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-foreground", children: d.getDate() }),
          isBlocked && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[9px] text-destructive flex items-center gap-1 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
            " Blocked"
          ] }),
          dayBookings.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[9px] text-gold truncate mt-1", children: [
            b.booking_time ?? "",
            " ",
            b.service_package
          ] }, b.id))
        ] }, i);
      })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Click any day to toggle availability." })
  ] });
}
export {
  CalendarPage as component
};
