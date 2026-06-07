import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
const STATUSES = ["all", "pending", "confirmed", "in_progress", "completed", "cancelled", "rejected"];
function Bookings() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [filter, setFilter] = reactExports.useState("all");
  const {
    data: bookings = []
  } = useQuery({
    queryKey: ["artist-bookings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("bookings").select("*").eq("vendor_artist_id", user.id).order("booking_date", {
        ascending: false
      });
      return data ?? [];
    }
  });
  async function update(id, status, extra = {}) {
    const {
      error
    } = await supabase.from("bookings").update({
      status,
      ...extra
    }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Booking ${status}`);
    qc.invalidateQueries({
      queryKey: ["artist-bookings"]
    });
  }
  async function reschedule(id) {
    const d = prompt("New date (YYYY-MM-DD)");
    if (!d) return;
    await update(id, "confirmed", {
      booking_date: d
    });
  }
  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Bookings" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(s), className: `text-[10px] tracking-luxe capitalize px-3 py-1 border ${filter === s ? "bg-gold/10 text-gold border-gold" : "border-border/60 text-muted-foreground"}`, children: s.replace("_", " ") }, s)) }),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground border border-border/40 p-12 text-center", children: "No bookings." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filtered.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-4 grid md:grid-cols-[1fr_auto] gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-gold", children: [
          "#",
          b.booking_number
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg mt-1", children: b.service_package }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-1", children: [
          b.booking_date,
          " ",
          b.booking_time ?? "",
          " · ",
          b.event_location ?? "—"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs mt-2", children: [
          "₹",
          Number(b.amount_paid).toLocaleString(),
          " · Contact: ",
          b.contact ?? "—"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 items-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-luxe capitalize px-2 py-1 border border-gold/40 text-gold", children: b.status.replace("_", " ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 justify-end", children: [
          b.status === "pending" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => update(b.id, "confirmed"), children: "Accept" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => update(b.id, "rejected"), children: "Reject" })
          ] }),
          b.status === "confirmed" && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => update(b.id, "in_progress"), children: "Start" }),
          b.status === "in_progress" && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => update(b.id, "completed"), children: "Complete" }),
          ["pending", "confirmed"].includes(b.status) && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => reschedule(b.id), children: "Reschedule" }),
          b.contact && /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${b.contact}`, className: "text-[10px] tracking-luxe border border-border/60 px-2 py-1 hover:border-gold", children: "Contact" })
        ] })
      ] })
    ] }, b.id)) })
  ] });
}
function Btn({
  onClick,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick, className: "text-[10px] tracking-luxe border border-border/60 px-2 py-1 hover:border-gold", children });
}
export {
  Bookings as component
};
