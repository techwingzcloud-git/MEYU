import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { j as Check, X, N as IndianRupee } from "../_libs/lucide-react.mjs";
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
function ReturnsPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [filter, setFilter] = reactExports.useState("all");
  const {
    data: returns = []
  } = useQuery({
    queryKey: ["seller-returns", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("return_requests").select("*, orders:order_id(order_number,total)").eq("vendor_id", user.id).order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const filtered = filter === "all" ? returns : returns.filter((r) => r.status === filter);
  async function update(r, patch) {
    const {
      error
    } = await supabase.from("return_requests").update({
      ...patch,
      resolved_at: patch.status && patch.status !== "requested" ? (/* @__PURE__ */ new Date()).toISOString() : null
    }).eq("id", r.id);
    if (error) return toast.error(error.message);
    toast.success("Updated");
    qc.invalidateQueries({
      queryKey: ["seller-returns"]
    });
  }
  async function refund(r) {
    const amount = Number(prompt("Refund amount (₹):", String(r.refund_amount ?? r.orders?.total ?? 0)));
    if (!amount || isNaN(amount)) return;
    await update(r, {
      status: "refunded",
      refund_amount: amount
    });
    await supabase.from("orders").update({
      status: "returned"
    }).eq("id", r.order_id);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Store" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Returns & refunds" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap text-xs tracking-luxe", children: ["all", "requested", "approved", "rejected", "refunded"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(s), className: `px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`, children: s }, s)) }),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-12 text-center text-sm text-muted-foreground", children: "No return requests." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 divide-y divide-border/60", children: filtered.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-base", children: [
            r.orders?.order_number ?? "—",
            " ·",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold uppercase text-xs tracking-luxe", children: r.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: [
            new Date(r.created_at).toLocaleDateString(),
            r.refund_amount ? ` · Refund ₹${Number(r.refund_amount).toLocaleString()}` : ""
          ] })
        ] }),
        r.status === "requested" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => update(r, {
            status: "approved"
          }), className: "text-xs tracking-luxe border border-gold/60 text-gold px-3 py-1.5 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
            " Approve"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => update(r, {
            status: "rejected"
          }), className: "text-xs tracking-luxe border border-border/60 text-muted-foreground px-3 py-1.5 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
            " Reject"
          ] })
        ] }),
        r.status === "approved" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => refund(r), className: "text-xs tracking-luxe bg-gold-gradient text-ink px-3 py-1.5 flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "h-3 w-3" }),
          " Issue refund"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: r.reason }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { placeholder: "Inspection notes", defaultValue: r.inspection_notes ?? "", onBlur: (e) => e.target.value !== (r.inspection_notes ?? "") && update(r, {
        inspection_notes: e.target.value
      }), className: "w-full bg-background border border-border/60 px-2 py-1.5 text-xs", rows: 2 })
    ] }, r.id)) })
  ] });
}
export {
  ReturnsPage as component
};
