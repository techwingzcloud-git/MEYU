import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as Plus, aj as Trash2 } from "../_libs/lucide-react.mjs";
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
function AdminOffers() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [form, setForm] = reactExports.useState({
    code: "",
    discount_type: "percent",
    discount_value: 10,
    min_order_amount: 0,
    expires_at: ""
  });
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["admin-offers"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("coupons").select("*").order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  async function add(e) {
    e.preventDefault();
    if (!user) return;
    const {
      error
    } = await supabase.from("coupons").insert({
      vendor_id: user.id,
      code: form.code.toUpperCase(),
      discount_type: form.discount_type,
      discount_value: form.discount_value,
      min_order_amount: form.min_order_amount,
      expires_at: form.expires_at || null
    });
    if (error) return toast.error(error.message);
    setForm({
      code: "",
      discount_type: "percent",
      discount_value: 10,
      min_order_amount: 0,
      expires_at: ""
    });
    toast.success("Coupon created.");
    qc.invalidateQueries({
      queryKey: ["admin-offers"]
    });
  }
  async function toggle(id, active) {
    await supabase.from("coupons").update({
      active: !active
    }).eq("id", id);
    qc.invalidateQueries({
      queryKey: ["admin-offers"]
    });
  }
  async function remove(id) {
    if (!confirm("Delete coupon?")) return;
    await supabase.from("coupons").delete().eq("id", id);
    qc.invalidateQueries({
      queryKey: ["admin-offers"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Coupons & offers" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: add, className: "grid sm:grid-cols-5 gap-3 border border-border/60 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.code, onChange: (e) => setForm({
        ...form,
        code: e.target.value
      }), placeholder: "CODE", className: "bg-background border border-border/60 px-3 py-2 text-sm uppercase" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: form.discount_type, onChange: (e) => setForm({
        ...form,
        discount_type: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "percent", children: "% off" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "fixed", children: "₹ off" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: form.discount_value, onChange: (e) => setForm({
        ...form,
        discount_value: Number(e.target.value)
      }), placeholder: "Value", className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: form.min_order_amount, onChange: (e) => setForm({
        ...form,
        min_order_amount: Number(e.target.value)
      }), placeholder: "Min order ₹", className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: form.expires_at, onChange: (e) => setForm({
        ...form,
        expires_at: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "bg-gold-gradient text-ink text-xs tracking-luxe flex items-center justify-center gap-2 px-4 py-2 sm:col-span-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Create coupon"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 divide-y divide-border/60", children: [
      rows.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display tracking-luxe", children: c.code }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: [
            c.discount_type === "percent" ? `${c.discount_value}% off` : `₹${c.discount_value} off`,
            " ",
            "· min ₹",
            c.min_order_amount,
            c.expires_at ? ` · expires ${new Date(c.expires_at).toLocaleDateString()}` : "",
            " · used ",
            c.used_count
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggle(c.id, c.active), className: c.active ? "text-gold" : "text-muted-foreground", children: c.active ? "Active" : "Inactive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => remove(c.id), className: "text-destructive flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }),
            "Delete"
          ] })
        ] })
      ] }, c.id)),
      rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-sm text-muted-foreground", children: "No coupons yet." })
    ] })
  ] });
}
export {
  AdminOffers as component
};
