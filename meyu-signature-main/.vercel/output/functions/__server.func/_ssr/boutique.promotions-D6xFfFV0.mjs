import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as Plus, aj as Trash2, X } from "../_libs/lucide-react.mjs";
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
function PromotionsPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [open, setOpen] = reactExports.useState(false);
  const {
    data: coupons = []
  } = useQuery({
    queryKey: ["coupons", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("coupons").select("*").eq("vendor_id", user.id).order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  async function remove(id) {
    await supabase.from("coupons").delete().eq("id", id);
    qc.invalidateQueries({
      queryKey: ["coupons"]
    });
  }
  async function toggle(id, active) {
    await supabase.from("coupons").update({
      active: !active
    }).eq("id", id);
    qc.invalidateQueries({
      queryKey: ["coupons"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Promotions" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpen(true), className: "bg-gold-gradient text-ink px-5 py-2.5 text-xs tracking-luxe flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Create coupon"
      ] })
    ] }),
    coupons.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-12 text-center text-sm text-muted-foreground", children: "No promotions yet. Create flash sales, discount coupons, and seasonal campaigns." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-3", children: coupons.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl text-gold-gradient", children: c.code }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: c.description || "—" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(c.id), className: "text-muted-foreground hover:text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 text-sm", children: [
        c.discount_type === "percent" ? `${c.discount_value}% off` : `₹${c.discount_value} off`,
        c.min_order_amount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          " · min ₹",
          c.min_order_amount
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-[10px] tracking-luxe text-muted-foreground", children: [
        c.expires_at ? `Expires ${new Date(c.expires_at).toLocaleDateString()}` : "No expiry",
        c.usage_limit ? ` · ${c.used_count}/${c.usage_limit} used` : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggle(c.id, c.active), className: `mt-3 text-[10px] tracking-luxe border px-2 py-1 ${c.active ? "border-emerald-400/40 text-emerald-400" : "border-border/60 text-muted-foreground"}`, children: c.active ? "Active" : "Paused" })
    ] }, c.id)) }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx(CouponDialog, { onClose: () => setOpen(false), onSaved: () => qc.invalidateQueries({
      queryKey: ["coupons"]
    }) })
  ] });
}
function CouponDialog({
  onClose,
  onSaved
}) {
  const {
    user
  } = useAuth();
  const [f, setF] = reactExports.useState({
    code: "",
    description: "",
    discount_type: "percent",
    discount_value: "10",
    min_order_amount: "0",
    usage_limit: "",
    expires_at: ""
  });
  const [saving, setSaving] = reactExports.useState(false);
  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const {
      error
    } = await supabase.from("coupons").insert({
      vendor_id: user.id,
      code: f.code.toUpperCase(),
      description: f.description || null,
      discount_type: f.discount_type,
      discount_value: Number(f.discount_value),
      min_order_amount: Number(f.min_order_amount) || 0,
      usage_limit: f.usage_limit ? Number(f.usage_limit) : null,
      expires_at: f.expires_at ? new Date(f.expires_at).toISOString() : null
    });
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Coupon created.");
    onSaved();
    onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-background/95 grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "w-full max-w-lg border border-border/60 bg-background p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl text-gold-gradient", children: "New coupon" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(In, { label: "Code", v: f.code, on: (v) => setF({
      ...f,
      code: v
    }), required: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(In, { label: "Description", v: f.description, on: (v) => setF({
      ...f,
      description: v
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: "Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: f.discount_type, onChange: (e) => setF({
          ...f,
          discount_type: e.target.value
        }), className: "w-full bg-transparent border border-border/60 px-3 py-2.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "percent", className: "bg-background", children: "Percent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "fixed", className: "bg-background", children: "Fixed ₹" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(In, { label: "Value", v: f.discount_value, on: (v) => setF({
        ...f,
        discount_value: v
      }), type: "number" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(In, { label: "Min order ₹", v: f.min_order_amount, on: (v) => setF({
        ...f,
        min_order_amount: v
      }), type: "number" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(In, { label: "Usage limit", v: f.usage_limit, on: (v) => setF({
        ...f,
        usage_limit: v
      }), type: "number" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(In, { label: "Expires at", v: f.expires_at, on: (v) => setF({
      ...f,
      expires_at: v
    }), type: "datetime-local" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: saving, className: "bg-gold-gradient text-ink px-6 py-2.5 text-xs tracking-luxe disabled:opacity-50", children: saving ? "Saving…" : "Create coupon" })
  ] }) });
}
function In({
  label,
  v,
  on,
  type = "text",
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value: v, required, onChange: (e) => on(e.target.value), className: "w-full bg-transparent border border-border/60 px-3 py-2.5 text-sm focus:border-gold focus:outline-none" })
  ] });
}
export {
  PromotionsPage as component
};
