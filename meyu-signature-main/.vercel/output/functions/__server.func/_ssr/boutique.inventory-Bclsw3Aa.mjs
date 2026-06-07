import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { ac as TriangleAlert, al as OctagonAlert } from "../_libs/lucide-react.mjs";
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
function InventoryPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [edits, setEdits] = reactExports.useState({});
  const {
    data: products = []
  } = useQuery({
    queryKey: ["boutique-inventory", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("products").select("id,name,sku,stock,reserved_stock,low_stock_threshold,status").eq("vendor_id", user.id).order("name");
      return data ?? [];
    }
  });
  async function saveAll() {
    const updates = Object.entries(edits);
    if (!updates.length) return;
    for (const [id, stock] of updates) {
      await supabase.from("products").update({
        stock,
        status: stock === 0 ? "out_of_stock" : "active"
      }).eq("id", id);
    }
    setEdits({});
    qc.invalidateQueries({
      queryKey: ["boutique-inventory"]
    });
    qc.invalidateQueries({
      queryKey: ["boutique-products"]
    });
    toast.success(`Updated ${updates.length} item(s).`);
  }
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= (p.low_stock_threshold ?? 5));
  const outOfStock = products.filter((p) => p.stock === 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Inventory" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { color: "amber", icon: TriangleAlert, title: "Low stock", count: lowStock.length }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { color: "red", icon: OctagonAlert, title: "Out of stock", count: outOfStock.length })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_120px_100px_100px_120px] gap-3 p-3 text-[10px] tracking-luxe text-muted-foreground border-b border-border/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Product" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "SKU" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Available" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Reserved" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Update stock" })
      ] }),
      products.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-sm text-muted-foreground", children: "No products to track." }) : products.map((p) => {
        const low = p.stock > 0 && p.stock <= (p.low_stock_threshold ?? 5);
        const out = p.stock === 0;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_120px_100px_100px_120px] gap-3 p-3 text-sm border-b border-border/40 last:border-0 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: p.name }),
            (low || out) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-[10px] tracking-luxe mt-0.5 ${out ? "text-destructive" : "text-amber-400"}`, children: out ? "Out of stock" : "Low stock" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: p.sku || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: p.stock }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: p.reserved_stock }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, defaultValue: p.stock, onChange: (e) => setEdits({
            ...edits,
            [p.id]: Number(e.target.value)
          }), className: "bg-transparent border border-border/60 px-2 py-1 text-sm w-full" })
        ] }, p.id);
      })
    ] }),
    Object.keys(edits).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky bottom-4 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: saveAll, className: "bg-gold-gradient text-ink px-6 py-2.5 text-xs tracking-luxe", children: [
      "Save ",
      Object.keys(edits).length,
      " change(s)"
    ] }) })
  ] });
}
function Alert({
  color,
  icon: Icon,
  title,
  count
}) {
  const cls = color === "red" ? "border-destructive/40 text-destructive" : "border-amber-500/40 text-amber-400";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `border p-5 ${cls}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl mt-1", children: count })
    ] })
  ] }) });
}
export {
  InventoryPage as component
};
