import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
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
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
function AdminCategories() {
  const qc = useQueryClient();
  const [form, setForm] = reactExports.useState({
    name: "",
    slug: "",
    type: "product"
  });
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("categories").select("*").order("sort_order");
      return data ?? [];
    }
  });
  async function add(e) {
    e.preventDefault();
    const slug = form.slug || form.name.toLowerCase().replace(/\s+/g, "-");
    const {
      error
    } = await supabase.from("categories").insert({
      name: form.name,
      slug,
      type: form.type
    });
    if (error) return toast.error(error.message);
    setForm({
      name: "",
      slug: "",
      type: "product"
    });
    toast.success("Category added.");
    qc.invalidateQueries({
      queryKey: ["admin-categories"]
    });
  }
  async function remove(id) {
    if (!confirm("Delete category?")) return;
    await supabase.from("categories").delete().eq("id", id);
    qc.invalidateQueries({
      queryKey: ["admin-categories"]
    });
  }
  async function toggle(id, active) {
    await supabase.from("categories").update({
      active: !active
    }).eq("id", id);
    qc.invalidateQueries({
      queryKey: ["admin-categories"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Categories" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: add, className: "grid sm:grid-cols-4 gap-3 border border-border/60 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.name, onChange: (e) => setForm({
        ...form,
        name: e.target.value
      }), required: true, placeholder: "Name", className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.slug, onChange: (e) => setForm({
        ...form,
        slug: e.target.value
      }), placeholder: "Slug (auto)", className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: form.type, onChange: (e) => setForm({
        ...form,
        type: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "product", children: "Product" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "service", children: "Service" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "bg-gold-gradient text-ink text-xs tracking-luxe flex items-center justify-center gap-2 px-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Add"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 divide-y divide-border/60", children: [
      rows.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display", children: c.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: [
            c.slug,
            " · ",
            c.type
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
      rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-sm text-muted-foreground", children: "No categories yet." })
    ] })
  ] });
}
export {
  AdminCategories as component
};
