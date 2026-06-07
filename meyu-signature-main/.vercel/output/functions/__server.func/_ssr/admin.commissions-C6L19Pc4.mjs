import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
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
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
function AdminCommissions() {
  const qc = useQueryClient();
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["admin-commissions"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("commission_settings").select("*").order("role");
      return data ?? [];
    }
  });
  const {
    data: orders = []
  } = useQuery({
    queryKey: ["admin-commission-orders"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("orders").select("total,status,vendor_id").eq("status", "delivered");
      return data ?? [];
    }
  });
  const totalRevenue = orders.reduce((s, o) => s + Number(o.total), 0);
  const avg = rows.length ? rows.reduce((s, r) => s + Number(r.percent), 0) / rows.length : 0;
  async function save(id, percent) {
    const {
      error
    } = await supabase.from("commission_settings").update({
      percent
    }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    qc.invalidateQueries({
      queryKey: ["admin-commissions"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Commissions" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Marketplace revenue", value: `₹${Math.round(totalRevenue).toLocaleString()}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Avg commission", value: `${avg.toFixed(1)}%` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Platform earning", value: `₹${Math.round(totalRevenue * avg / 100).toLocaleString()}` })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 divide-y divide-border/60", children: rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      save(r.id, Number(fd.get("percent")));
    }, className: "p-4 flex items-center gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-[150px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display capitalize", children: r.role }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Commission percent on delivered orders" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "percent", type: "number", step: "0.5", min: "0", max: "100", defaultValue: r.percent, className: "w-24 bg-background border border-border/60 px-2 py-1.5 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "%" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bg-gold-gradient text-ink text-xs tracking-luxe px-4 py-1.5", children: "Save" })
    ] }, r.id)) })
  ] });
}
function Stat({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-2xl text-gold-gradient", children: value })
  ] });
}
export {
  AdminCommissions as component
};
