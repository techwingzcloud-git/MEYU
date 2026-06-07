import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { j as Check, X, o as Star, aj as Trash2 } from "../_libs/lucide-react.mjs";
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
function AdminProducts() {
  const qc = useQueryClient();
  const [filter, setFilter] = reactExports.useState("all");
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("products").select("id,name,category,price,stock,status,admin_status,featured,images,vendor_id").order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const filtered = rows.filter((r) => filter === "all" || r.admin_status === filter);
  async function update(id, patch) {
    const {
      error
    } = await supabase.from("products").update(patch).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Product updated.");
    qc.invalidateQueries({
      queryKey: ["admin-products"]
    });
  }
  async function remove(id) {
    if (!confirm("Delete this product?")) return;
    const {
      error
    } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted.");
    qc.invalidateQueries({
      queryKey: ["admin-products"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Products" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 text-xs tracking-luxe", children: ["all", "pending", "approved", "rejected"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(s), className: `px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`, children: s }, s)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 divide-y divide-border/60", children: [
      filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-muted overflow-hidden", children: p.images?.[0] && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.images[0], alt: "", className: "w-full h-full object-cover" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-[200px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display", children: p.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: [
            p.category,
            " · ₹",
            Number(p.price).toLocaleString(),
            " · stock ",
            p.stock,
            " ·",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold uppercase", children: p.admin_status }),
            p.featured && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-gold", children: "★ featured" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => update(p.id, {
            admin_status: "approved"
          }), className: "border border-gold/60 text-gold px-2 py-1 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
            "Approve"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => update(p.id, {
            admin_status: "rejected"
          }), className: "border border-border/60 text-muted-foreground px-2 py-1 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
            "Reject"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => update(p.id, {
            featured: !p.featured
          }), className: "border border-border/60 px-2 py-1 flex items-center gap-1 hover:text-gold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3" }),
            p.featured ? "Unfeature" : "Feature"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => remove(p.id), className: "border border-border/60 text-destructive px-2 py-1 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }),
            "Delete"
          ] })
        ] })
      ] }, p.id)),
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-sm text-muted-foreground", children: "No products." })
    ] })
  ] });
}
export {
  AdminProducts as component
};
