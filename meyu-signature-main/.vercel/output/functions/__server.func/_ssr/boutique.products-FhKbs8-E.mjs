import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as Plus, af as EyeOff, ag as Eye, ah as Pencil, ai as Copy, aj as Trash2, X } from "../_libs/lucide-react.mjs";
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
const CATEGORIES = ["Sarees", "Kurtis", "Lehengas", "Bridal Wear", "Designer Collections", "Accessories"];
function ProductsPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = reactExports.useState(null);
  const [creating, setCreating] = reactExports.useState(false);
  const [filter, setFilter] = reactExports.useState("all");
  const {
    data: products = []
  } = useQuery({
    queryKey: ["boutique-products", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("products").select("*").eq("vendor_id", user.id).order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const filtered = filter === "all" ? products : products.filter((p) => p.status === filter);
  async function togglePublish(p) {
    const next = !p.published;
    await supabase.from("products").update({
      published: next,
      status: next ? "active" : "draft"
    }).eq("id", p.id);
    qc.invalidateQueries({
      queryKey: ["boutique-products"]
    });
  }
  async function duplicate(p) {
    const {
      id,
      ...rest
    } = p;
    await supabase.from("products").insert({
      ...rest,
      vendor_id: user.id,
      name: `${p.name} (copy)`,
      published: false,
      status: "draft"
    });
    qc.invalidateQueries({
      queryKey: ["boutique-products"]
    });
  }
  async function remove(p) {
    if (!confirm(`Delete "${p.name}"?`)) return;
    await supabase.from("products").delete().eq("id", p.id);
    qc.invalidateQueries({
      queryKey: ["boutique-products"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Products" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setCreating(true), className: "bg-gold-gradient text-ink px-5 py-2.5 text-xs tracking-luxe flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Add product"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap text-xs tracking-luxe", children: ["all", "draft", "active", "out_of_stock", "archived"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(s), className: `px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`, children: s.replace("_", " ") }, s)) }),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-12 text-center text-sm text-muted-foreground", children: 'No products yet. Click "Add product" to create your first listing.' }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 divide-y divide-border/60", children: filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-muted overflow-hidden", children: p.images[0] ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.images[0], alt: "", className: "w-full h-full object-cover" }) : null }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-[200px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-base", children: p.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: [
          p.category,
          " · SKU ",
          p.sku || "—"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs mt-1", children: [
          "₹",
          p.price.toLocaleString(),
          p.discount_price ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gold ml-2", children: [
            "→ ₹",
            p.discount_price.toLocaleString()
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-3 text-muted-foreground", children: [
            "Stock: ",
            p.stock
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-luxe border border-border/60 px-2 py-1", children: p.status }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { title: p.published ? "Unpublish" : "Publish", onClick: () => togglePublish(p), children: p.published ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { title: "Edit", onClick: () => setEditing(p), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { title: "Duplicate", onClick: () => duplicate(p), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { title: "Delete", onClick: () => remove(p), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
      ] })
    ] }, p.id)) }),
    (creating || editing) && /* @__PURE__ */ jsxRuntimeExports.jsx(ProductDialog, { product: editing, onClose: () => {
      setCreating(false);
      setEditing(null);
    }, onSaved: () => {
      qc.invalidateQueries({
        queryKey: ["boutique-products"]
      });
    } })
  ] });
}
function IconBtn({
  children,
  onClick,
  title
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { title, onClick, className: "h-9 w-9 grid place-items-center border border-border/60 text-muted-foreground hover:text-gold hover:border-gold transition", children });
}
function ProductDialog({
  product,
  onClose,
  onSaved
}) {
  const {
    user
  } = useAuth();
  const [form, setForm] = reactExports.useState({
    name: product?.name ?? "",
    category: product?.category ?? CATEGORIES[0],
    subcategory: product?.subcategory ?? "",
    brand: product?.brand ?? "",
    description: product?.description ?? "",
    price: product?.price?.toString() ?? "",
    discount_price: product?.discount_price?.toString() ?? "",
    sku: product?.sku ?? "",
    stock: product?.stock?.toString() ?? "0",
    low_stock_threshold: product?.low_stock_threshold?.toString() ?? "5",
    sizes: product?.sizes?.join(", ") ?? "",
    colors: product?.colors?.join(", ") ?? "",
    tags: product?.tags?.join(", ") ?? ""
  });
  const [files, setFiles] = reactExports.useState([]);
  const [saving, setSaving] = reactExports.useState(false);
  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const uploaded = [];
      for (const f of files) {
        const path = `${user.id}/${Date.now()}-${f.name}`;
        const {
          error
        } = await supabase.storage.from("product-media").upload(path, f);
        if (error) throw error;
        const {
          data: signed
        } = await supabase.storage.from("product-media").createSignedUrl(path, 60 * 60 * 24 * 365);
        if (signed?.signedUrl) uploaded.push(signed.signedUrl);
      }
      const images = [...product?.images ?? [], ...uploaded];
      const payload = {
        vendor_id: user.id,
        name: form.name,
        category: form.category,
        subcategory: form.subcategory || null,
        brand: form.brand || null,
        description: form.description || null,
        price: Number(form.price) || 0,
        discount_price: form.discount_price ? Number(form.discount_price) : null,
        sku: form.sku || null,
        stock: Number(form.stock) || 0,
        low_stock_threshold: Number(form.low_stock_threshold) || 5,
        sizes: form.sizes.split(",").map((s) => s.trim()).filter(Boolean),
        colors: form.colors.split(",").map((s) => s.trim()).filter(Boolean),
        tags: form.tags.split(",").map((s) => s.trim()).filter(Boolean),
        images
      };
      if (product) {
        const {
          error
        } = await supabase.from("products").update(payload).eq("id", product.id);
        if (error) throw error;
      } else {
        const {
          error
        } = await supabase.from("products").insert(payload);
        if (error) throw error;
      }
      toast.success(product ? "Product updated." : "Product created (saved as draft).");
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err.message ?? "Save failed.");
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-background/95 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-gold-gradient", children: product ? "Edit product" : "New product" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "text-muted-foreground hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "grid sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Product name", v: form.name, on: (v) => setForm({
        ...form,
        name: v
      }), required: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.category, onChange: (e) => setForm({
          ...form,
          category: e.target.value
        }), className: "w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, className: "bg-background", children: c }, c)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Subcategory", v: form.subcategory, on: (v) => setForm({
        ...form,
        subcategory: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Brand", v: form.brand, on: (v) => setForm({
        ...form,
        brand: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "SKU", v: form.sku, on: (v) => setForm({
        ...form,
        sku: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Price (₹)", v: form.price, on: (v) => setForm({
        ...form,
        price: v
      }), type: "number", required: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Discount price (₹)", v: form.discount_price, on: (v) => setForm({
        ...form,
        discount_price: v
      }), type: "number" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Stock", v: form.stock, on: (v) => setForm({
        ...form,
        stock: v
      }), type: "number" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Low-stock threshold", v: form.low_stock_threshold, on: (v) => setForm({
        ...form,
        low_stock_threshold: v
      }), type: "number" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Sizes (comma separated)", v: form.sizes, on: (v) => setForm({
        ...form,
        sizes: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Colors (comma separated)", v: form.colors, on: (v) => setForm({
        ...form,
        colors: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(F, { label: "Tags (comma separated)", v: form.tags, on: (v) => setForm({
        ...form,
        tags: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block sm:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: form.description, onChange: (e) => setForm({
          ...form,
          description: e.target.value
        }), className: "w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm resize-none" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block sm:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: [
          "Add product images ",
          product ? "(adds to existing)" : "(required)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", multiple: true, accept: "image/*", onChange: (e) => setFiles(Array.from(e.target.files ?? [])), className: "block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-gold-gradient file:text-ink file:text-xs file:tracking-luxe" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: saving, className: "bg-gold-gradient text-ink px-6 py-2.5 text-xs tracking-luxe disabled:opacity-50", children: saving ? "Saving…" : product ? "Save changes" : "Create product" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "px-6 py-2.5 text-xs tracking-luxe border border-border/60", children: "Cancel" })
      ] })
    ] })
  ] }) });
}
function F({
  label,
  v,
  on,
  type = "text",
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value: v, required, onChange: (e) => on(e.target.value), className: "w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm focus:border-gold focus:outline-none" })
  ] });
}
export {
  ProductsPage as component
};
