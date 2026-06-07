import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { u as useQueryClient, a as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { z as Calendar, P as Phone, X } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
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
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
const STATUS_COLOR = {
  pending: "text-muted-foreground border-border/60",
  confirmed: "text-gold border-gold/40",
  completed: "text-emerald-400 border-emerald-400/40",
  cancelled: "text-destructive border-destructive/40"
};
function BookingsPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: bookings = []
  } = useQuery({
    queryKey: ["bookings", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("bookings").select("*").eq("user_id", user.id).order("booking_date", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const cancel = useMutation({
    mutationFn: async (id) => {
      const {
        error
      } = await supabase.from("bookings").update({
        status: "cancelled"
      }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Booking cancelled");
      qc.invalidateQueries({
        queryKey: ["bookings"]
      });
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Makeup Artist Bookings" }),
    bookings.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-8 w-8 text-gold mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "No bookings yet." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: bookings.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: b.booking_number }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl mt-1", children: b.artist_name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: b.service_package }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs mt-2", children: [
            new Date(b.booking_date).toLocaleDateString(),
            " ",
            b.booking_time && `· ${b.booking_time}`
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-display mt-1", children: [
            "₹",
            Number(b.amount_paid).toLocaleString("en-IN")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] tracking-luxe border px-2 py-1 ${STATUS_COLOR[b.status]}`, children: b.status })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2 text-[10px] tracking-luxe", children: [
        b.contact && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `tel:${b.contact}`, className: "border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3 w-3" }),
          " Contact artist"
        ] }),
        ["pending", "confirmed"].includes(b.status) && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "border border-border/60 px-3 py-1.5 hover:border-gold", children: "Reschedule" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => confirm("Cancel booking?") && cancel.mutate(b.id), className: "border border-destructive/40 text-destructive px-3 py-1.5 hover:bg-destructive/10 inline-flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
            " Cancel"
          ] })
        ] })
      ] })
    ] }, b.id)) })
  ] });
}
export {
  BookingsPage as component
};
